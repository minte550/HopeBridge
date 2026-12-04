import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, MapPin, ShieldCheck, HandHeart, Sprout, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { findOpportunity } from "@/features/opportunities/data";
import { opportunityImages } from "@/features/opportunities/media";

export const Route = createFileRoute("/opportunities/$opportunityId")({
  loader: ({ params }) => {
    const opportunity = findOpportunity(params.opportunityId);
    if (!opportunity) throw notFound();
    return opportunity;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} — HopeBridge`
          : "Opportunity unavailable — HopeBridge",
      },
      {
        name: "description",
        content: loaderData?.description ?? "This HopeBridge opportunity is unavailable.",
      },
      {
        property: "og:title",
        content: loaderData
          ? `${loaderData.title} — HopeBridge`
          : "Opportunity unavailable — HopeBridge",
      },
      {
        property: "og:description",
        content: loaderData?.description ?? "This HopeBridge opportunity is unavailable.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OpportunityDetail,
});

function OpportunityDetail() {
  const opportunity = Route.useLoaderData();
  return (
    <main className="page-width detail-page">
      <Button variant="ghost" asChild>
        <Link to="/">
          <ArrowLeft />
          All opportunities
        </Link>
      </Button>
      <div className="detail-heading">
        <span className="section-eyebrow">{opportunity.category}</span>
        <h1>{opportunity.title}</h1>
        <div className="detail-meta">
          <span>
            <MapPin size={16} />
            {opportunity.location}
          </span>
          <span>
            <ShieldCheck size={16} />
            Sample approved
          </span>
          <span>Fictional case · {opportunity.alias}</span>
        </div>
      </div>
      <div className="detail-grid">
        <div>
          <img
            className="detail-image"
            src={opportunityImages[opportunity.image]}
            width={1024}
            height={768}
            alt={`Illustrative ${opportunity.category.toLowerCase()} support scene`}
          />
          <span className="image-caption">
            Illustrative image, not a photograph of a beneficiary.
          </span>
          <section className="detail-section">
            <h2>A path forward</h2>
            <p>{opportunity.description}</p>
          </section>
        </div>
        <aside className="detail-summary">
          <section>
            <HandHeart />
            <h2>Support needed</h2>
            <p>{opportunity.need}</p>
          </section>
          <section>
            <Sprout />
            <h2>The next milestone</h2>
            <p>{opportunity.outcome}</p>
          </section>
          <section>
            <ShieldCheck />
            <h2>Privacy comes first</h2>
            <p>
              Only a fictional alias and general region are shown. No personal details or supporting
              records are published.
            </p>
          </section>
          <div className="detail-demo-note">
            <FlaskConical size={20} />
            <p>
              This is a fictional opportunity. Applications, commitments, and payments are not
              available in this preview.
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
