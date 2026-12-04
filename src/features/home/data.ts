import { filterOpportunities, opportunities } from "../opportunities/data";

export const supportAreas = [
  {
    name: "Education",
    description: "Learning materials and a place in the classroom.",
    category: "Education",
  },
  {
    name: "Healthcare",
    description: "Access to care, with medical privacy protected.",
    category: "Healthcare",
  },
  {
    name: "Food & basic necessities",
    description: "Nutritious food and everyday essentials.",
    category: "Basic necessities",
  },
  {
    name: "Safe housing",
    description: "Safe, stable surroundings and responsible care.",
    category: "Basic necessities",
  },
  {
    name: "Mentorship",
    description: "Guidance through safe, supervised relationships.",
    category: "Mentorship",
  },
  {
    name: "Development opportunities",
    description: "Life skills, confidence, and new possibilities.",
    category: "Mentorship",
  },
] as const;

export type SupportArea = (typeof supportAreas)[number]["name"];

export function getChildOpportunities(area: SupportArea | "All", search: string) {
  const category = supportAreas.find((item) => item.name === area)?.category ?? "All";
  return filterOpportunities(opportunities, category, search).filter(
    (item) => item.audience === "Children",
  );
}

// Demonstration values only, not measured HopeBridge results.
export const sampleImpact = [
  { value: 120, label: "Children supported" },
  { value: 36, label: "Sponsors & helpers" },
  { value: 8, label: "Partner organizations" },
  { value: 64, label: "Learning milestones" },
];

export const processSteps = [
  {
    title: "A need is shared",
    description:
      "An authorized guardian or child-protection organization represents a child’s needs.",
  },
  {
    title: "Careful review",
    description: "Administrators verify the application and prepare a privacy-safe summary.",
  },
  {
    title: "Support connects",
    description: "Sponsors and helpers coordinate assistance through authorized representatives.",
  },
  {
    title: "Progress is recorded",
    description: "Administrators document support and milestones with evidence, dates, and care.",
  },
];
