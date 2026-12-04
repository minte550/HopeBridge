import { CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { formatBirr, progressPercent, type ExploreOpportunity } from "./data";
import { Link } from "@tanstack/react-router";

export function ExploreDetails({
  opportunity,
  onClose,
}: {
  opportunity: ExploreOpportunity | null;
  onClose: () => void;
}) {
  const percent = opportunity ? progressPercent(opportunity) : 0;
  return (
    <Dialog open={!!opportunity} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="explore-dialog">
        {opportunity && (
          <>
            <DialogHeader>
              <span className="section-eyebrow">{opportunity.category.toUpperCase()} · FICTIONAL SAMPLE</span>
              <DialogTitle className="explore-dialog-title">{opportunity.title}</DialogTitle>
              <DialogDescription>{opportunity.summary}</DialogDescription>
            </DialogHeader>
            <dl className="explore-facts">
              <div><dt>Required support</dt><dd>{opportunity.requiredSupport}</dd></div>
              <div><dt>General area</dt><dd>{opportunity.region}, Ethiopia</dd></div>
              <div><dt>Represented by</dt><dd>{opportunity.representedBy}</dd></div>
              <div><dt>Sample reference</dt><dd>{opportunity.alias}</dd></div>
            </dl>
            <div className="explore-progress">
              <div>
                <span>{percent}% funded</span>
                <span>{formatBirr(opportunity.raised)} of {formatBirr(opportunity.goal)}</span>
              </div>
              <Progress value={percent} aria-label={`${percent}% of sample goal`} />
            </div>
            <div>
              <h4 className="explore-subhead">Recorded milestones</h4>
              {opportunity.milestones.length ? (
                <ul className="explore-milestones">
                  {opportunity.milestones.map((m) => (
                    <li key={m}><CheckCircle2 size={15} /> {m}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No milestones recorded yet.</p>
              )}
            </div>
            <p className="form-notice">
              <LockKeyhole size={16} /> Sponsors never contact children directly. All support is
              coordinated through the authorized representative.
            </p>
            <Button asChild>
              <Link to="/sponsor/register"><ShieldCheck /> Register interest as a sponsor</Link>
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
