"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackSiteEvent, type SiteAnalyticsEvent } from "@/lib/analytics";

type Props = {
  href: string;
  className: string;
  children: ReactNode;
  analyticsEvent?: SiteAnalyticsEvent;
};

export function TrackedButtonLink({ href, className, children, analyticsEvent }: Props) {
  return <Link className={className} href={href} onClick={() => { if (analyticsEvent) trackSiteEvent(analyticsEvent); }}>
    {children}<span aria-hidden="true">↗</span>
  </Link>;
}
