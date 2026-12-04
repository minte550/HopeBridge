import { useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OpportunityCard } from "@/features/opportunities/opportunity-card";
import { getChildOpportunities, supportAreas, type SupportArea } from "./data";

type Props = {
  area: SupportArea | "All";
  onAreaChange: (area: SupportArea | "All") => void;
};

export function OpportunityBrowser({ area, onAreaChange: setArea }: Props) {
  const [search, setSearch] = useState("");
  const results = getChildOpportunities(area, search);
  return (
    <section
        className="home-section page-width"
        id="opportunities"
        aria-labelledby="opportunities-heading"
      >
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">FIND YOUR CONNECTION</span>
            <h2 id="opportunities-heading">A little support. A new beginning.</h2>
            <p>Anonymized child-support opportunities, represented through responsible care.</p>
          </div>
          <span className="fictional-note">
            <span /> Fictional opportunities only
          </span>
        </div>
        <div className="category-filters" aria-label="Support area">
          <Button
            variant={area === "All" ? "default" : "ghost"}
            aria-pressed={area === "All"}
            onClick={() => setArea("All")}
          >
            All opportunities
          </Button>
          {supportAreas.map((item) => (
            <Button
              key={item.name}
              variant={area === item.name ? "default" : "ghost"}
              aria-pressed={area === item.name}
              onClick={() => setArea(item.name)}
            >
              {item.name}
            </Button>
          ))}
        </div>
        <div className="search-row">
          <label className="search-field">
            <Search size={18} />
            <input
              aria-label="Search opportunities"
              placeholder="Search by need or Ethiopian city"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <Button
                size="icon"
                variant="ghost"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <X />
              </Button>
            )}
          </label>
          <span className="result-count" role="status">
            {results.length} {results.length === 1 ? "opportunity" : "opportunities"}
          </span>
        </div>
        {results.length ? (
          <div className="opportunity-grid">
            {results.map((item) => (
              <OpportunityCard opportunity={item} key={item.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search />
            <h3>No opportunities found</h3>
            <p>Try a different need, support area, or city.</p>
            <Button
              variant="outline"
              onClick={() => {
                setArea("All");
                setSearch("");
              }}
            >
              Clear filters <ArrowRight />
            </Button>
          </div>
        )}
    </section>
  );
}
