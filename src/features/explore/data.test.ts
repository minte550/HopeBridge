import { describe, expect, it } from "vitest";
import { exploreCategories, exploreOpportunities, filterExplore, progressPercent } from "./data";

describe("explore opportunities", () => {
  it("offers the five requested categories", () => {
    expect(exploreCategories).toEqual(["Education", "Healthcare", "Food", "Clothing", "Basic Needs"]);
  });
  it("filters by category", () => {
    const r = filterExplore(exploreOpportunities, "Clothing", "");
    expect(r.map((i) => i.id)).toEqual(["ex-school-uniform", "ex-warm-clothes"]);
  });
  it("searches title, support, and region case-insensitively", () => {
    expect(filterExplore(exploreOpportunities, "All", "UNIFORM").map((i) => i.id)).toEqual(["ex-school-uniform"]);
    expect(filterExplore(exploreOpportunities, "All", "gondar")).toHaveLength(1);
    expect(filterExplore(exploreOpportunities, "Food", "uniform")).toHaveLength(0);
  });
  it("computes progress and caps it at 100%", () => {
    expect(progressPercent({ goal: 12000, raised: 7800 })).toBe(65);
    expect(progressPercent({ goal: 100, raised: 250 })).toBe(100);
    expect(progressPercent({ goal: 0, raised: 5 })).toBe(0);
  });
  it("uses aliases only, never full names", () => {
    for (const i of exploreOpportunities) expect(i.alias).toMatch(/^(Learner|Child|Group|Household) [A-Z]$/);
  });
});
