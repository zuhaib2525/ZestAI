import { ServiceLandingPage, serviceMetadata, type ServiceLandingData } from "@/components/service-landing-page";

const path = "/solutions/supplier-payment-reconciliation";
const description = "Pilot-stage supplier and payment reconciliation for supplier statements, payment matching, credit notes, outstanding balance investigation and financial exception reporting.";

export const metadata = serviceMetadata("Supplier and Payment Reconciliation", description, path);

const service: ServiceLandingData = {
  title: "Supplier and Payment Reconciliation",
  category: "supplier-reconciliation",
  serviceArea: "supplier-reconciliation",
  description,
  audience: "Importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive finance teams",
  painPoints: [
    "Supplier statements and internal ledgers show different balances.",
    "Payments are difficult to match when references or remittance details are incomplete.",
    "Credit notes remain open or are not tied back to the right invoice.",
    "Finance teams need a current explanation of outstanding balances and exceptions.",
  ],
  steps: [
    ["01", "Collect approved records", "Agree the statement, invoice, credit-note and payment sources included in the reconciliation."],
    ["02", "Match payments and credits", "Compare supplier references, amounts, dates and remittance details using agreed rules."],
    ["03", "Investigate open balances", "Trace unmatched items to their source records and document the reason or missing evidence."],
    ["04", "Report the position", "Return a reconciled statement view, outstanding items and next actions for customer review."],
  ],
  deliverables: [
    "Supplier statement reconciliation with matched and unmatched items",
    "Payment matching register with source references",
    "Credit note register with application and open status",
    "Outstanding balance investigation notes and next-action owners",
    "Financial exception report for the agreed period",
  ],
  boundaries: [
    "ZestAI does not initiate payments, approve write-offs, alter accounting records or represent a balance as settled without customer confirmation.",
    "The customer approves accounting adjustments and retains control of payment systems and final ledger entries.",
  ],
  related: [
    { title: "Freight Invoice Auditing and Cost Recovery", href: "/solutions/freight-invoice-audit" },
    { title: "Accounts Payable Exception Management", href: "/solutions/accounts-payable-exception-management" },
  ],
};

export default function SupplierPaymentReconciliationPage() {
  return <ServiceLandingPage service={service} path={path} />;
}
