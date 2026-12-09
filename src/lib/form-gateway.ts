import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { Resend } from "resend";
import { randomUUID } from "node:crypto";
import { careerSchema, contactSchema, supportSchema } from "@/lib/form-schemas";
import { formRecipient } from "@/lib/contacts";
import { hasEmailDelivery, upstashRestCredentials } from "@/lib/form-config";
import { siteConfig } from "@/lib/site";

type FormKind = "contact" | "careers" | "support";
const devAttempts = new Map<string, { count: number; resetAt: number }>();
type SubmissionRecord = { state: "pending" | "sent"; reference: string; submittedAt: string; payloadDigest: string };
const devSubmissions = new Map<string, { record: SubmissionRecord; lockUntil: number }>();
const redisLimits: Partial<Record<FormKind, Ratelimit>> = {};
let redisClient: Redis | undefined;
let resend: Resend | undefined;

function getRedis(url?: string, token?: string) {
  const configured = upstashRestCredentials();
  url ??= configured.url;
  token ??= configured.token;
  if (!url || !token) return undefined;
  redisClient ??= new Redis({ url, token });
  return redisClient;
}

function json(body: unknown, status: number) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function logDependencyFailure(kind: FormKind, stage: string, error: unknown) {
  const details = error && typeof error === "object" ? error as {
    name?: unknown;
    status?: unknown;
    statusCode?: unknown;
    code?: unknown;
    message?: unknown;
  } : undefined;
  const status = typeof details?.statusCode === "number" ? details.statusCode : details?.status;
  const code = typeof details?.code === "string" && /^[A-Za-z0-9_-]{1,40}$/.test(details.code)
    ? details.code
    : undefined;
  const message = typeof details?.message === "string" ? details.message.toLowerCase() : "";
  const errorCategory = typeof status === "number" && status >= 400
    ? "provider_http_error"
    : /unauthori[sz]ed|invalid.{0,12}token|authentication|forbidden/.test(message)
      ? "authentication"
      : /read.?only|permission|access control|\bacl\b/.test(message)
        ? "permission"
        : /timeout|timed out|abort/.test(message)
          ? "timeout"
          : /network|fetch|socket|econn/.test(message)
            ? "network"
            : "provider_error";

  // Keep provider diagnostics useful without logging form data, email addresses,
  // request headers, response bodies, URLs, or credential values.
  console.error("[form] dependency failure", {
    kind,
    stage,
    errorCategory,
    errorName: typeof details?.name === "string" ? details.name.slice(0, 60) : "UnknownError",
    ...(typeof status === "number" ? { statusCode: status } : {}),
    ...(code ? { code } : {}),
  });
}

function getIp(request: NextRequest) {
  // Vercel overwrites its client-IP headers at ingress. Other production hosts must
  // set x-real-ip at a trusted proxy; never fall back to a client-controlled XFF list.
  const header = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip")
    : process.env.NODE_ENV === "production" ? request.headers.get("x-real-ip") : "127.0.0.1";
  const address = header?.split(",")[0]?.trim();
  return address && /^[0-9a-fA-F:.]{2,80}$/.test(address) ? address : "shared";
}

