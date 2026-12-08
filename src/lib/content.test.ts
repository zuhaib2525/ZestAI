import { describe, expect, it } from "vitest";
import { services } from "@/lib/services";
import { articles } from "@/lib/articles";

describe("public content", () => {
  it("contains all twelve service routes with distinct slugs and limits", () => {
    expect(services).toHaveLength(12);
    expect(new Set(services.map((service) => service.slug)).size).toBe(12);
    for (const service of services) {
      expect(service.problem.length).toBeGreaterThan(20);
      expect(service.limitations.length).toBeGreaterThan(0);
    }
  });

  it("has unique article routes and section content", () => {
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
    for (const article of articles) {
      expect(article.sections.length).toBeGreaterThan(2);
      expect(article.minutes).toBeGreaterThan(0);
    }
  });
});
