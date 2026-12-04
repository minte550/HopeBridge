import { describe, expect, it } from "vitest";
import { categories, filterOpportunities, opportunities, type Opportunity } from "./data";

describe("fictional opportunity discovery", () => {
  it("prioritizes children without excluding vulnerable adults", () => {
    const results = filterOpportunities(opportunities, "All", "");
    expect(results.filter((item) => item.audience === "Children")).toHaveLength(4);
    expect(results.filter((item) => item.audience === "Adults")).toHaveLength(2);
    expect(results.map((item) => item.audience)).toEqual([
      "Children",
      "Children",
      "Children",
      "Children",
      "Adults",
      "Adults",
    ]);
  });
  it("uses Ethiopian locations for every fictional opportunity", () => {
    expect(opportunities.length).toBeGreaterThan(0);
    for (const opportunity of opportunities) {
      expect(opportunity.location.split(", ").at(-1)).toBe("Ethiopia");
    }
  });
  it("covers the six agreed support categories", () => {
    expect(new Set(opportunities.map((item) => item.category))).toEqual(
      new Set([
        "Financial support",
        "Healthcare",
        "Education",
        "Mentorship",
        "Employment",
        "Basic necessities",
      ]),
    );
    expect(categories).toHaveLength(6);
  });
  it.each(categories)("only returns the selected %s category", (category) => {
    const results = filterOpportunities(opportunities, category, "");
    expect(results).toHaveLength(1);
    expect(results[0]?.category).toBe(category);
  });
  it("combines location search with the selected category", () => {
    expect(
      filterOpportunities(opportunities, "Education", "  BAHIR DAR  ").map((item) => item.id),
    ).toEqual(["a-path-to-learning"]);
    expect(filterOpportunities(opportunities, "Employment", "Bahir Dar")).toEqual([]);
  });
  it("excludes pending records even when their category and query match", () => {
    const original = opportunities[0];
    if (!original) throw new Error("Expected a fictional education fixture");
    const pending: Opportunity = { ...original, id: "unpublished", status: "Sample pending" };
    expect(filterOpportunities([pending], "Education", "classroom")).toEqual([]);
  });
});
