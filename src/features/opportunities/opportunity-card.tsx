import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, BadgeCheck, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Opportunity } from "./data";
import { opportunityImages } from "./media";

export function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  return (
    <article className="opportunity-card">
      <Link
        to="/opportunities/$opportunityId"
        params={{ opportunityId: opportunity.id }}
        className="card-image-link"
        aria-label={opportunity.title}
      >
        <img
          src={opportunityImages[opportunity.image]}
          alt={`Illustrative ${opportunity.category.toLowerCase()} support scene`}
          width={1024}
          height={768}
          loading="lazy"
        />
        <span className="category-tag">{opportunity.category}</span>
        <span className="sample-image-label">Illustrative image</span>
      </Link>
      <div className="card-content">
        <div className="card-meta">
          <span>
            <MapPin size={13} />
            {opportunity.location}
          </span>
          <span className="approved">
            <BadgeCheck size={14} />
            Sample approved
          </span>
        </div>
        <h3>
          <Link to="/opportunities/$opportunityId" params={{ opportunityId: opportunity.id }}>
            {opportunity.title}
          </Link>
        </h3>
        <p>{opportunity.description}</p>
        <div className="card-need">
          <HandHeart size={17} />
          <span>{opportunity.support}</span>
        </div>
        <div className="card-footer">
          <span>Fictional case · {opportunity.alias}</span>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/opportunities/$opportunityId" params={{ opportunityId: opportunity.id }}>
              View opportunity <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