async function rateLimit(request: NextRequest, kind: FormKind, email: string) {
  const { url, token } = upstashRestCredentials();
  const address = getIp(request);
  const limit = kind === "careers" ? 3 : 5;
  const window = kind === "careers" ? "1 h" : "15 m";
  const secret = token || "zest-local-rate-limit";
  const ipKey = createHmac("sha256", secret).update(`ip:${address}`).digest("hex");
  const emailKey = createHmac("sha256", secret).update(`email:${email.trim().toLowerCase()}`).digest("hex");
  const keys = [`${kind}:ip:${ipKey}`, `${kind}:email:${emailKey}`];
  if (url && token) {
    const redis = getRedis(url, token)!;
    const limiter = redisLimits[kind] ??= new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(limit, window),
      prefix: "zest-site-form",
      analytics: false,
    });
    const results = await Promise.all(keys.map((key) => limiter.limit(key)));
    const denied = results.filter((result) => !result.success);
    return { allowed: denied.length === 0, resetAt: Math.max(...denied.map((result) => result.reset), Date.now() + (kind === "careers" ? 3_600_000 : 900_000)) };
  }
  if (process.env.NODE_ENV === "production") return { allowed: false, resetAt: Date.now() + 60 * 60 * 1000 };
  const now = Date.now();
  const records = keys.map((key) => ({ key, prior: devAttempts.get(key) }));
  const denied = records.filter(({ prior }) => prior && prior.resetAt >= now && prior.count >= limit);
  if (denied.length) return { allowed: false, resetAt: Math.max(...denied.map(({ prior }) => prior!.resetAt)) };
  for (const { key, prior } of records) {
    if (!prior || prior.resetAt < now) devAttempts.set(key, { count: 1, resetAt: now + (kind === "careers" ? 3_600_000 : 900_000) });
    else prior.count += 1;
  }
  return { allowed: true, resetAt: now + (kind === "careers" ? 3_600_000 : 900_000) };
}

function submissionIdentity(kind: FormKind, idempotencyKey: string, payload: unknown) {
  const secret = upstashRestCredentials().token || "zest-local-idempotency";
  const identity = createHmac("sha256", secret).update(`${kind}:${idempotencyKey}`).digest("hex");
  const payloadDigest = createHmac("sha256", secret).update(JSON.stringify(payload)).digest("hex");
  return { identity, payloadDigest };
}

type Reservation =
  | { state: "reserved"; record: SubmissionRecord; recordKey: string; lockKey: string; identity: string }
  | { state: "sent"; record: SubmissionRecord }
  | { state: "busy" }
  | { state: "conflict" };

async function reserveSubmission(kind: FormKind, idempotencyKey: string, payload: unknown): Promise<Reservation> {
  const { identity, payloadDigest } = submissionIdentity(kind, idempotencyKey, payload);
  const recordKey = `zest-form-idempotency:${kind}:${identity}`;
  const lockKey = `${recordKey}:lock`;
  const configuredRedis = getRedis();
  if (process.env.NODE_ENV === "production" && !configuredRedis) throw new Error("Idempotency storage is not configured.");

  if (configuredRedis) {
    const current = await configuredRedis.get<SubmissionRecord>(recordKey);
    if (current && current.payloadDigest !== payloadDigest) return { state: "conflict" };
    if (current?.state === "sent") return { state: "sent", record: current };
    const acquired = await configuredRedis.set(lockKey, "1", { nx: true, ex: 120 });
    if (acquired !== "OK") {
      const latest = await configuredRedis.get<SubmissionRecord>(recordKey);
      return latest?.state === "sent" ? { state: "sent", record: latest } : { state: "busy" };
    }
    const record = current ?? { state: "pending" as const, reference: randomUUID().slice(0, 12).toUpperCase(), submittedAt: new Date().toISOString(), payloadDigest };
    await configuredRedis.set(recordKey, record, { ex: 86_400 });
    return { state: "reserved", record, recordKey, lockKey, identity };
  }

  const current = devSubmissions.get(recordKey);
  if (current && current.record.payloadDigest !== payloadDigest) return { state: "conflict" };
  if (current?.record.state === "sent") return { state: "sent", record: current.record };
  const now = Date.now();
  if (current && current.lockUntil > now) return { state: "busy" };
  const record = current?.record ?? { state: "pending" as const, reference: randomUUID().slice(0, 12).toUpperCase(), submittedAt: new Date().toISOString(), payloadDigest };
  devSubmissions.set(recordKey, { record, lockUntil: now + 120_000 });
  return { state: "reserved", record, recordKey, lockKey, identity };
}

async function finishSubmission(reservation: Extract<Reservation, { state: "reserved" }>) {
  const sentRecord: SubmissionRecord = { ...reservation.record, state: "sent" };
  const configuredRedis = getRedis();
  if (configuredRedis) {
    await configuredRedis.set(reservation.recordKey, sentRecord, { ex: 86_400 });
    await configuredRedis.del(reservation.lockKey);
    return;
  }
  devSubmissions.set(reservation.recordKey, { record: sentRecord, lockUntil: 0 });
}

