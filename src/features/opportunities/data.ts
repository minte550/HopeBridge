export const categories = [
  "Education",
  "Healthcare",
  "Employment",
  "Mentorship",
  "Basic necessities",
  "Financial support",
] as const;
export type Category = (typeof categories)[number];
export type Opportunity = {
  id: string;
  category: Category;
  audience: "Children" | "Adults";
  title: string;
  alias: string;
  location: string;
  description: string;
  need: string;
  outcome: string;
  image: "education" | "employment" | "essentials" | "community";
  support: string;
  status: "Sample approved" | "Sample pending";
};

// Explicitly fictional, publishable summaries only. No personal or medical records.
export const opportunities: Opportunity[] = [
  {
    id: "a-path-to-learning",
    category: "Education",
    audience: "Children",
    title: "Keep a promising future in the classroom",
    alias: "Learner A",
    location: "Bahir Dar, Ethiopia",
    description:
      "A fictional child affected by parental loss and extreme poverty needs support to return to school. Identifying details and family history remain private.",
    need: "School fees and learning materials, coordinated through a responsible caregiver",
    outcome: "Access school and continue learning with appropriate caregiver support.",
    image: "education",
    support: "Tuition & learning materials",
    status: "Sample approved",
  },
  {
    id: "skills-for-independence",
    category: "Employment",
    audience: "Adults",
    title: "Turn new skills into a fresh start",
    alias: "Learner B",
    location: "Addis Ababa, Ethiopia",
    description:
      "A fictional adult aspiring tailor is building practical skills to create a more independent livelihood.",
    need: "Vocational training and access to sewing equipment",
    outcome: "Complete a tailoring course and prepare a first portfolio.",
    image: "employment",
    support: "Training & equipment",
    status: "Sample approved",
  },
  {
    id: "essentials-for-a-family",
    category: "Basic necessities",
    audience: "Children",
    title: "Help children grow in a safe, stable home",
    alias: "Household C",
    location: "Hawassa, Ethiopia",
    description:
      "Fictional children facing difficult circumstances need safe housing, nutritious food, and protection-focused support. Their whereabouts and circumstances remain private.",
    need: "Safe housing, food, and basic necessities coordinated through responsible care services",
    outcome:
      "Access a safe living environment and essential supplies with appropriate safeguarding.",
    image: "essentials",
    support: "Safe housing & basic necessities",
    status: "Sample approved",
  },
  {
    id: "access-to-care",
    category: "Healthcare",
    audience: "Children",
    title: "Make everyday care more accessible",
    alias: "Child D",
    location: "Dire Dawa, Ethiopia",
    description:
      "A fictional child needs help accessing appropriate healthcare through a responsible caregiver. No medical history or identifying information is shared.",
    need: "Caregiver-supported appointment transport and access to healthcare",
    outcome: "Access appropriate care with caregiver support and medical privacy protected.",
    image: "community",
    support: "Care access & transport",
    status: "Sample approved",
  },
  {
    id: "guidance-for-the-next-step",
    category: "Mentorship",
    audience: "Children",
    title: "Share guidance. Open new possibilities.",
    alias: "Learner E",
    location: "Addis Ababa, Ethiopia",
    description:
      "A fictional young learner needs safe, supervised mentorship to build confidence, life skills, and opportunities for personal development.",
    need: "Supervised mentoring and age-appropriate learning activities through responsible care services",
    outcome: "Build confidence and personal skills in a safe, supervised setting.",
    image: "education",
    support: "Supervised mentorship & life skills",
    status: "Sample approved",
  },
  {
    id: "a-small-business-start",
    category: "Financial support",
    audience: "Adults",
    title: "Help a small livelihood take root",
    alias: "Entrepreneur F",
    location: "Adama, Ethiopia",
    description:
      "A fictional adult entrepreneur needs support for essential tools to begin a small tailoring livelihood.",
    need: "Funding for a starter set of business tools",
    outcome: "Acquire essential tools and prepare a simple business plan.",
    image: "employment",
    support: "Tools & startup resources",
    status: "Sample approved",
  },
];

export function filterOpportunities(
  records: Opportunity[],
  category: Category | "All",
  search: string,
) {
  const query = search.trim().toLocaleLowerCase();
  return records
    .filter(
      (item) =>
        item.status === "Sample approved" &&
        (category === "All" || item.category === category) &&
        `${item.title} ${item.category} ${item.location} ${item.description} ${item.support}`
          .toLocaleLowerCase()
          .includes(query),
    )
    .sort((a, b) => Number(b.audience === "Children") - Number(a.audience === "Children"));
}

export function findOpportunity(id: string) {
  return opportunities.find((item) => item.id === id && item.status === "Sample approved");
}
