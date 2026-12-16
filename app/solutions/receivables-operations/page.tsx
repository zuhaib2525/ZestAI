import { permanentRedirect } from "next/navigation";

export default function PreviousServicePage() {
  permanentRedirect("/solutions/supplier-payment-reconciliation");
}
