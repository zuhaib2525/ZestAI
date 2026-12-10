import { describe, expect, it } from "vitest";
import { careerSchema, contactSchema, supportSchema } from "@/lib/form-schemas";

describe("public submission validation", () => {
  it("accepts a complete contact enquiry and rejects unexpected fields", () => {
    const submission = {
      name: "Jordan Lee", email: "jordan@example.org", company: "Example Ltd", serviceArea: "freight-audit",
      operationalProblem: "We would like to assess a document workflow.", monthlyWorkload: "100-500",
      privacyAcknowledged: true, website: "", turnstileToken: "",
    };
    expect(contactSchema.safeParse(submission).success).toBe(true);
    expect(contactSchema.safeParse({ ...submission, admin: true }).success).toBe(false);
  });

  it("accepts the three focused service areas and rejects retired catalogue options", () => {
    const base = {
      name: "Jordan Lee", email: "jordan@example.org", company: "Example Ltd",
      operationalProblem: "We need recurring exception review.", monthlyWorkload: "100-500",
      privacyAcknowledged: true,
    };
    for (const serviceArea of ["freight-audit", "ap-exceptions", "supplier-reconciliation"]) {
      expect(contactSchema.safeParse({ ...base, serviceArea }).success).toBe(true);
    }
    expect(contactSchema.safeParse({ ...base, serviceArea: "security-compliance" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...base, serviceArea: "tax-firm-support" }).success).toBe(false);
  });

  it("rejects malformed email, missing acknowledgement and excessive message length", () => {
    const submission = {
      name: "Jordan Lee", email: "not-an-email", company: "Example Ltd", serviceArea: "freight-audit",
      operationalProblem: "x".repeat(4001), monthlyWorkload: "100-500",
      privacyAcknowledged: false, website: "", turnstileToken: "",
    };
    expect(contactSchema.safeParse(submission).success).toBe(false);
  });

  it("accepts a careers application without a resume file and normalises empty links", () => {
    const parsed = careerSchema.safeParse({
      name: "Jordan Lee", email: "jordan@example.org", role: "Software engineering", experience: "I build reliable web systems.",
      linkedin: "", portfolio: "", privacyAcknowledged: true, website: "", turnstileToken: "",
    });
    expect(parsed.success).toBe(true);
    if (parsed.success) expect(parsed.data.linkedin).toBeUndefined();
  });

  it("rejects unsafe or malformed portfolio links", () => {
    expect(careerSchema.safeParse({
      name: "Jordan Lee", email: "jordan@example.org", role: "Software engineering", experience: "A short summary.",
      linkedin: "javascript:alert(1)", portfolio: "", privacyAcknowledged: true,
    }).success).toBe(false);
  });

  it("validates support requests and rejects unknown categories or missing privacy acknowledgement", () => {
    const submission = {
      name: "Jordan Lee", email: "jordan@example.org", category: "technical-issue", subject: "Cannot access a workspace",
      details: "The sign-in page returns an error after the access request was approved.", privacyAcknowledged: true,
      website: "", turnstileToken: "",
    };
    expect(supportSchema.safeParse(submission).success).toBe(true);
    expect(supportSchema.safeParse({ ...submission, category: "urgent-secret" }).success).toBe(false);
    expect(supportSchema.safeParse({ ...submission, privacyAcknowledged: false }).success).toBe(false);
    expect(supportSchema.safeParse({ ...submission, email: "not-an-email" }).success).toBe(false);
  });
});
