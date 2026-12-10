export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  minutes: number;
  sections: { heading: string; paragraphs: string[] }[];
  sources?: { label: string; href: string }[];
};

export const articles: Article[] = [
  {
    slug: "choosing-an-ai-automation-opportunity",
    title: "A service model for recurring supply-chain finance",
    summary: "Freight billing, payable exceptions and supplier reconciliation share a need for clear records, review owners and completed work.",
    date: "2026-12-11", category: "Finance operations", minutes: 5,
    sections: [
      { heading: "Start with work that returns every cycle", paragraphs: ["Freight bills, payable invoices and supplier statements recur throughout the operating month. They involve source documents, agreed terms, status checks and exceptions that need investigation before the work can be considered complete.", "A managed service pilot takes responsibility for a defined slice of that queue. The customer and provider agree the input sources, volume, hand-offs and completed output before a recurring cadence begins."] },
      { heading: "Connect three related financial workflows", paragraphs: ["Freight invoice auditing compares bills with rates and shipment records. Accounts payable exception management matches invoices to purchase and delivery records. Supplier and payment reconciliation checks statements, payments and credits.", "The workflows share validation, investigation, evidence and reporting patterns, while keeping their distinct sources, decision owners and acceptance rules visible."] },
      { heading: "Develop technology around repeatable work", paragraphs: ["AI-native workflow components can support document review, classification and information movement when they are ready for a scoped pilot. Shared software components and execution architecture are in development; customer decisions and human review remain explicit.", "Keeping source references beside each output gives finance teams a direct way to inspect the result and see what needs attention."] },
      { heading: "Measure delivery on a recurring cadence", paragraphs: ["A finance team can receive validated records, an exception queue with reasons, and a report that shows ownership and next action. Commercial scope can follow monthly volume, complexity and review responsibilities.", "The customer keeps control of business policies and approvals while the service provider coordinates the agreed processing and review work around them. Savings and recovery are not guaranteed."] },
    ],
  },
  {
    slug: "designing-useful-ai-agents",
    title: "Freight invoice auditing: from bill to evidence",
    summary: "Freight bill review compares rate agreements, shipment records and extra charges, then returns clear findings for the team that owns carrier decisions.",
    date: "2026-12-11", category: "Freight operations", minutes: 5,
    sections: [
      { heading: "Bring the bill and the move together", paragraphs: ["An audit needs the freight invoice beside shipment details, contracted rates, lane information and the rules that govern extra charges. Each source answers a different question about what the carrier billed and what the shipment required.", "The operating team defines which records can be used, who approves access and how rate changes or customer-specific terms are represented."] },
      { heading: "Check every charge against its source", paragraphs: ["A review can compare base rates, weights, shipment references, duplicate bills and accessorial charges against the agreed source records.", "A useful exception explains the billed amount, the rule or source that raised the question, and the record needed to resolve it."] },
      { heading: "Return an actionable dispute queue", paragraphs: ["The audit output groups potential billing errors with evidence, review status and a next action. A logistics or finance owner decides whether an item proceeds to a carrier dispute.", "This keeps the service accountable for bill review and documentation while the customer retains authority over commercial decisions and final dispute submissions."] },
    ],
  },

];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
