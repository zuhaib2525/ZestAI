export const publicContacts = {
  enquiry: "contact@zestai.in",
  careers: "careers@zestai.in",
  support: "support@zestai.in",
} as const;

export type FormKind = "contact" | "careers" | "support";

export function formRecipient(kind: FormKind, configured?: string) {
  const fallback = kind === "contact" ? publicContacts.enquiry : kind === "careers" ? publicContacts.careers : publicContacts.support;
  return configured?.trim() || fallback;
}
