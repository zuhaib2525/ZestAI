export const workExamples = [
  {
    id: "delhivery",
    name: "Delhivery",
    category: "Integrated logistics",
    logo: "/clients/delhivery.png",
    website: "https://www.delhivery.com/",
    context: "Parcel, freight and supply chain operations connect shipment records with a wide range of billed services.",
  },
  {
    id: "mahindra-logistics",
    name: "Mahindra Logistics",
    category: "Third-party logistics",
    logo: "/clients/mahindra-logistics.svg",
    website: "https://mahindralogistics.com/",
    context: "Transportation and warehousing operations bring carrier charges, contracted rates and service records together.",
  },
  {
    id: "blue-dart",
    name: "Blue Dart",
    category: "Express logistics",
    logo: "/clients/blue-dart.svg",
    website: "https://www.bluedart.com/",
    context: "Express shipments require clear links between service records, billed charges and payment status.",
  },
] as const;

export const auditWork = [
  ["Invoice review", "Extract billed line items and connect them to shipment and delivery references."],
  ["Rate validation", "Check contracted rates, fuel adjustments and additional charges against approved terms."],
  ["Exception resolution", "Identify duplicates, rate differences and missing evidence. Review findings with a clear next action."],
  ["Reconciliation", "Match approved invoices to payments and credits, and return a traceable exception register."],
] as const;
