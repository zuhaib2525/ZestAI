"use client";

import { FormEvent, useCallback, useRef, useState } from "react";
import Link from "next/link";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { publicContacts } from "@/lib/contacts";
import { trackFormError, trackFormStart, trackFormSubmission } from "@/lib/analytics";
import { TrackedEmailLink } from "@/components/tracked-email-link";

type Props = { ready: boolean; siteKey?: string; nonce?: string };

export function ContactForm({ ready, siteKey, nonce }: Props) {
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [deliveryUnavailable, setDeliveryUnavailable] = useState(false);
  const submissionKey = useRef("");
  const updateToken = useCallback((value: string) => setToken(value), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setFailed(false); setDeliveryUnavailable(false);
    if (!ready) {
      setMessage("Your details are valid, but online email delivery is not configured for this preview.");
      trackFormError("contact", "delivery");
      setFailed(true); setDeliveryUnavailable(true); setBusy(false);
      return;
    }
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, string | boolean>;
    payload.privacyAcknowledged = formData.get("privacyAcknowledged") === "on";
    payload.turnstileToken = token;
    submissionKey.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json", "idempotency-key": submissionKey.current }, body: JSON.stringify(payload) });
      const result = await response.json() as { message?: string; accepted?: boolean };
      setMessage(result.message ?? (response.ok ? "Thank you. Your submission has been sent." : "Please try again later."));
      setFailed(!response.ok);
      setDeliveryUnavailable(response.status === 503);
      if (!response.ok) trackFormError("contact", response.status >= 500 || response.status === 429 ? "delivery" : "validation");
      if ([400, 409, 422].includes(response.status)) submissionKey.current = "";
      if (response.ok) {
        if (result.accepted) trackFormSubmission("contact");
        form.reset(); setToken("");
        submissionKey.current = "";
      }
    } catch {
      trackFormError("contact", "network");
      setMessage("We could not reach the form service. Please try again later."); setFailed(true);
    } finally { setBusy(false); }
  }

  return (
    <div className="form-shell">
      <form id="contact-form" onSubmit={submit} onFocusCapture={() => trackFormStart("contact")} onInvalidCapture={() => trackFormError("contact", "validation")}>
        <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-grid">
          <div className="field"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" autoComplete="name" maxLength={100} required /></div>
          <div className="field"><label htmlFor="contact-email">Work email *</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
          <div className="field"><label htmlFor="contact-company">Company *</label><input id="contact-company" name="company" autoComplete="organization" maxLength={120} required /></div>
          <div className="field"><label htmlFor="contact-designation">Designation *</label><input id="contact-designation" name="designation" autoComplete="organization-title" maxLength={100} required /></div>
          <div className="field"><label htmlFor="contact-country">Country *</label>
            <select id="contact-country" name="country" defaultValue="" required>
              <option value="" disabled>Select a country</option>
              {["India", "United Arab Emirates", "United Kingdom", "United States", "Singapore", "Germany", "France", "Australia", "Other"].map((country) => <option key={country}>{country}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="contact-requirement">Type of requirement *</label>
            <select id="contact-requirement" name="requirement" defaultValue="" required>
              <option value="" disabled>Select an area</option>
              {["AI automation consulting", "AI workflow automation", "AI agents", "Business process automation", "Customer support automation", "Conversational AI", "CRM or systems integration", "Custom AI engineering", "AI strategy and implementation", "Other / not sure"].map((option) => <option key={option}>{option}</option>)}
            </select>
          </div>
          <div className="field field-full"><label htmlFor="contact-scope">Estimated project scope *</label>
            <select id="contact-scope" name="scope" defaultValue="unsure" required>
              <option value="exploratory">Exploring options</option><option value="single-workflow">One workflow or use case</option><option value="department">Multiple workflows or one department</option><option value="enterprise">Enterprise programme</option><option value="unsure">Not sure yet</option>
            </select>
          </div>
          <div className="field field-full"><label htmlFor="contact-message">What would you like to improve? *</label><textarea id="contact-message" name="message" maxLength={4000} required /><span className="field-help">Please avoid confidential, personal or regulated information in this first message.</span></div>
          <div className="field-full"><label className="check-row"><input type="checkbox" name="privacyAcknowledged" required /><span>I have read the <Link href="/privacy"><u>Privacy Notice</u></Link> and agree that the information above may be used to review and respond to this enquiry. This does not subscribe me to marketing.</span></label></div>
        </div>
        <TurnstileWidget siteKey={siteKey} nonce={nonce} onToken={updateToken} />
        {message ? <p className="form-status" data-state={failed ? "error" : "success"} role={failed ? "alert" : "status"} aria-live={failed ? "assertive" : "polite"}>{message}{deliveryUnavailable ? <> Email your enquiry to <TrackedEmailLink href={`mailto:${publicContacts.enquiry}`} type="business" location="form_fallback">{publicContacts.enquiry}</TrackedEmailLink>.</> : null}</p> : null}
        <div className="form-actions"><span className="field-help">* Required fields</span><button className="button button-dark" type="submit" disabled={busy}>{busy ? "Sending…" : "Send enquiry"}<span aria-hidden="true">↗</span></button></div>
      </form>
    </div>
  );
}
