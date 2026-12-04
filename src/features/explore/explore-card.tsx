import { GraduationCap, Stethoscope, Soup, Shirt, House, HandHeart, MapPin, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { avatarFor } from "./avatars";
import { caseId, exploreOpportunities, formatBirr, progressPercent, type ExploreCategory, type ExploreOpportunity } from "./data";

export const categoryIcons: Record<ExploreCategory, typeof House> = {
  Education: GraduationCap,
  Healthcare: Stethoscope,
  Food: Soup,
  Clothing: Shirt,
  "Basic Needs": House,
};

export function ExploreCard({
  opportunity,
  onView,
}: {
  opportunity: ExploreOpportunity;
  onView: (item: ExploreOpportunity) => void;
}) {
  const Icon = categoryIcons[opportunity.category];
  const percent = progressPercent(opportunity);
  return (
    <article className="explore-card">
      <div className="explore-card-top">
        <img
          className="explore-avatar"
          src={avatarFor(exploreOpportunities.findIndex((o) => o.id === opportunity.id))}
          alt="Illustrated avatar, not a real child"
          width={56}
          height={56}
          loading="lazy"
        />
        <div className="explore-card-labels">
          <span className="explore-case-id">Case {caseId(opportunity)}</span>
          <span className="explore-category"><Icon size={14} /> {opportunity.category}</span>
        </div>
      </div>
      <h3>{opportunity.title}</h3>
      <p>{opportunity.summary}</p>
      <div className="card-need">
        <HandHeart size={17} />
        <span><strong>Required support:</strong> {opportunity.requiredSupport}</span>
      </div>
      <div className="explore-progress">
        <div>
          <span>{percent}% funded</span>
          <span>{formatBirr(opportunity.raised)} of {formatBirr(opportunity.goal)}</span>
        </div>
        <Progress value={percent} aria-label={`${percent}% of sample goal`} />
      </div>
      <div className="card-footer">
        <span><MapPin size={12} /> {opportunity.region} · {opportunity.alias}</span>
        <Button variant="ghost" size="sm" onClick={() => onView(opportunity)}>
          View details <ArrowUpRight />
        </Button>
      </div>
    </article>
  );
}
