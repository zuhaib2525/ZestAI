import { describe, expect, it } from "vitest";
import { formRecipient, publicContacts } from "@/lib/contacts";

describe("company contact routes", () => {
  it("uses the requested inboxes by default", () => {
    expect(formRecipient("contact", "")).toBe("contact@zestai.in");
    expect(formRecipient("careers", "")).toBe("careers@zestai.in");
    expect(formRecipient("support", "")).toBe("support@zestai.in");
    expect(publicContacts.support).toBe("support@zestai.in");
  });

  it("allows an intentional deployment-specific form recipient override", () => {
    expect(formRecipient("contact", "enquiries@example.com")).toBe("enquiries@example.com");
    expect(formRecipient("support", "helpdesk@example.com")).toBe("helpdesk@example.com");
  });
});
