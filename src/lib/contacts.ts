export const publicContacts = {
  enquiry: "contact@zestai.in",
  careers: "hr@zestai.in",
  support: "support@zestai.in",
  phoneDisplay: "+91 93265 78075",
  phoneHref: "+919326578075",
} as const;

export type FormKind = "contact" | "careers" | "support";

export function formRecipient(kind: FormKind, configured?: string) {
  const fallback = kind === "contact" ? publicContacts.enquiry : kind === "careers" ? publicContacts.careers : publicContacts.support;
  return configured?.trim() || fallback;
}
