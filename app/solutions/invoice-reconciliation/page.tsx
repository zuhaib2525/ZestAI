import { permanentRedirect } from "next/navigation";

export default function LegacyInvoiceReconciliationPage() {
  permanentRedirect("/solutions/accounts-payable-exception-management");
}
