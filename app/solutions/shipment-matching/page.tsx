import { FreightServiceDetail } from "@/components/freight-service-detail";
import { metadataFor } from "@/lib/site";

export const metadata = metadataFor("Shipment to Invoice Matching", "Match freight invoices with shipment and delivery records and investigate exceptions.", "/solutions/shipment-matching");

export default function ShipmentMatchingPage() {
  return <FreightServiceDetail title="Shipment to invoice matching"
    description="Connect freight invoice lines to shipment records and delivery evidence so finance teams can review unmatched charges."
    steps={[
      ["Collect records", "Receive approved invoices, shipment identifiers and proof of delivery."],
      ["Match references", "Compare shipment IDs, carrier references, dates and billed quantities."],
      ["Flag exceptions", "Identify missing shipments, duplicate references and inconsistent charges."],
      ["Review and deliver", "Document evidence and return matched records with unresolved items assigned for review."],
    ]}
    outputs={["Shipment-to-invoice match register", "Unmatched and duplicate reference report", "Source-linked review notes and next actions"]} />;
}
