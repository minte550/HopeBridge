import { createFileRoute } from "@tanstack/react-router";
import { InterestForm } from "@/features/home/interest-form";

export const Route = createFileRoute("/organizations")({
  head: () => ({
    meta: [
      { title: "For organizations — HopeBridge" },
      { name: "description", content: "How child-protection organizations, schools, clinics, and companies can register or contact HopeBridge." },
      { property: "og:title", content: "For organizations — HopeBridge" },
      { property: "og:description", content: "Organization registration and contact process. Preview only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <InterestForm
      eyebrow="FOR ORGANIZATIONS"
      title="Partner with HopeBridge"
      intro="Child-protection organizations can represent children’s needs; schools, clinics, and companies can offer services, supplies, or funding."
      steps={[
        "Send your organization’s details and how you’d like to take part.",
        "An administrator checks your registration documents.",
        "Once approved, you can submit needs or offer support.",
      ]}
      fields={[
        { name: "org", label: "Organization name" },
        { name: "contact", label: "Contact person" },
        { name: "email", label: "Work email", type: "email" },
        {
          name: "role",
          label: "How you’d like to take part",
          options: ["Represent children’s needs", "Offer services or supplies", "Provide funding", "Other / general enquiry"],
        },
        { name: "message", label: "Message", type: "textarea" },
      ]}
      submitLabel="Send registration request"
    />
  ),
});