async function releaseSubmission(reservation: Extract<Reservation, { state: "reserved" }>) {
  const configuredRedis = getRedis();
  if (configuredRedis) {
    await configuredRedis.del(reservation.lockKey);
    return;
  }
  const current = devSubmissions.get(reservation.recordKey);
  if (current?.record.state !== "sent") devSubmissions.set(reservation.recordKey, { record: reservation.record, lockUntil: 0 });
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

async function deliver(kind: FormKind, data: Record<string, string | boolean | undefined>, record: SubmissionRecord, idempotencyKey: string) {
  const configuredRecipient = kind === "contact" ? process.env.CONTACT_EMAIL : kind === "careers" ? process.env.CAREERS_EMAIL : process.env.SUPPORT_EMAIL;
  const recipient = formRecipient(kind, configuredRecipient);
  if (!hasEmailDelivery(kind) || !recipient || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return false;
  resend ??= new Resend(process.env.RESEND_API_KEY);
  const rows = Object.entries(data)
    .filter(([key]) => !["website", "turnstileToken", "privacyAcknowledged"].includes(key))
    .map(([key, value]) => `<tr><th style="text-align:left;padding:8px 14px 8px 0;vertical-align:top">${escapeHtml(key)}</th><td style="padding:8px 0">${escapeHtml(String(value ?? ""))}</td></tr>`)
    .join("");
  const reference = record.reference;
  const submittedAt = `${record.submittedAt} (UTC)`;
  const label = kind === "contact" ? "Project enquiry" : kind === "careers" ? "Careers application" : "Support request";
  const result = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: recipient,
    replyTo: typeof data.email === "string" ? cleanHeader(data.email) : undefined,
    subject: `New ${label.toLowerCase()} · ${reference}`,
    html: `<div style="margin:0;background:#f4f2ec;padding:28px 12px;font-family:Arial,sans-serif;color:#17252d"><div style="box-sizing:border-box;width:100%;max-width:640px;margin:0 auto;background:#fff;padding:30px 28px;border-top:4px solid #8ca66e"><p style="margin:0 0 20px;font-size:12px;letter-spacing:3px;font-weight:700;color:#526744">ZEST AI</p><h1 style="margin:0 0 10px;font-size:23px;font-weight:600">New ${escapeHtml(label.toLowerCase())}</h1><p style="margin:0 0 24px;color:#5d686d;font-size:13px;line-height:1.6">Submitted ${escapeHtml(submittedAt)}</p><p style="margin:0 0 18px;font-size:13px"><strong>Reference:</strong> ${escapeHtml(reference)}</p><table role="presentation" style="width:100%;border-collapse:collapse;border-top:1px solid #e6e9e5;font-size:13px">${rows}</table></div></div>`,
    text: `ZEST AI — New ${label.toLowerCase()}\nSubmitted: ${submittedAt}\nReference: ${reference}\n\n${Object.entries(data).filter(([key]) => !["website", "turnstileToken", "privacyAcknowledged"].includes(key)).map(([key, value]) => `${key}: ${value ?? ""}`).join("\n")}`,
  }, { idempotencyKey });
  if (result.error) logDependencyFailure(kind, "resend_send", result.error);
  return !result.error;
}

