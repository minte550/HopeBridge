import { createFileRoute } from "@tanstack/react-router";
import { Homepage } from "@/features/home/homepage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HopeBridge — Every child deserves a chance to thrive" },
      {
        name: "description",
        content:
          "Child-focused support in Ethiopia: education, healthcare, food, safe housing, mentorship, and development. Explore anonymized fictional opportunities.",
      },
      { property: "og:title", content: "HopeBridge — Every child deserves a chance to thrive" },
      {
        property: "og:description",
        content:
          "Connect care with possibility for children in Ethiopia, with privacy and safeguarding first. Fictional samples only.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Homepage,
});
