import { describe, expect, it } from "vitest";
import { getChildOpportunities, supportAreas } from "./data";

describe("child-focused homepage opportunities", () => {
  it("features only child cases, not adult beneficiaries", () => {
    const records = getChildOpportunities("All", "");
    expect(records).toHaveLength(4);
    expect(records.every((item) => item.audience === "Children")).toBe(true);
  });
  it("features only reviewed fictional cases", () => {
    expect(getChildOpportunities("All", "").map((item) => item.status)).toEqual(
      Array(4).fill("Sample approved"),
    );
  });
  it("keeps every featured opportunity in Ethiopia", () => {
    expect(
      getChildOpportunities("All", "").map((item) => item.location.split(", ").at(-1)),
    ).toEqual(Array(4).fill("Ethiopia"));
  });
  it("matches safe housing to a housing support case", () => {
    expect(getChildOpportunities("Safe housing", "").map((item) => item.id)).toEqual([
      "essentials-for-a-family",
    ]);
  });
  it("matches development to supervised age-appropriate support", () => {
    expect(getChildOpportunities("Development opportunities", "").map((item) => item.id)).toEqual([
      "guidance-for-the-next-step",
    ]);
  });
  it("combines area selection and Ethiopian location search", () => {
    expect(getChildOpportunities("Education", "BAHIR DAR").map((item) => item.id)).toEqual([
      "a-path-to-learning",
    ]);
    expect(getChildOpportunities("Healthcare", "Bahir Dar")).toEqual([]);
  });
  it("provides the six support areas in the updated brief", () => {
    expect(supportAreas.map((item) => item.name)).toEqual([
      "Education",
      "Healthcare",
      "Food & basic necessities",
      "Safe housing",
      "Mentorship",
      "Development opportunities",
    ]);
  });
});
