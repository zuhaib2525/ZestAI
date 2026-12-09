import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/lib/site";

function createNonce() {
  return Buffer.from(crypto.randomUUID()).toString("base64");
}

export function proxy(request: NextRequest) {
  const nonce = createNonce();
  const isProduction = process.env.NODE_ENV === "production";
  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic' https://challenges.cloudflare.com https://www.googletagmanager.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://www.google-analytics.com https://googleads.g.doubleclick.net https://www.googletagmanager.com",
    "font-src 'self' data:",
    "connect-src 'self' https://challenges.cloudflare.com https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://www.google.com https://googleads.g.doubleclick.net",
    "frame-src https://challenges.cloudflare.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(isProduction ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", policy);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", policy);
  if (isProduction) {
    response.headers.set("Strict-Transport-Security", "max-age=31536000");
  }
  const canonicalHost = siteConfig.origin ? new URL(siteConfig.origin).hostname.toLowerCase() : undefined;
  const requestHost = request.nextUrl.hostname.toLowerCase();
  const isProductionDeployment = isProduction && process.env.VERCEL_ENV !== "preview";
  if (isProductionDeployment && canonicalHost?.startsWith("www.") && requestHost === canonicalHost.slice(4)) {
    const destination = new URL(request.nextUrl.pathname + request.nextUrl.search, siteConfig.origin);
    response.headers.set("Location", destination.toString());
    return new NextResponse(null, { status: 308, headers: response.headers });
  }
  if (!siteConfig.indexable || !canonicalHost || requestHost !== canonicalHost) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
