export type ProjectDraft = {
  name: string;
  website?: string;
  industry: string;
  status: "client-list-only" | "awaiting-details";
  public: boolean;
  logo: null;
  workPerformed: null;
  outcomes: null;
  testimonial: null;
  note: string;
};

// Internal case-study register only. Organization marks and text nameplates
// are maintained separately in src/lib/client-organizations.ts.
export const projectDrafts: ProjectDraft[] = [
  { name: "DBS Architectes", industry: "Architecture / built environment", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed client relationship; shown in the selected client list. Detailed scope and outcomes are not stated." },
  { name: "SuperKalam", industry: "Education technology", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed client relationship; shown in the selected client list. Detailed scope and outcomes are not stated." },
  { name: "JPMorgan Chase & Co.", industry: "Financial services", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed client relationship; shown in the selected client list. Detailed scope and outcomes are not stated." },
  { name: "AeroPress", website: "https://aeropress.com", industry: "Consumer products", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed client relationship; shown in the selected client list. Detailed scope and outcomes are not stated. No individual name or role is public." },
  { name: "Clean Hedge", industry: "Unconfirmed", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed client relationship; shown in the selected client list. Detailed scope and outcomes are not stated." },
  { name: "Lodha", industry: "Real estate", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed in the latest brief; shown as a text name only because no logo asset is present." },
  { name: "Kyber Resorts", industry: "Hospitality", status: "client-list-only", public: true, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-confirmed in the latest brief; shown as a text name only because no logo asset is present." },
  { name: "Cyber Resort Hotels", industry: "Hospitality", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Possible organization name from earlier notes. No public relationship claim until the exact entity is confirmed." },
  { name: "Bawa Hotel Group", industry: "Hospitality", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Mentioned for verification only. No public relationship claim." },
];