async function sendAcknowledgement(kind: FormKind, email: string, reference: string, idempotencyKey: string) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return;
  resend ??= new Resend(process.env.RESEND_API_KEY);
  const content = kind === "contact"
    ? "Your project enquiry has reached the ZestAI team."
    : kind === "careers"
      ? "Your application has reached the ZestAI team."
      : "Your support request has reached the ZestAI team.";
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `We received your ${kind === "contact" ? "enquiry" : kind === "careers" ? "application" : "support request"}`,
      html: `<div style="margin:0;background:#f4f2ec;padding:28px 12px;font-family:Arial,sans-serif;color:#17252d"><div style="box-sizing:border-box;width:100%;max-width:560px;margin:0 auto;background:#fff;padding:30px 28px;border-top:4px solid #8ca66e"><p style="margin:0 0 20px;font-size:12px;letter-spacing:3px;font-weight:700;color:#526744">ZEST AI</p><p style="font-size:15px;line-height:1.65">${escapeHtml(content)}</p><p style="font-size:13px;color:#5d686d">Reference: <strong>${escapeHtml(reference)}</strong></p></div></div>`,
      text: `ZEST AI\n\n${content}\nReference: ${reference}`,
    }, { idempotencyKey });
  } catch {
    // Internal delivery is authoritative; a failed acknowledgement must not
    // cause the visitor to resubmit an already-delivered message.
  }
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
  if (parsed.data.website) return json({ message: "Thank you. Your submission has been received.", accepted: false }, 202);
  const idempotencyKey = request.headers.get("idempotency-key")?.trim() ?? "";
  if (!/^[A-Za-z0-9_-]{16,100}$/.test(idempotencyKey)) return json({ message: "Refresh the form and try again." }, 400);
  if (!hasEmailDelivery(kind)) return json({ message: "Your details passed validation, but email delivery is not configured yet." }, 503);
  const redisCredentials = upstashRestCredentials();
  if (process.env.NODE_ENV === "production" && !(redisCredentials.url && redisCredentials.token)) {
    return json({ message: "Your details passed validation, but secure submission is not configured yet." }, 503);
  }
  try {
    if (!(await verifyTurnstile(parsed.data.turnstileToken, request))) return json({ message: "Please complete the security check and try again." }, 400);
  } catch (error) {
    logDependencyFailure(kind, "turnstile_verify", error);
    return json({ message: "The security check is temporarily unavailable. Please try again." }, 503);
  }
  const safeSubmission = { ...parsed.data };
  delete safeSubmission.website;
  delete safeSubmission.turnstileToken;
  let reservation: Reservation | undefined;
  let stage = "redis_reserve_submission";
  try {
    reservation = await reserveSubmission(kind, idempotencyKey, safeSubmission);
    if (reservation.state === "conflict") return json({ message: "This form changed after the previous attempt. Please submit it again." }, 409);
    if (reservation.state === "busy") {
      return NextResponse.json({ message: "This submission is still being processed. Please wait a moment and retry." }, {
        status: 409,
        headers: { "Cache-Control": "no-store", "Retry-After": "3" },
      });
    }
    if (reservation.state === "sent") {
      return json({ message: `Thank you. Your submission has been sent. Reference: ${reservation.record.reference}.`, reference: reservation.record.reference, accepted: true }, 200);
    }

    stage = "redis_rate_limit";
    const limit = await rateLimit(request, kind, parsed.data.email);
    if (!limit.allowed) {
      await releaseSubmission(reservation);
      const retryAfter = Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000));
      return NextResponse.json({ message: "Too many attempts. Please wait and try again later." }, {
        status: 429,
        headers: { "Cache-Control": "no-store", "Retry-After": String(retryAfter) },
      });
    }
    const submission = parsed.data as Record<string, string | boolean | undefined>;
    const providerKey = `zest-${kind}-${reservation.identity}`;
    stage = "resend_send";
    const sent = await deliver(kind, submission, reservation.record, `${providerKey}-internal`);
    if (!sent) {
      await releaseSubmission(reservation);
      return json({ message: "Delivery is unavailable right now. Please try again later." }, 503);
    }
    if (typeof submission.email === "string") await sendAcknowledgement(kind, submission.email, reservation.record.reference, `${providerKey}-ack`);
    stage = "redis_finalize_submission";
    await finishSubmission(reservation);
    return json({ message: `Thank you. Your submission has been sent. Reference: ${reservation.record.reference}.`, reference: reservation.record.reference, accepted: true }, 200);
  } catch (error) {
    logDependencyFailure(kind, stage, error);
    if (reservation?.state === "reserved") {
      try { await releaseSubmission(reservation); } catch { /* The reservation expires automatically. */ }
    }
    // Do not log form contents, recipient data or provider response bodies.
    return json({ message: "Delivery is unavailable right now. Please try again later." }, 503);
  }
}
