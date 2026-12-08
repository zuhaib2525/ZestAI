"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { trackSiteEvent } from "@/lib/analytics";

type ConsentChoice = { analytics: boolean; advertising: boolean };
const denied = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? "";
const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() ?? "";
const hasOptionalTags = Boolean(measurementId || adsId);
let cachedCookieValue: string | undefined;
let cachedChoice: ConsentChoice | null = null;

declare global {
  interface Window {
    dataLayer?: unknown[][];
    gtag?: (...args: [string, ...unknown[]]) => void;
  }
}

function readChoice(): ConsentChoice | null {
  if (typeof document === "undefined") return null;
  const value = document.cookie.split("; ").find((item) => item.startsWith("zest_consent="))?.slice("zest_consent=".length);
  if (value === cachedCookieValue) return cachedChoice;
  cachedCookieValue = value;
  const match = value?.match(/^([01])\.([01])$/);
  cachedChoice = match ? { analytics: match[1] === "1", advertising: match[2] === "1" } : null;
  return cachedChoice;
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("zest-consent-change", callback);
  return () => window.removeEventListener("zest-consent-change", callback);
}

function saveChoice(choice: ConsentChoice) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `zest_consent=${choice.analytics ? "1" : "0"}.${choice.advertising ? "1" : "0"}; Max-Age=15552000; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new Event("zest-consent-change"));
}

function consentUpdate(choice: ConsentChoice) {
  return {
    analytics_storage: choice.analytics ? "granted" : "denied",
    ad_storage: choice.advertising ? "granted" : "denied",
    ad_user_data: choice.advertising ? "granted" : "denied",
    ad_personalization: choice.advertising ? "granted" : "denied",
  };
}

function clearGoogleCookies(choice: ConsentChoice) {
  const host = window.location.hostname;
  const apex = host === "localhost" || /^[\d.]+$/.test(host) ? host : host.split(".").slice(-2).join(".");
  const domains = [""];
  if (apex !== host && apex.includes(".")) domains.push(`; Domain=.${apex}`);
  const existingNames = document.cookie.split("; ").map((entry) => entry.split("=")[0]);
  const analyticsNames = choice.analytics ? [] : ["_ga", "_gid", ...existingNames.filter((name) => /^_ga_/.test(name))];
  const advertisingNames = choice.advertising ? [] : ["_gcl_au", "_gcl_aw", ...existingNames.filter((name) => /^_gac_/.test(name))];
  for (const name of new Set([...analyticsNames, ...advertisingNames])) {
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/${domain}; SameSite=Lax`;
  }
}

function currentConsentOrigin() {
  if (process.env.NODE_ENV !== "production") return false;
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured || configured.includes("YOUR-VERIFIED-DOMAIN")) return false;
  try {
    return window.location.hostname === new URL(configured).hostname;
  } catch {
    return false;
  }
}

export function ConsentManager() {
  const pathname = usePathname();
  const choice = useSyncExternalStore(subscribeConsent, readChoice, () => null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const lastPageView = useRef("");
  const open = preferencesOpen || (!choice && hasOptionalTags && !dismissed);

  useEffect(() => {
    const reopenPreferences = () => {
      setAnalytics(choice?.analytics ?? false);
      setAdvertising(choice?.advertising ?? false);
      setManage(true);
      setPreferencesOpen(true);
    };
    window.addEventListener("zest-open-consent", reopenPreferences);
    return () => window.removeEventListener("zest-open-consent", reopenPreferences);
  }, [choice]);

  useEffect(() => {
    if (!choice) return;
    const activeChoice = {
      analytics: choice.analytics && Boolean(measurementId),
      advertising: choice.advertising && Boolean(adsId),
    };
    clearGoogleCookies(activeChoice);
    if ((!activeChoice.analytics && !activeChoice.advertising) || !currentConsentOrigin()) {
      window.gtag?.("consent", "update", denied);
      lastPageView.current = "";
      document.getElementById("zest-google-tag")?.remove();
      return;
    }

    window.dataLayer = window.dataLayer ?? [];
    window.gtag = (...args: [string, ...unknown[]]) => { window.dataLayer?.push(args); };
    window.gtag("consent", "default", denied);
    window.gtag("consent", "update", consentUpdate(activeChoice));
    window.gtag("set", "ads_data_redaction", !activeChoice.advertising);

    if (activeChoice.analytics) window.gtag("config", measurementId, { send_page_view: false, allow_google_signals: activeChoice.advertising });
    if (activeChoice.advertising) window.gtag("config", adsId, { allow_ad_personalization_signals: true });

    const sendPageView = (path: string) => {
      if (!activeChoice.analytics || !measurementId || lastPageView.current === path) return;
      lastPageView.current = path;
      window.gtag?.("event", "page_view", { page_path: path, page_location: `${window.location.origin}${path}` });
      const service = path.match(/^\/services\/([a-z0-9-]+)$/);
      if (service) trackSiteEvent({ name: "service_page_view", params: { service_category: service[1] } });
    };

    const existing = document.getElementById("zest-google-tag") as HTMLScriptElement | null;
    if (existing?.dataset.loaded === "true") {
      sendPageView(pathname || "/");
      return;
    }
    const script = existing ?? document.createElement("script");
    script.id = "zest-google-tag";
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(activeChoice.analytics ? measurementId : adsId)}`;
    const nonce = document.querySelector<HTMLScriptElement>("script[nonce]")?.nonce;
    if (nonce) script.nonce = nonce;
    script.onload = () => {
      script.dataset.loaded = "true";
      sendPageView(window.location.pathname || "/");
    };
    script.onerror = () => { /* Keep the site usable if analytics is unreachable. */ };
    if (!existing) document.head.appendChild(script);
  }, [choice, pathname]);

  function choose(next: ConsentChoice) {
    saveChoice(next);
    setAnalytics(next.analytics);
    setAdvertising(next.advertising);
    setPreferencesOpen(false);
    setDismissed(true);
    setManage(false);
  }

  return (
    <>
      {open ? <section className="consent-panel" role="region" aria-label="Privacy preferences" aria-describedby="consent-description">
        <div className="consent-copy">
          <strong>Privacy preferences</strong>
          <p id="consent-description">Optional analytics and advertising tags load only when you enable them here. The site works without them.</p>
        </div>
        {manage ? <div className="consent-options">
          <label><input type="checkbox" checked={analytics} disabled={!measurementId} onChange={(event) => setAnalytics(event.target.checked)} /> Analytics</label>
          <label><input type="checkbox" checked={advertising} disabled={!adsId} onChange={(event) => setAdvertising(event.target.checked)} /> Advertising</label>
          {!measurementId && !adsId ? <small>No optional analytics or advertising services are configured on this build.</small> : null}
          <div className="consent-actions"><button type="button" className="consent-button consent-button-primary" onClick={() => choose({ analytics, advertising })}>Save choices</button><button type="button" className="consent-button" onClick={() => choose({ analytics: false, advertising: false })}>Reject optional</button></div>
        </div> : <div className="consent-actions">
          <button type="button" className="consent-button" onClick={() => choose({ analytics: false, advertising: false })}>Reject optional</button>
          <button type="button" className="consent-button" onClick={() => { setManage(true); setAnalytics(false); setAdvertising(false); }}>Manage</button>
          <button type="button" className="consent-button consent-button-primary" onClick={() => choose({ analytics: Boolean(measurementId), advertising: Boolean(adsId) })}>Accept all</button>
        </div>}
      </section> : null}
    </>
  );
}
