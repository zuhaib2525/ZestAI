import { handleForm } from "@/lib/form-gateway";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  return handleForm(request, "support");
}
