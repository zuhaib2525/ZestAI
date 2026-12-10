import { permanentRedirect } from "next/navigation";

export default function LegacyReceivablesPage() {
  permanentRedirect("/solutions/supplier-payment-reconciliation");
}
