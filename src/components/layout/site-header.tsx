import { Link } from "@tanstack/react-router";
import { HeartHandshake, ArrowUpRight, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <>
      <div className="sample-strip">
        <FlaskConical size={13} /> Fictional data only <span className="strip-divider">·</span> No
        real contributions or personal records
      </div>
      <header className="site-header">
        <div className="page-width header-inner">
          <Link to="/" className="brand" aria-label="HopeBridge home">
            <span className="brand-symbol">
              <HeartHandshake size={26} strokeWidth={1.7} />
            </span>
            <span>
              Hope<span className="text-primary">Bridge</span>
              <small>EVERY CHILD DESERVES A CHANCE TO THRIVE</small>
            </span>
          </Link>
          <nav aria-label="Main navigation">
            <Button variant="ghost" asChild>
              <Link to="/sponsor/register" className="nav-explore">
                Become a sponsor
              </Link>
            </Button>
            <span className="header-divider" />
            <span className="sample-label">Children first · Ethiopia</span>
            <Button variant="outline" asChild>
              <Link to="/opportunities">
                Find a cause <ArrowUpRight />
              </Link>
            </Button>
          </nav>
        </div>
      </header>
    </>
  );
}
