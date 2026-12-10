import { ServiceLandingPage, serviceMetadata, type ServiceLandingData } from "@/components/service-landing-page";

const path = "/solutions/freight-invoice-audit";
const description = "Flagship pilot for freight invoice auditing and cost recovery: validate rates, detect duplicate charges, verify surcharges, investigate discrepancies, manage authorized carrier disputes and track credits and recoveries.";

export const metadata = serviceMetadata("Freight Invoice Auditing and Cost Recovery", description, path);

const service: ServiceLandingData = {
  title: "Freight Invoice Auditing and Cost Recovery",
  category: "freight-audit",
  serviceArea: "freight-audit",
  description,
  audience: "Importers, exporters, wholesalers, distributors, manufacturers and logistics-intensive businesses",
  flagship: true,
  painPoints: [
    "Contracted rates and billed freight charges are hard to compare at invoice volume.",
    "Duplicate lines and incorrect shipment references can be difficult to spot consistently.",
    "Fuel, accessorial and other surcharges need to be checked against agreed terms.",
    "Discrepancies need source evidence, an owner and a tracked carrier response.",
  ],
  steps: [
    ["01", "Set the audit baseline", "Agree carrier rates, shipment sources, charge rules, invoice volume and the customer reviewer."],
    ["02", "Validate freight bills", "Compare billed rates and surcharges with approved contracts, shipment and delivery records."],
    ["03", "Investigate and document", "Record possible duplicates and billing discrepancies with the source evidence and reason."],
    ["04", "Manage authorized disputes", "Prepare and track carrier disputes only within written customer authorization and agreed communication boundaries."],
    ["05", "Track credits and recovery", "Record carrier responses, credits and recovery status, then return a period report."],
  ],
  deliverables: [
    "Freight rate validation by invoice and billed line",
    "Duplicate-charge and surcharge verification queue",
    "Billing discrepancy investigation log with source evidence",
    "Carrier dispute packets and status tracking, when authorized",
    "Credit and recovery register with aging and outcome status",
    "Recurring report of invoices reviewed, exceptions, disputes and credits recorded",
  ],
  boundaries: [
    "Possible overcharges are investigated findings, not guaranteed savings or recovered cash. Carrier decisions and credit settlement remain outside ZestAI’s control.",
    "Carrier contact is limited to the customer’s written authorization. ZestAI does not renegotiate rates, approve freight bills or change customer systems without approval.",
  ],
  related: [
    { title: "Accounts Payable Exception Management", href: "/solutions/accounts-payable-exception-management" },
    { title: "Supplier and Payment Reconciliation", href: "/solutions/supplier-payment-reconciliation" },
  ],
};

export default function FreightInvoiceAuditPage() {
  return <ServiceLandingPage service={service} path={path} />;
}
