"use client";

import { FormEvent, useCallback, useRef, useState } from "react";
import Link from "next/link";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { publicContacts } from "@/lib/contacts";
import { trackFormError, trackFormStart, trackFormSubmission } from "@/lib/analytics";
import { TrackedEmailLink } from "@/components/tracked-email-link";
import { formFallbackMailto } from "@/lib/form-fallback";

type Props = { ready: boolean; siteKey?: string; nonce?: string };

export function SupportForm({ ready, siteKey, nonce }: Props) {
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [deliveryUnavailable, setDeliveryUnavailable] = useState(false);
  const [fallbackHref, setFallbackHref] = useState(`mailto:${publicContacts.support}`);
  const submissionKey = useRef("");
  const updateToken = useCallback((value: string) => setToken(value), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage(""); setFailed(false); setDeliveryUnavailable(false);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, FormDataEntryValue | boolean | undefined>;
    payload.privacyAcknowledged = formData.get("privacyAcknowledged") === "on";
    payload.turnstileToken = token;
    setFallbackHref(formFallbackMailto("support", payload));
    if (!ready) {
      setMessage("Online delivery is unavailable. Send your completed request by email instead.");
      trackFormError("support", "delivery");
      setFailed(true); setDeliveryUnavailable(true); setBusy(false);
      return;
    }
    submissionKey.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/support", { method: "POST", headers: { "content-type": "application/json", "idempotency-key": submissionKey.current }, body: JSON.stringify(payload) });
      const result = await response.json() as { message?: string; accepted?: boolean };
      setMessage(result.message ?? (response.ok ? "Thank you. Your support request has been sent." : "Please try again later."));
      setFailed(!response.ok); setDeliveryUnavailable(response.status >= 500);
      if (!response.ok) trackFormError("support", response.status >= 500 || response.status === 429 ? "delivery" : "validation");
      if ([400, 409, 422].includes(response.status)) submissionKey.current = "";
      if (response.ok) {
        if (result.accepted) trackFormSubmission("support");
        form.reset(); setToken("");
        submissionKey.current = "";
      }
    } catch {
      trackFormError("support", "network");
      setMessage("We could not confirm online delivery."); setFailed(true); setDeliveryUnavailable(true);
    } finally { setBusy(false); }
  }

  return <div className="form-shell">
    <form id="support-form" onSubmit={submit} onFocusCapture={() => trackFormStart("support")} onInvalidCapture={() => trackFormError("support", "validation")}>
      <div className="honeypot" aria-hidden="true"><label htmlFor="support-website">Leave this field empty</label><input id="support-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="form-grid">
        <div className="field"><label htmlFor="support-name">Name *</label><input id="support-name" name="name" autoComplete="name" maxLength={100} required /></div>
        <div className="field"><label htmlFor="support-email">Email *</label><input id="support-email" type="email" name="email" autoComplete="email" maxLength={254} required /></div>
        <div className="field field-full"><label htmlFor="support-category">What do you need help with? *</label><select id="support-category" name="category" defaultValue="" required><option value="" disabled>Select a topic</option><option value="account-access">Account or access</option><option value="technical-issue">Technical issue</option><option value="service-question">Service question</option><option value="other">Something else</option></select></div>
        <div className="field field-full"><label htmlFor="support-subject">Subject *</label><input id="support-subject" name="subject" maxLength={160} required /></div>
        <div className="field field-full"><label htmlFor="support-details">How can we help? *</label><textarea id="support-details" name="details" maxLength={3000} required /><span className="field-help">Please do not include passwords, access tokens, customer records or sensitive personal information.</span></div>
        <div className="field-full"><label className="check-row"><input type="checkbox" name="privacyAcknowledged" required /><span>I have read the <Link href="/privacy"><u>Privacy Notice</u></Link> and agree that these details may be used to respond to my support request.</span></label></div>
      </div>
      <TurnstileWidget siteKey={siteKey} nonce={nonce} onToken={updateToken} />
      {message ? <p className="form-status" data-state={failed ? "error" : "success"} role={failed ? "alert" : "status"} aria-live={failed ? "assertive" : "polite"}>{deliveryUnavailable ? <>We couldn’t confirm online delivery. <TrackedEmailLink href={fallbackHref} type="support" location="form_fallback">Open an email with your request for {publicContacts.support}</TrackedEmailLink>.</> : message}</p> : null}
      <div className="form-actions"><span className="field-help">* Required fields</span><button className="button button-dark" type="submit" disabled={busy}>{busy ? "Sending…" : "Send support request"}<span aria-hidden="true">↗</span></button></div>
    </form>
  </div>;
}
