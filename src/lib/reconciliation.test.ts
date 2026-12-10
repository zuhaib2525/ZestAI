import { describe, expect, it } from "vitest";
import { reconcile, sampleInvoices, samplePayments, summarize } from "@/lib/reconciliation";

describe("synthetic invoice reconciliation", () => {
  const results = reconcile(sampleInvoices, samplePayments);

  it("matches reference and amount deterministically", () => {
    expect(results.find((item) => item.invoice.id === "DOC-001")).toMatchObject({ status: "matched", payment: { id: "PAY-771" } });
  });

  it("flags amount differences, missing payments, duplicates, and uncertain cases", () => {
    expect(results.find((item) => item.invoice.id === "DOC-002")?.status).toBe("discrepancy");
    expect(results.find((item) => item.invoice.id === "DOC-003")?.status).toBe("review");
    expect(results.find((item) => item.invoice.id === "DOC-004")?.status).toBe("duplicate");
    expect(results.find((item) => item.invoice.id === "DOC-005")?.status).toBe("duplicate");
    expect(results.find((item) => item.invoice.id === "DOC-007")?.status).toBe("review");
    expect(results.find((item) => item.invoice.id === "DOC-008")?.status).toBe("missing");
  });

  it("reports the sample counts without presenting them as operating metrics", () => {
    expect(summarize(results)).toEqual({ matched: 2, discrepancy: 1, missing: 1, duplicate: 2, review: 2 });
  });

  it("routes multiple exact amount candidates to review instead of selecting arbitrarily", () => {
    const [invoice] = sampleInvoices;
    const payments = [samplePayments[0], { ...samplePayments[0], id: "PAY-999" }];
    const [result] = reconcile([invoice], payments);
    expect(result.status).toBe("review");
    expect(result.reason).toContain("More than one payment");
  });
});
