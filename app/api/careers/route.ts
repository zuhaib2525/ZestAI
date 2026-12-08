import { NextRequest } from "next/server";
import { handleForm } from "@/lib/form-gateway";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  return handleForm(request, "careers");
}
