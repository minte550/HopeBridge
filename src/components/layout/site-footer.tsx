import { Link } from "@tanstack/react-router";
import { HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteFooter() {
  return (
    <footer className="site-footer home-footer">
      <div className="page-width footer-columns">
        <div>
          <Link to="/" className="brand">
            <HeartHandshake size={26} />
            <span>
              Hope<span className="text-primary">Bridge</span>
            </span>
          </Link>
          <p>Every child deserves a chance to thrive.</p>
          <small>Child-focused support · Ethiopia</small>
        </div>
        <div>
          <h3>HopeBridge</h3>
          <nav aria-label="Footer navigation">
            <Button variant="link" asChild>
              <Link to="/">Home</Link>
            </Button>
            <Button variant="link" asChild>
              <Link to="/opportunities">Opportunities</Link>
            </Button>
            <Button variant="link" asChild>
              <Link to="/sponsor/register">Become a sponsor</Link>
            </Button>
            <Button variant="link" asChild>
              <Link to="/organizations">For organizations</Link>
            </Button>
            <Button variant="link" asChild>
              <Link
                to="/opportunities/$opportunityId"
                params={{ opportunityId: "a-path-to-learning" }}
              >
                Featured education opportunity
              </Link>
            </Button>
          </nav>
        </div>
        <div>
          <h3>Contact</h3>
          <p>Organizations can reach us through the <Link to="/organizations">partner form</Link>.</p>
          <small>No personal beneficiary records are shared publicly.</small>
        </div>
      </div>
      <div className="page-width footer-bottom">
        <span>HopeBridge · Support with dignity</span>
        <small>Fictional samples only · No real contributions</small>
      </div>
    </footer>
  );
}
