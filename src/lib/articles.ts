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
    title: "How AI-native services handle recurring finance work",
    summary: "A clear finance operations service defines the queue, rules, review owner, cadence and finished work returned to the business.",
    date: "2026-12-11", category: "Finance operations", minutes: 5,
    sections: [
      { heading: "Start with work that returns every cycle", paragraphs: ["Invoice and payment queues recur through each close. They involve source documents, account records, status checks and exceptions that need a decision before the work can be considered complete.", "A managed service takes responsibility for a defined slice of that queue. The customer and provider agree the input sources, volume, hand-offs and completed output before the monthly cadence begins."] },
      { heading: "Keep accounts payable and receivables distinct", paragraphs: ["Accounts payable reconciliation matches supplier invoices with outgoing payments, purchase records and exception details. Receivables operations follows customer invoices, incoming cash, unapplied payments and approved follow-up actions.", "The two workflows connect through finance operations, but they have different data, owners and communication rules. A clear service keeps each queue and its acceptance criteria visible."] },
      { heading: "Use AI for throughput and people for judgement", paragraphs: ["AI can read documents, classify records and move information between agreed steps. Rules make recurring comparisons consistent. A named reviewer handles ambiguous matches, disputed amounts and customer-specific decisions.", "Keeping the source reference beside each output gives finance teams a direct way to inspect the result and see what needs attention."] },
      { heading: "Buy the output on a recurring cadence", paragraphs: ["A finance team should receive reconciled records, an exception queue with reasons, and a report that shows ownership and next action. Pricing can follow monthly volume, complexity and service levels.", "The customer keeps control of business policies and approvals while the service provider coordinates the processing and review work around them."] },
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
  {
    slug: "integrating-ai-with-enterprise-systems",
    title: "Security questionnaires depend on approved evidence",
    summary: "A reliable questionnaire workflow connects each customer answer to an approved source, the right reviewer and a clear renewal date.",
    date: "2026-12-11", category: "Security operations", minutes: 5,
    sections: [
      { heading: "Create a source for approved answers", paragraphs: ["Security questionnaires ask for information about policies, controls, subprocessors, access and incident practices. Teams lose time when the source lives in email threads or when answers cannot be tied to a current document.", "A controlled evidence library identifies the owner, approval date, permitted use and review date for each source."] },
      { heading: "Trace responses to evidence", paragraphs: ["A prepared answer should point to the policy, control description or other approved record that supports it. When evidence does not answer the question, the item should go to the security owner for a decision.", "Qualified security professionals review sensitive statements and customer-specific commitments before they are returned."] },
      { heading: "Keep the request moving", paragraphs: ["A recurring workflow tracks the customer, deadline, requested documents, review owner and open questions in one queue.", "The finished response gives sales and security teams a consistent hand-off while keeping approval authority with the people accountable for the underlying controls."] },
    ],
  },
  {
    slug: "tax-preparation-workflows-for-qualified-firms",
    title: "Tax preparation workflows for qualified firms",
    summary: "Tax firms can add document and workpaper capacity through tightly scoped operations under professional direction, client authorization and controlled data access.",
    date: "2026-12-11", category: "Tax firm operations", minutes: 6,
    sections: [
      { heading: "Keep professional responsibility with the tax firm", paragraphs: ["An operations provider can organize source documents, prepare workpapers and coordinate missing-information tasks under the direction of the qualified tax professional. Advice, tax positions, review, signature and filing authority stay with the responsible firm.", "For US federal returns, people who prepare or substantially assist with preparation for compensation generally need a PTIN. Firms that electronically file returns for clients must be authorized IRS e-file providers."] },
      { heading: "Treat cross-border consent as part of the workflow", paragraphs: ["US tax-return information sent overseas for preparation requires taxpayer notice and consent under Section 7216. The responsible firm should identify the people and providers who can access return information and record the permitted purpose.", "Client contracts, approved systems, access boundaries, retention and secure deletion should be established before any source records move into the work queue."] },
      { heading: "Build controls before adding volume", paragraphs: ["Tax preparation firms are covered by the FTC Safeguards Rule. The written information-security program, access controls, encryption, staff practices and service-provider oversight must reflect the actual workflow.", "Indian privacy requirements and the rules of each tax jurisdiction also apply to the real processing arrangement. A qualified legal and security review should confirm the scope before the service accepts taxpayer data."] },
    ],
    sources: [
      { label: "IRS Section 7216 taxpayer consent FAQ", href: "https://www.irs.gov/newsroom/faqs-related-to-strengthened-taxpayer-control-over-tax-information" },
      { label: "IRS PTIN FAQ", href: "https://www.irs.gov/tax-professionals/frequently-asked-questions-do-i-need-a-ptin" },
      { label: "IRS EFIN FAQ", href: "https://www.irs.gov/e-file-providers/faqs-about-electronic-filing-identification-numbers-efin" },
      { label: "FTC Safeguards Rule guide", href: "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know" },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
