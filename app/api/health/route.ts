import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Liveness only. This endpoint intentionally exposes no provider or secret state.
export function GET() {
  return NextResponse.json({ status: "ok" }, {
    headers: { "Cache-Control": "no-store" },
  });
}
