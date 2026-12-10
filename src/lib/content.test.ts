import { describe, expect, it } from "vitest";
import { articles } from "@/lib/articles";
import { operationalMetrics } from "@/lib/operational-metrics";

describe("public content", () => {
  it("defines operational measures without publishing unverified values", () => {
    expect(operationalMetrics.map((metric) => metric.label)).toEqual([
      "Cost per completed task",
      "Turnaround time",
      "Accuracy",
      "Exception rate",
      "Human review minutes",
      "Customer acceptance",
      "Retention",
      "Gross margin",
      "Revenue per employee",
    ]);
    expect(operationalMetrics.every((metric) => metric.value === undefined)).toBe(true);
  });

  it("has unique article routes and section content", () => {
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
    for (const article of articles) {
      expect(article.sections.length).toBeGreaterThan(2);
      expect(article.minutes).toBeGreaterThan(0);
    }
  });
});
