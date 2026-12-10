export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  minutes: number;
  sections: { heading: string; paragraphs: string[] }[];
};

export const articles: Article[] = [
  {
    slug: "choosing-an-ai-automation-opportunity",
    title: "How to scope a document operations pilot",
    summary: "Define one repeated task, its inputs, exceptions, customer acceptance rules and a baseline before choosing technology.",
    date: "2026-12-11", category: "Pilot design", minutes: 5,
    sections: [
      { heading: "Start with a repeated task", paragraphs: ["Choose work that happens often enough to observe and has a clear owner. Describe what starts the task, what a completed result looks like, and what makes it fail or wait.", "A narrow task is easier to evaluate than a broad goal such as automating finance. Begin with one recurring process and ask whether the customer can define an accepted outcome."] },
      { heading: "Map inputs and exceptions", paragraphs: ["List every source of information, including documents, spreadsheets, email and business systems. Record who can authorize access and what data should stay out of the pilot.", "Write down common exceptions before building. Missing references, duplicate records, amount differences and unclear supplier identities need explicit routes and owners."] },
      { heading: "Set the baseline", paragraphs: ["Measure the current process on a representative sample: time to completion, review effort, error corrections and the way the customer decides whether work is acceptable.", "Agree how a verified answer will be established. Without ground truth and acceptance criteria, a pilot can produce activity without showing whether the service is useful."] },
      { heading: "Bound the first test", paragraphs: ["Use a small approved sample, define who reviews outputs and agree what happens when a result is uncertain. Compare results with the existing process before expanding scope.", "The pilot should answer a business question: does the service complete this task at an acceptable quality and cost, with a review path the buyer trusts?"] },
    ],
  },
  {
    slug: "designing-useful-ai-agents",
    title: "Designing reviewable document workflows",
    summary: "Separate extraction, deterministic checks and human judgement so reviewers can see why each result was proposed.",
    date: "2026-12-11", category: "Workflow design", minutes: 5,
    sections: [
      { heading: "Keep the source close to the result", paragraphs: ["Store a reference to the source document beside each extracted field. A reviewer should be able to compare the proposed supplier, invoice number, amount and date with the original evidence.", "Treat extraction as a proposal until validation rules confirm that required fields are present and internally consistent."] },
      { heading: "Use explicit rules for exact checks", paragraphs: ["Invoice references, supplier identity and payment amounts can often be compared with deterministic rules. Normalize formatting, define tolerances with the finance owner and record which rule produced the result.", "Avoid silently accepting fuzzy matches when a wrong choice could affect a ledger or customer relationship. Ambiguous results should be visible."] },
      { heading: "Make uncertainty a normal output", paragraphs: ["A reliable workflow needs an exception queue for missing payments, duplicate documents, amount differences and uncertain matches. Give each case a reason and the evidence needed for a person to decide.", "A reviewer should be able to accept, correct or reject a proposed result. Record the disposition and preserve the audit trail needed by the customer."] },
      { heading: "Improve with permission", paragraphs: ["Corrections can help refine rules and evaluation cases, but operational feedback should be used only under agreed customer permissions and data controls.", "A workflow is ready to expand only when its outputs remain consistent across representative cases and the people accountable for the process accept the review model."] },
    ],
  },
  {
    slug: "integrating-ai-with-enterprise-systems",
    title: "What to measure in an AI-native service pilot",
    summary: "Track delivery cost, turnaround, verified accuracy, exception handling and acceptance before making scale or margin claims.",
    date: "2026-12-11", category: "Service operations", minutes: 6,
    sections: [
      { heading: "Measure completed work", paragraphs: ["Count tasks the customer accepts, not model calls or screens visited. Define the unit of work clearly and make exclusions visible.", "Cost per completed task should include model usage, infrastructure, human review, correction, onboarding and support. A narrow pilot can reveal which costs grow with volume."] },
      { heading: "Measure quality and variation", paragraphs: ["Compare outputs with a verified reference set. Track accuracy, rework and customer acceptance, then examine whether results vary across suppliers, document formats and exception types.", "A single average can hide important failures. Report what was tested, how the sample was selected and which cases still need human judgement."] },
      { heading: "Measure the review path", paragraphs: ["Track the exception rate, review minutes per task, correction rate and time from input to accepted output. These measures show whether the process is becoming easier to deliver without hiding work in a queue.", "Keep the reviewer’s role explicit. A person should know what evidence is available, what the system proposed and what authority they have to approve the result."] },
      { heading: "Treat economics as a hypothesis", paragraphs: ["Gross margin and revenue per employee are outcomes to establish from actual service delivery data. Do not infer them from software usage or a synthetic demonstration.", "Reusable workflows may reduce repeated effort, but the business should prove that the savings exceed model costs, review work, integration effort and customer-specific operating needs."] },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
