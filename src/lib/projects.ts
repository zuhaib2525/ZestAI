export type ProjectDraft = {
  name: string;
  website?: string;
  industry: string;
  status: "awaiting-client-permission" | "awaiting-details";
  public: false;
  logo: null;
  workPerformed: null;
  outcomes: null;
  testimonial: null;
  note: string;
};

// Internal case-study register only. Organization logos are maintained separately
// in src/lib/client-organizations.ts; no detailed case study is published here.
export const projectDrafts: ProjectDraft[] = [
  { name: "DBS Architectes", industry: "Architecture / built environment", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder confirms the organization was served and supplied its logo, now displayed on the Work page. Confirm the exact entity, dates, actual work and outcomes before publishing a case study." },
  { name: "SuperKalam", industry: "Education technology", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder confirms the organization was served and supplied its logo, now displayed on the Work page. Confirm the exact relationship, dates, actual deliverables and outcomes before publishing a case study." },
  { name: "JPMorgan Chase & Co.", industry: "Financial services", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder confirms the organization was served and supplied its logo, now displayed on the Work page. Confirm the contracting entity, dates, actual work and outcomes before publishing a case study." },
  { name: "AeroPress", website: "https://aeropress.com", industry: "Consumer products", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder confirms AeroPress was served and supplied its logo, now displayed on the Work page. Confirm the exact entity, dates, actual work and outcomes before publishing a case study. The previously supplied James Ickles name/role remains unverified and unpublished." },
  { name: "Clean Hedge", industry: "Unconfirmed", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder confirms the organization was served and supplied its logo, now displayed on the Work page. Confirm the exact legal entity, dates, actual work and outcomes before publishing a case study." },
  { name: "Cyber Resort Hotels", industry: "Hospitality", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Founder-mentioned organisation. Confirm exact entity, relationship, actual work and permission before any public claim." },
  { name: "Bawa Hotel Group", industry: "Hospitality", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Mentioned for verification only. No public relationship claim." },
  { name: "Khyber Resorts", industry: "Hospitality", status: "awaiting-details", public: false, logo: null, workPerformed: null, outcomes: null, testimonial: null, note: "Mentioned for verification only. No public relationship claim." },
];
