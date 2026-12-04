import { createFileRoute } from "@tanstack/react-router";
import { ExplorePage } from "@/features/explore/explore-page";

export const Route = createFileRoute("/opportunities/")({
  head: () => ({
    meta: [
      { title: "Explore Opportunities — HopeBridge" },
      { name: "description", content: "Browse anonymized, fictional child-support opportunities in Ethiopia: education, healthcare, food, clothing, and basic needs." },
      { property: "og:title", content: "Explore Opportunities — HopeBridge" },
      { property: "og:description", content: "Find a child-support need to help meet, with privacy protected. Fictional samples only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ExplorePage,
});
