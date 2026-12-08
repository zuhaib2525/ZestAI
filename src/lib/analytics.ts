"use client";

export type FormAnalyticsKind = "contact" | "careers" | "support";
export type FormErrorKind = "validation" | "delivery" | "network";
export type SiteAnalyticsEvent =
  | { name: "contact_cta_click"; params: { cta_location: string } }
  | { name: "service_cta_click"; params: { service_category: string; cta_location: string } }
  | { name: "service_page_view"; params: { service_category: string } }
  | { name: "email_click"; params: { link_type: "business" | "careers" | "support"; cta_location: string } };
type ConsentChoice = { analytics: boolean; advertising: boolean };
const startedForms = new Set<FormAnalyticsKind>();

declare global {
  interface Window {
    gtag?: (...args: [string, ...unknown[]]) => void;
  }
}

function readConsent(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const value = document.cookie.split("; ").find((item) => item.startsWith("zest_consent="))?.slice("zest_consent=".length);
  const match = value?.match(/^([01])\.([01])$/);
  return match ? { analytics: match[1] === "1", advertising: match[2] === "1" } : null;
}

export function trackSiteEvent(event: SiteAnalyticsEvent) {
  const consent = readConsent();
  if (!consent?.analytics || !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  try { window.gtag?.("event", event.name, event.params); } catch { /* Ignore analytics failures. */ }
}

export function trackFormSubmission(kind: FormAnalyticsKind) {
  const consent = readConsent();
  if (!consent || (!consent.analytics && !consent.advertising)) return;

  try {
    if (consent.analytics && process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
      const event = kind === "contact" ? "contact_form_success" : kind === "careers" ? "career_application_success" : "support_request_success";
      window.gtag?.("event", event, { form_type: kind });
      if (kind === "contact") window.gtag?.("event", "generate_lead", { form_type: kind });
    }

    // Only a confirmed business enquiry is sent as a Google Ads conversion.
    if (!consent.advertising || kind !== "contact" || !process.env.NEXT_PUBLIC_GOOGLE_ADS_ID) return;
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL;
    if (label) window.gtag?.("event", "conversion", { send_to: `${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}/${label}` });
  } catch {
    // Analytics must never change form submission behavior.
  }
}

export function trackFormStart(kind: FormAnalyticsKind) {
  if (startedForms.has(kind)) return;
  const consent = readConsent();
  if (!consent?.analytics || !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  startedForms.add(kind);
  const event = kind === "contact" ? "contact_form_start" : kind === "careers" ? "career_application_start" : "support_request_start";
  try { window.gtag?.("event", event, { form_type: kind }); } catch { /* Ignore analytics failures. */ }
}

export function trackFormError(kind: FormAnalyticsKind, error: FormErrorKind) {
  const consent = readConsent();
  if (!consent?.analytics || !process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) return;
  const event = kind === "contact" ? "contact_form_error" : kind === "careers" ? "career_application_error" : "support_request_error";
  try { window.gtag?.("event", event, { form_type: kind, error_type: error }); } catch { /* Ignore analytics failures. */ }
}
