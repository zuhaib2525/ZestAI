"use client";

export function CookieSettingsButton() {
  return <button type="button" className="footer-preferences" onClick={() => window.dispatchEvent(new Event("zest-open-consent"))}>Cookie settings</button>;
}
