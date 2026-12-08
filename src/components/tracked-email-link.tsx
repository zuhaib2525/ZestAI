"use client";

import type { ReactNode } from "react";
import { trackSiteEvent, type SiteAnalyticsEvent } from "@/lib/analytics";

type Props = { href: string; type: "business" | "careers" | "support"; location: string; children: ReactNode };

export function TrackedEmailLink({ href, type, location, children }: Props) {
  const analyticsEvent: SiteAnalyticsEvent = { name: "email_click", params: { link_type: type, cta_location: location } };
  return <a href={href} onClick={() => trackSiteEvent(analyticsEvent)}>{children}</a>;
}
