// Fictional, anonymized samples only. No names, photos, exact addresses, or medical records.
export const exploreCategories = [
  "Education",
  "Healthcare",
  "Food",
  "Clothing",
  "Basic Needs",
] as const;
export type ExploreCategory = (typeof exploreCategories)[number];

export type ExploreOpportunity = {
  id: string;
  title: string;
  category: ExploreCategory;
  alias: string;
  region: string;
  summary: string;
  requiredSupport: string;
  goal: number;
  raised: number;
  representedBy: string;
  milestones: string[];
};

export const exploreOpportunities: ExploreOpportunity[] = [
  {
    id: "ex-school-year",
    title: "A full school year for a young learner",
    category: "Education",
    alias: "Learner A",
    region: "Bahir Dar area",
    summary: "A fictional child who lost a parent needs help staying enrolled in primary school.",
    requiredSupport: "Tuition, exercise books, and a school bag",
    goal: 12000,
    raised: 7800,
    representedBy: "Authorized guardian",
    milestones: ["Enrollment confirmed", "Term 1 supplies delivered"],
  },
  {
    id: "ex-reading-corner",
    title: "Reading materials for a community learning group",
    category: "Education",
    alias: "Group B",
    region: "Hawassa area",
    summary: "Fictional children in an after-school group need books suited to their reading level.",
    requiredSupport: "Graded reading books and stationery",
    goal: 6000,
    raised: 1500,
    representedBy: "Child-protection organization",
    milestones: ["Book list prepared"],
  },
  {
    id: "ex-health-checkups",
    title: "Routine health checkups through a partner clinic",
    category: "Healthcare",
    alias: "Child C",
    region: "Dire Dawa area",
    summary: "A fictional child needs access to routine checkups. Health details stay private with the caregiver and clinic.",
    requiredSupport: "Clinic visit fees and transport",
    goal: 5000,
    raised: 3500,
    representedBy: "Authorized guardian",
    milestones: ["Clinic partner confirmed"],
  },
  {
    id: "ex-school-meals",
    title: "Daily nutritious meals for school days",
    category: "Food",
    alias: "Learner D",
    region: "Adama area",
    summary: "A fictional child living in extreme poverty often attends school without a meal.",
    requiredSupport: "Three months of school-day meals",
    goal: 4500,
    raised: 4050,
    representedBy: "Child-protection organization",
    milestones: ["Meal provider selected", "Month 1 delivered", "Month 2 delivered"],
  },
  {
    id: "ex-family-food",
    title: "Monthly food basket for a child-headed household",
    category: "Food",
    alias: "Household E",
    region: "Addis Ababa area",
    summary: "Fictional siblings caring for one another need reliable staple foods each month.",
    requiredSupport: "Monthly staples: grains, oil, lentils",
    goal: 8000,
    raised: 2400,
    representedBy: "Child-protection organization",
    milestones: ["Needs assessment completed"],
  },
  {
    id: "ex-school-uniform",
    title: "School uniform and shoes",
    category: "Clothing",
    alias: "Learner F",
    region: "Mekelle area",
    summary: "A fictional child cannot attend school regularly without a uniform and proper shoes.",
    requiredSupport: "Two uniforms and one pair of shoes",
    goal: 2500,
    raised: 2500,
    representedBy: "Authorized guardian",
    milestones: ["Sizes recorded", "Items delivered"],
  },
  {
    id: "ex-warm-clothes",
    title: "Warm clothing for the cold season",
    category: "Clothing",
    alias: "Group G",
    region: "Debre Birhan area",
    summary: "Fictional children in a highland community need warm layers before the cold months.",
    requiredSupport: "Jackets, sweaters, and blankets",
    goal: 7000,
    raised: 900,
    representedBy: "Child-protection organization",
    milestones: [],
  },
  {
    id: "ex-hygiene-kits",
    title: "Hygiene kits and household essentials",
    category: "Basic Needs",
    alias: "Household H",
    region: "Gondar area",
    summary: "Fictional children in a vulnerable household need soap, sanitary items, and bedding.",
    requiredSupport: "Hygiene kits, mattress, and bedding",
    goal: 3500,
    raised: 1750,
    representedBy: "Authorized guardian",
    milestones: ["Items list approved"],
  },
];

export function progressPercent(item: Pick<ExploreOpportunity, "goal" | "raised">) {
  if (item.goal <= 0) return 0;
  return Math.min(100, Math.round((item.raised / item.goal) * 100));
}

export function filterExplore(
  records: ExploreOpportunity[],
  category: ExploreCategory | "All",
  search: string,
) {
  const query = search.trim().toLocaleLowerCase();
  return records.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      `${item.title} ${item.category} ${item.region} ${item.summary} ${item.requiredSupport}`
        .toLocaleLowerCase()
        .includes(query),
  );
}

export const formatBirr = (value: number) => `ETB ${value.toLocaleString("en-US")}`;

export function caseId(item: Pick<ExploreOpportunity, "id">) {
  const index = exploreOpportunities.findIndex((o) => o.id === item.id);
  return `HB-${String(index + 1).padStart(3, "0")}`;
}
