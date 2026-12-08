import { NextRequest, NextResponse } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { careerSchema, contactSchema, supportSchema } from "@/lib/form-schemas";
import { formRecipient } from "@/lib/contacts";
import { hasEmailDelivery } from "@/lib/form-config";
import { siteConfig } from "@/lib/site";

type FormKind = "contact" | "careers" | "support";
const devAttempts = new Map<string, { count: number; resetAt: number }>();
let redisLimit: Ratelimit | undefined;
let resend: Resend | undefined;

function json(body: unknown, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function getIp(request: NextRequest) {
  // x-real-ip is set by the recommended edge ingress. Configure the ingress to overwrite inbound copies.
  return request.headers.get("x-real-ip")?.slice(0, 80) || "shared";
}

async function rateLimit(request: NextRequest, kind: FormKind) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const key = `${kind}:${getIp(request)}`;
  if (url && token) {
    redisLimit ??= new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(5, "1 h"),
      prefix: "zest-site-form",
      analytics: false,
    });
    return (await redisLimit.limit(key)).success;
  }
  if (process.env.NODE_ENV === "production") return false;
  const now = Date.now();
  const prior = devAttempts.get(key);
  if (!prior || prior.resetAt < now) {
    devAttempts.set(key, { count: 1, resetAt: now + 60 * 60 * 1000 });
    return true;
  }
  if (prior.count >= 5) return false;
  prior.count += 1;
  return true;
}

function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  if (siteConfig.origin) return origin === siteConfig.origin;
  if (process.env.NODE_ENV === "production") return false;
  try {
    const url = new URL(origin);
    return ["localhost", "127.0.0.1"].includes(url.hostname);
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string | undefined, request: NextRequest) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  if (!token) return false;
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token, ...(request.headers.get("x-real-ip") ? { remoteip: getIp(request) } : {}) }),
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) return false;
  const result: { success?: boolean; hostname?: string } = await response.json();
  if (!result.success) return false;
  if (siteConfig.origin && result.hostname) return result.hostname === new URL(siteConfig.origin).hostname;
  return true;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character] ?? character);
}

function cleanHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, 120);
}

async function readLimitedJson(request: NextRequest): Promise<{ kind: "ok"; value: unknown } | { kind: "invalid" } | { kind: "too-large" }> {
  if (!request.body) return { kind: "invalid" };
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > 12_000) {
        void reader.cancel().catch(() => undefined);
        return { kind: "too-large" };
      }
      chunks.push(part.value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    return { kind: "ok", value: JSON.parse(new TextDecoder().decode(bytes)) as unknown };
  } catch {
    return { kind: "invalid" };
  }
}

async function deliver(kind: FormKind, data: Record<string, string | boolean | undefined>) {
  const configuredRecipient = kind === "contact" ? process.env.CONTACT_EMAIL : kind === "careers" ? process.env.CAREERS_EMAIL : process.env.SUPPORT_EMAIL;
  const recipient = formRecipient(kind, configuredRecipient);
  if (!hasEmailDelivery(kind) || !recipient || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return false;
  resend ??= new Resend(process.env.RESEND_API_KEY);
  const rows = Object.entries(data)
    .filter(([key]) => !["website", "turnstileToken", "privacyAcknowledged"].includes(key))
    .map(([key, value]) => `<tr><th style="text-align:left;padding:8px 14px 8px 0;vertical-align:top">${escapeHtml(key)}</th><td style="padding:8px 0">${escapeHtml(String(value ?? ""))}</td></tr>`)
    .join("");
  const result = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: recipient,
    replyTo: typeof data.email === "string" ? cleanHeader(data.email) : undefined,
    subject: kind === "contact" ? "New website project enquiry" : kind === "careers" ? "New careers application" : "New support request",
    html: `<p>A website ${kind === "contact" ? "enquiry" : kind === "careers" ? "application" : "support request"} was submitted.</p><table>${rows}</table>`,
    text: Object.entries(data).filter(([key]) => !["website", "turnstileToken", "privacyAcknowledged"].includes(key)).map(([key, value]) => `${key}: ${value ?? ""}`).join("\n"),
  });
  return !result.error;
}

export async function handleForm(request: NextRequest, kind: FormKind) {
  if (request.method !== "POST") return json({ message: "Method not allowed." }, 405);
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) return json({ message: "Send form data as JSON." }, 415);
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 12_000) return json({ message: "The submission is too large." }, 413);
  if (request.headers.get("sec-fetch-site") === "cross-site" || !sameOrigin(request)) return json({ message: "This request could not be verified." }, 403);
  const body = await readLimitedJson(request);
  if (body.kind === "too-large") return json({ message: "The submission is too large." }, 413);
  if (body.kind === "invalid") return json({ message: "The submission could not be read." }, 400);
  const schema = kind === "contact" ? contactSchema : kind === "careers" ? careerSchema : supportSchema;
  const parsed = schema.safeParse(body.value);
  if (!parsed.success) {
    return json({ message: "Check the highlighted fields and try again.", fields: parsed.error.issues.map((issue) => issue.path.join(".")) }, 422);
  }
  if (parsed.data.website) return json({ message: "Thank you. Your submission has been received." }, 202);
  if (!hasEmailDelivery(kind)) return json({ message: "Your details passed validation, but email delivery is not configured yet." }, 503);
  if (process.env.NODE_ENV === "production" && !(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)) {
    return json({ message: "Your details passed validation, but secure submission is not configured yet." }, 503);
  }
  if (!(await rateLimit(request, kind))) return json({ message: "Too many attempts. Please wait and try again later." }, 429);
  try {
    if (!(await verifyTurnstile(parsed.data.turnstileToken, request))) return json({ message: "Please complete the security check and try again." }, 400);
    const sent = await deliver(kind, parsed.data as Record<string, string | boolean | undefined>);
    if (!sent) return json({ message: "Delivery is unavailable right now. Please try again later." }, 503);
    return json({ message: "Thank you. Your submission has been sent." }, 200);
  } catch {
    // Do not log form contents, recipient data or provider response bodies.
    return json({ message: "Delivery is unavailable right now. Please try again later." }, 503);
  }
}
