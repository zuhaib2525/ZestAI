import { formRecipient, type FormKind } from "@/lib/contacts";

export function hasEmailDelivery(kind: FormKind) {
  const configuredRecipient = kind === "contact" ? process.env.CONTACT_EMAIL : kind === "careers" ? process.env.CAREERS_EMAIL : process.env.SUPPORT_EMAIL;
  const recipient = formRecipient(kind, configuredRecipient);
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM && recipient && !recipient.includes("YOUR-VERIFIED-DOMAIN") && !process.env.EMAIL_FROM.includes("YOUR-VERIFIED-DOMAIN"));
}

export function formEndpointReady(kind: FormKind) {
  const isProduction = process.env.NODE_ENV === "production";
  const turnstilePairValid = Boolean(process.env.TURNSTILE_SECRET_KEY) === Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);
  const rateLimitReady = !isProduction || Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
  const originReady = !isProduction || Boolean(process.env.NEXT_PUBLIC_SITE_URL && !process.env.NEXT_PUBLIC_SITE_URL.includes("YOUR-VERIFIED-DOMAIN"));
  return hasEmailDelivery(kind) && turnstilePairValid && rateLimitReady && originReady;
}
