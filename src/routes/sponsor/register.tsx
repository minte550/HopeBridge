import { createFileRoute } from "@tanstack/react-router";
import { InterestForm } from "@/features/home/interest-form";
import { supportAreas } from "@/features/home/data";

export const Route = createFileRoute("/sponsor/register")({
  head: () => ({
    meta: [
      { title: "Become a sponsor — HopeBridge" },
      { name: "description", content: "Register your interest in sponsoring children's education, health, and wellbeing in Ethiopia." },
      { property: "og:title", content: "Become a sponsor — HopeBridge" },
      { property: "og:description", content: "Sponsor registration for HopeBridge. Preview only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <InterestForm
      eyebrow="SPONSOR REGISTRATION"
      title="Become a sponsor"
      intro="Support a child’s schooling, health, nutrition, housing, or mentorship. Sponsors never contact children directly; support is coordinated through authorized guardians and organizations."
      steps={[
        "Tell us about yourself and the support you’d like to give.",
        "An administrator reviews your registration.",
        "You choose an anonymized opportunity and receive progress updates.",
      ]}
      fields={[
        { name: "name", label: "Full name" },
        { name: "email", label: "Email", type: "email" },
        { name: "area", label: "Support area of interest", options: supportAreas.map((a) => a.name) },
        { name: "note", label: "Anything you’d like us to know (optional)", type: "textarea", required: false },
      ]}
      submitLabel="Register interest"
    />
  ),
});
