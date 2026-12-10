import { ServiceLandingPage, serviceMetadata, type ServiceLandingData } from "@/components/service-landing-page";

const path = "/solutions/accounts-payable-exception-management";
const description = "Pilot-stage accounts payable exception management for invoice validation, purchase order and delivery matching, supplier discrepancy resolution and approval-ready documentation.";

export const metadata = serviceMetadata("Accounts Payable Exception Management", description, path);

const service: ServiceLandingData = {
  title: "Accounts Payable Exception Management",
  category: "ap-exceptions",
  serviceArea: "ap-exceptions",
  description,
  audience: "Importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive businesses",
  painPoints: [
    "Invoice details arrive in inconsistent formats and channels.",
    "Purchase orders, invoices and delivery records do not line up cleanly.",
    "Supplier billing differences wait in inboxes without a clear owner.",
    "Approvers need the evidence and context behind each exception.",
  ],
  steps: [
    ["01", "Agree approved records", "Define the invoice, purchase order, delivery and supplier sources included in the pilot."],
    ["02", "Validate and match", "Check invoice fields and compare them with the approved purchase and delivery records."],
    ["03", "Investigate exceptions", "Document mismatches, gather source references and route unresolved questions to the named owner."],
    ["04", "Return approval-ready work", "Provide a reviewed exception queue and supporting documentation for customer approval."],
  ],
  deliverables: [
    "Validated invoice register with source references",
    "Purchase order and delivery record match results",
    "Supplier discrepancy log with investigation notes",
    "Approval-ready exception packets and open-item owners",
    "Recurring report of volumes, exception categories and status",
  ],
  boundaries: [
    "ZestAI does not approve invoices, release payments, change purchase orders or commit the customer to a supplier action. Customer approvers make those decisions.",
    "The pilot does not begin until the approved sources, review path and data handling are agreed.",
  ],
  related: [
    { title: "Freight Invoice Auditing and Cost Recovery", href: "/solutions/freight-invoice-audit" },
    { title: "Supplier and Payment Reconciliation", href: "/solutions/supplier-payment-reconciliation" },
  ],
};

export default function AccountsPayableExceptionManagementPage() {
  return <ServiceLandingPage service={service} path={path} />;
}
