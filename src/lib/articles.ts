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
    title: "How to choose an AI automation opportunity that is ready for a pilot",
    summary: "A practical way to identify repeatable work, test feasibility and define useful guardrails before selecting a model or vendor.",
    date: "2026-12-07", category: "Implementation", minutes: 6,
    sections: [
      { heading: "Start with work, not a model", paragraphs: ["A useful automation candidate is a real piece of work with an owner, a clear input and a visible outcome. Begin by observing how people complete it today. List the hand-offs, tools, exceptions and points where judgement changes the next step.", "This often reveals that the best first improvement is process simplification, better search or a deterministic integration. Use a generative model only when flexible interpretation or language handling is genuinely useful."] },
      { heading: "Look for a stable task boundary", paragraphs: ["Good pilot candidates tend to have a bounded start and finish, enough representative examples to evaluate, and a person who can review uncertain cases. A task that changes every week or depends on undocumented context is harder to automate safely.", "Before building, agree on the cases the system must handle, the cases it must escalate, and how the team will notice when quality changes."] },
      { heading: "Define the guardrails with the workflow", paragraphs: ["Map which systems the automation can read or change. Keep permissions narrow, validate structured outputs before using them, and preserve a way to stop or reverse actions. Make the human hand-off part of the design instead of a note for later.", "For a first pilot, prefer recommendations or prepared actions that a person approves over irreversible actions that happen without review."] },
      { heading: "Measure the process, including failure", paragraphs: ["Choose a small set of measures before launch: completion quality, time spent on the whole task, correction effort, escalation frequency and user confidence can all help. Establish a baseline and define what would lead you to stop, change or extend the pilot.", "A pilot is a learning instrument. Its job is to test assumptions with real users and representative work, not to produce a guaranteed savings figure."] },
      { heading: "Make the next decision explicit", paragraphs: ["At the end of the pilot, compare results with the agreed criteria. Document what was learned, what remains uncertain, who owns the system and what operational support production would require. A clear decision to narrow or stop is also a useful outcome."] },
    ],
  },
  {
    slug: "designing-useful-ai-agents",
    title: "Designing AI agents around bounded work and human control",
    summary: "A grounded design pattern for agents that can use tools while keeping scope, permissions and escalation visible.",
    date: "2026-12-07", category: "AI agents", minutes: 7,
    sections: [
      { heading: "Give an agent one job", paragraphs: ["An agent becomes easier to test when its responsibility is narrow. Define the task, the allowed inputs, the expected output and the conditions that require a person. Avoid broad instructions such as ‘run operations’ that hide many different decisions inside one prompt.", "If the task can be handled with a normal form, query or rule, that may be a simpler and more dependable design."] },
      { heading: "Treat tools like permissions", paragraphs: ["Every tool is a capability. Give the agent only the actions it needs and separate reading from writing where possible. Require approval before actions that affect customers, money, access, records or other consequential outcomes.", "Validate arguments and responses at the application boundary. A model response is untrusted input even when it came from a model hosted by a trusted provider."] },
      { heading: "Prepare for incomplete context", paragraphs: ["Agents encounter missing records, contradictory instructions and tool outages. Make the expected behavior explicit: ask a clarifying question, return a limited answer or hand off with the context already gathered.", "A graceful stop is a successful safety behavior. Do not pressure a system to produce an answer when the available evidence is insufficient."] },
      { heading: "Evaluate the whole system", paragraphs: ["A prompt test alone does not measure an agent. Test the model, retrieval, tool selection, permissions, retries and final workflow together. Include ordinary tasks, edge cases, adversarial instructions and service failures in the evaluation set.", "Track outcomes after launch and keep a versioned record of prompts, tools and evaluation results so changes can be reviewed and rolled back."] },
      { heading: "Keep a person in the operating model", paragraphs: ["People need to know what the agent did, what information it used and what action is waiting for approval. Define who receives exceptions, what they can correct and how recurring issues reach the system owner.", "An agent is part of a process and its governance. Its usefulness depends on the people and controls around it as much as on its model."] },
    ],
  },
  {
    slug: "integrating-ai-with-enterprise-systems",
    title: "Integrating AI with enterprise systems: five design questions",
    summary: "Questions to settle around data flows, identity, resilience, observability and ownership before an AI feature reaches production.",
    date: "2026-12-07", category: "Enterprise engineering", minutes: 6,
    sections: [
      { heading: "Which data needs to move?", paragraphs: ["Draw the data flow from source system to model and back. Identify personal, confidential or regulated information, the purpose for each field, where it is processed and how long it is retained. Keep the payload focused on the task.", "A vendor’s product documentation is only one input; confirm the actual contract, account settings, region and product behavior that will be used."] },
      { heading: "Whose identity does the integration use?", paragraphs: ["Prefer service identities with least privilege and an owner. Separate test and production credentials, keep secrets outside client code and rotate them using a documented process.", "Where user-level access matters, ensure the integration respects the same authorization rules that govern the source records."] },
      { heading: "What happens when a dependency fails?", paragraphs: ["Model timeouts, rate limits, invalid output and partial completion. Decide which steps can be retried safely, how duplicates are prevented, and what work should pause for a person.", "A fallback should be a defined behavior, not an untested assumption that another provider or model will work identically."] },
      { heading: "Can operators see what happened?", paragraphs: ["Record operational events needed for troubleshooting: correlation identifiers, system version, outcome, duration and error class. Avoid logging message bodies or personal data unless there is a defined need, access policy and retention schedule.", "Operators should be able to identify the affected workflow without exposing more customer information than the response requires."] },
      { heading: "Who owns changes after launch?", paragraphs: ["Name owners for the integration, source schema, model configuration, privacy review and user-facing process. Agree on change control, evaluation, incident response and retirement before the first production release.", "The smallest safe integration is often easier to support than a broad connection that spans systems without a clear operational boundary."] },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
