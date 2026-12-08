"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}

export function TurnstileWidget({ siteKey, nonce, onToken }: { siteKey?: string; nonce?: string; onToken: (token: string) => void }) {
  const element = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!ready || !siteKey || !element.current || !window.turnstile) return;
    const id = window.turnstile.render(element.current, {
      sitekey: siteKey,
      callback: (token: string) => onToken(token),
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
      theme: "light",
      size: "flexible",
    });
    return () => window.turnstile?.remove(id);
  }, [ready, siteKey, onToken]);

  if (!siteKey) return null;
  return (
    <div className="turnstile-slot" aria-label="Security verification">
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" nonce={nonce} onReady={() => setReady(true)} />
      <div ref={element} />
    </div>
  );
}
