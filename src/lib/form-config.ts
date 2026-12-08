import { formRecipient, type FormKind } from "@/lib/contacts";
import { siteConfig } from "@/lib/site";

export function hasEmailDelivery(kind: FormKind) {
  const configuredRecipient = kind === "contact" ? process.env.CONTACT_EMAIL : kind === "careers" ? process.env.CAREERS_EMAIL : process.env.SUPPORT_EMAIL;
  const recipient = formRecipient(kind, configuredRecipient);
  const emailAddress = typeof recipient === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient);
  const verifiedSender = Boolean(process.env.EMAIL_FROM && !process.env.EMAIL_FROM.includes("YOUR-VERIFIED-DOMAIN") && !/[\r\n]/.test(process.env.EMAIL_FROM));
  return Boolean(process.env.RESEND_API_KEY && verifiedSender && emailAddress);
}

export function formEndpointReady(kind: FormKind) {
  const isProduction = process.env.NODE_ENV === "production";
  const turnstilePairValid = Boolean(process.env.TURNSTILE_SECRET_KEY) === Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const rateLimitReady = !isProduction || Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
  const originReady = !isProduction || Boolean(siteConfig.origin);
  return hasEmailDelivery(kind) && turnstilePairValid && rateLimitReady && originReady;
}
