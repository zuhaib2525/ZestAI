import { publicContacts, type FormKind } from "@/lib/contacts";

const recipients = {
  contact: publicContacts.enquiry,
  careers: publicContacts.careers,
  support: publicContacts.support,
} satisfies Record<FormKind, string>;

const subjects = {
  contact: "ZestAI service enquiry",
  careers: "ZestAI careers enquiry",
  support: "ZestAI support request",
} satisfies Record<FormKind, string>;

const fieldLabels: Record<string, string> = {
  name: "Name",
  email: "Email",
  company: "Company",
  serviceArea: "Service area",
  monthlyWorkload: "Monthly workload",
  operationalProblem: "Work to be handled",
  role: "Role of interest",
  experience: "Relevant experience",
  linkedin: "LinkedIn",
  portfolio: "Portfolio or GitHub",
  category: "Support category",
  subject: "Subject",
  details: "Request details",
};

export function formFallbackMailto(kind: FormKind, data: Record<string, FormDataEntryValue | boolean | undefined>) {
  const details = Object.entries(data)
    .filter(([key, value]) => value !== undefined && !["website", "turnstileToken", "privacyAcknowledged"].includes(key))
    .map(([key, value]) => `${fieldLabels[key] ?? key}: ${String(value).slice(0, 800)}`)
    .join("\n\n");
  const body = `Please send this ${kind === "contact" ? "service enquiry" : kind === "careers" ? "careers enquiry" : "support request"} to the ZestAI team.\n\n${details}`.slice(0, 3200);
  return `mailto:${recipients[kind]}?subject=${encodeURIComponent(subjects[kind])}&body=${encodeURIComponent(body)}`;
}
