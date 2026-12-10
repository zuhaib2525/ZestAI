"use client";

import { FormEvent, useCallback, useRef, useState } from "react";
import Link from "next/link";
import { TurnstileWidget } from "@/components/turnstile-widget";
import { publicContacts } from "@/lib/contacts";
import { trackFormError, trackFormStart, trackFormSubmission } from "@/lib/analytics";
import { TrackedEmailLink } from "@/components/tracked-email-link";
import { formFallbackMailto } from "@/lib/form-fallback";

type Props = { ready: boolean; siteKey?: string; nonce?: string };

export function CareersForm({ ready, siteKey, nonce }: Props) {
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [deliveryUnavailable, setDeliveryUnavailable] = useState(false);
  const [fallbackHref, setFallbackHref] = useState(`mailto:${publicContacts.careers}`);
  const submissionKey = useRef("");
  const updateToken = useCallback((value: string) => setToken(value), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage(""); setFailed(false); setDeliveryUnavailable(false);
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries()) as Record<string, FormDataEntryValue | boolean | undefined>;
    payload.privacyAcknowledged = formData.get("privacyAcknowledged") === "on";
    payload.turnstileToken = token;
    setFallbackHref(formFallbackMailto("careers", payload));
    if (!ready) {
      setMessage("Online delivery is unavailable. Send your completed application by email instead.");
      trackFormError("careers", "delivery");
      setFailed(true); setDeliveryUnavailable(true); setBusy(false);
      return;
    }
    submissionKey.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/careers", { method: "POST", headers: { "content-type": "application/json", "idempotency-key": submissionKey.current }, body: JSON.stringify(payload) });
      const result = await response.json() as { message?: string; accepted?: boolean };
      setMessage(result.message ?? (response.ok ? "Thank you. Your application has been sent." : "Please try again later."));
      setFailed(!response.ok);
      setDeliveryUnavailable(response.status >= 500);
      if (!response.ok) trackFormError("careers", response.status >= 500 || response.status === 429 ? "delivery" : "validation");
      if ([400, 409, 422].includes(response.status)) submissionKey.current = "";
      if (response.ok) {
        if (result.accepted) trackFormSubmission("careers");
        form.reset(); setToken("");
        submissionKey.current = "";
      }
    } catch {
      trackFormError("careers", "network");
      setMessage("We could not confirm online delivery."); setFailed(true); setDeliveryUnavailable(true);
    } finally { setBusy(false); }
  }

  return (
    <div className="form-shell">
      <form id="careers-form" onSubmit={submit} onFocusCapture={() => trackFormStart("careers")} onInvalidCapture={() => trackFormError("careers", "validation")}>
        <div className="honeypot" aria-hidden="true"><label htmlFor="career-website">Leave this field empty</label><input id="career-website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-grid">
          <div className="field"><label htmlFor="career-name">Name *</label><input id="career-name" name="name" autoComplete="name" maxLength={100} required /></div>
          <div className="field"><label htmlFor="career-email">Email *</label><input id="career-email" type="email" name="email" autoComplete="email" maxLength={254} required /></div>
          <div className="field field-full"><label htmlFor="career-role">Role of interest *</label>
            <select id="career-role" name="role" defaultValue="" required>
              <option value="" disabled>Select a role area</option>
              {["AI / machine learning engineering", "Automation engineering", "Software engineering", "Product and design", "Technology consulting", "Business development", "Internship", "General application"].map((role) => <option key={role}>{role}</option>)}
            </select>
          </div>
          <div className="field field-full"><label htmlFor="career-experience">Relevant experience *</label><textarea id="career-experience" name="experience" maxLength={2000} required /><span className="field-help">Keep this to a short introduction. Do not include sensitive personal data.</span></div>
          <div className="field"><label htmlFor="career-linkedin">LinkedIn profile</label><input id="career-linkedin" name="linkedin" type="url" placeholder="https://www.linkedin.com/in/…" maxLength={300} /></div>
          <div className="field"><label htmlFor="career-portfolio">Portfolio or GitHub</label><input id="career-portfolio" name="portfolio" type="url" placeholder="https://" maxLength={300} /></div>
          <div className="field-full"><p className="field-help">Resume upload is disabled until private storage, malware scanning, access controls and retention are configured. Share a public portfolio link if you wish.</p></div>
          <div className="field-full"><label className="check-row"><input type="checkbox" name="privacyAcknowledged" required /><span>I have read the <Link href="/careers/privacy"><u>Recruitment Privacy Notice</u></Link> and agree to the use of these details to assess this application.</span></label></div>
        </div>
        <TurnstileWidget siteKey={siteKey} nonce={nonce} onToken={updateToken} />
        {message ? <p className="form-status" data-state={failed ? "error" : "success"} role={failed ? "alert" : "status"} aria-live={failed ? "assertive" : "polite"}>{deliveryUnavailable ? <>We couldn’t confirm online delivery. <TrackedEmailLink href={fallbackHref} type="careers" location="form_fallback">Open an email with your application for {publicContacts.careers}</TrackedEmailLink>.</> : message}</p> : null}
        <div className="form-actions"><span className="field-help">* Required fields</span><button className="button button-dark" type="submit" disabled={busy}>{busy ? "Sending…" : "Submit application"}<span aria-hidden="true">↗</span></button></div>
      </form>
    </div>
  );
}
