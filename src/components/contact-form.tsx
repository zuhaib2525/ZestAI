"use client";

import { FormEvent, useCallback, useRef, useState } from "react";
import Link from "next/link";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { publicContacts } from "@/lib/contacts";
import { trackFormError, trackFormStart, trackFormSubmission } from "@/lib/analytics";
import { TrackedEmailLink } from "@/components/tracked-email-link";
import { formFallbackMailto } from "@/lib/form-fallback";

type Props = { ready: boolean; siteKey?: string; nonce?: string; initialService?: "invoice-reconciliation" | "customer-operations" | "freight-audit" | "ap-exceptions" | "supplier-reconciliation" | "other" | "not-sure" };

export function ContactForm({ ready, siteKey, nonce, initialService = "not-sure" }: Props) {
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [deliveryUnavailable, setDeliveryUnavailable] = useState(false);
  const [fallbackHref, setFallbackHref] = useState(`mailto:${publicContacts.enquiry}`);
  const submissionKey = useRef("");
  const updateToken = useCallback((value: string) => setToken(value), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage(""); setFailed(false); setDeliveryUnavailable(false);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, FormDataEntryValue | boolean | undefined>;
    payload.privacyAcknowledged = formData.get("privacyAcknowledged") === "on";
    payload.turnstileToken = token;
    setFallbackHref(formFallbackMailto("contact", payload));
    if (!ready) {
      setMessage("Online delivery is unavailable. Send your completed enquiry by email instead.");
      trackFormError("contact", "delivery");
      setFailed(true); setDeliveryUnavailable(true); setBusy(false);
      return;
    }
    submissionKey.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json", "idempotency-key": submissionKey.current }, body: JSON.stringify(payload) });
      const result = await response.json() as { message?: string; accepted?: boolean };
      setMessage(result.message ?? (response.ok ? "Thank you. Your submission has been sent." : "Please try again later."));
      setFailed(!response.ok);
      setDeliveryUnavailable(response.status >= 500);
      if (!response.ok) trackFormError("contact", response.status >= 500 || response.status === 429 ? "delivery" : "field");
      if ([400, 409, 422].includes(response.status)) submissionKey.current = "";
      if (response.ok) {
        if (result.accepted) trackFormSubmission("contact");
        form.reset(); setToken("");
        submissionKey.current = "";
      }
    } catch {
      trackFormError("contact", "network");
      setMessage("We could not reach the form service."); setFailed(true); setDeliveryUnavailable(true);
    } finally { setBusy(false); }
  }

  return (
    <div className="form-shell">
      <form id="contact-form" onSubmit={submit} onFocusCapture={() => trackFormStart("contact")} onInvalidCapture={() => trackFormError("contact", "field")}>
        <div className="honeypot" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-grid">
          <div className="field"><label htmlFor="contact-name">Name *</label><input id="contact-name" name="name" autoComplete="name" maxLength={100} required /></div>
          <div className="field"><label htmlFor="contact-email">Work email *</label><input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
          <div className="field"><label htmlFor="contact-company">Company *</label><input id="contact-company" name="company" autoComplete="organization" maxLength={120} required /></div>
          <div className="field field-full"><label htmlFor="contact-service">What kind of work do you need handled? *</label>
            <select id="contact-service" name="serviceArea" defaultValue={initialService} required>
              <option value="not-sure">I’m not sure yet</option><option value="invoice-reconciliation">Invoice processing and reconciliation</option><option value="customer-operations">Voice and chat customer operations</option><option value="freight-audit">Freight invoice auditing and cost recovery</option><option value="ap-exceptions">Accounts payable exception management</option><option value="supplier-reconciliation">Supplier and payment reconciliation</option><option value="other">Other operations</option>
            </select>
          </div>
          <div className="field field-full"><label htmlFor="contact-workload">Approximate monthly workload *</label>
            <select id="contact-workload" name="monthlyWorkload" defaultValue="unknown" required>
              <option value="unknown">Not sure yet</option><option value="under-100">Under 100 items</option><option value="100-500">100–500 items</option><option value="501-2000">501–2,000 items</option><option value="over-2000">More than 2,000 items</option>
            </select>
          </div>
          <div className="field field-full"><label htmlFor="contact-problem">What operational work would you like help completing? *</label><textarea id="contact-problem" name="operationalProblem" maxLength={4000} required /><span className="field-help">Include the systems and exception types if useful. Please do not send credentials, customer records, invoices or confidential information.</span></div>
          <div className="field-full"><label className="check-row"><input type="checkbox" name="privacyAcknowledged" required /><span>I have read the <Link href="/privacy"><u>Privacy Notice</u></Link> and agree that the information above may be used to review and respond to this enquiry. This does not subscribe me to marketing.</span></label></div>
        </div>
        <TurnstileWidget siteKey={siteKey} nonce={nonce} onToken={updateToken} />
      {message ? <p className="form-status" data-state={failed ? "error" : "success"} role={failed ? "alert" : "status"} aria-live={failed ? "assertive" : "polite"}>{deliveryUnavailable ? <>We couldn’t confirm online delivery. <TrackedEmailLink href={fallbackHref} type="business" location="form_fallback">Open an email with your enquiry for {publicContacts.enquiry}</TrackedEmailLink>.</> : message}</p> : null}
        <div className="form-actions"><span className="field-help">* Required fields</span><button className="button button-dark" type="submit" disabled={busy}>{busy ? "Sending…" : "Send pilot inquiry"}<span aria-hidden="true">↗</span></button></div>
      </form>
    </div>
  );
}
