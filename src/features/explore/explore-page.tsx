import { useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  exploreCategories,
  exploreOpportunities,
  filterExplore,
  type ExploreCategory,
  type ExploreOpportunity,
} from "./data";
import { ExploreCard, categoryIcons } from "./explore-card";
import { ExploreDetails } from "./explore-details";

export function ExplorePage() {
  const [category, setCategory] = useState<ExploreCategory | "All">("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<ExploreOpportunity | null>(null);
  const results = filterExplore(exploreOpportunities, category, search);
  const reset = () => {
    setCategory("All");
    setSearch("");
  };
  return (
    <main className="home-page">
      <section className="process-band">
        <div className="page-width home-section explore-intro">
          <span className="section-eyebrow">EXPLORE OPPORTUNITIES</span>
          <h1>Find a need you can help meet.</h1>
          <p>
            Each opportunity is anonymized and shared by an authorized guardian or child-protection
            organization. No names, photos, exact addresses, or medical records are shown.
          </p>
          <span className="fictional-note"><span /> Fictional opportunities and amounts only</span>
        </div>
      </section>
      <section className="home-section page-width" aria-label="Opportunities">
        <div className="category-filters" aria-label="Support category">
          <Button variant={category === "All" ? "default" : "ghost"} aria-pressed={category === "All"} onClick={() => setCategory("All")}>
            All
          </Button>
          {exploreCategories.map((c) => {
            const Icon = categoryIcons[c];
            return (
              <Button key={c} variant={category === c ? "default" : "ghost"} aria-pressed={category === c} onClick={() => setCategory(c)}>
                <Icon /> {c}
              </Button>
            );
          })}
        </div>
        <div className="search-row">
          <label className="search-field">
            <Search size={18} />
            <input
              aria-label="Search opportunities"
              placeholder="Search by need, support, or area"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <Button size="icon" variant="ghost" aria-label="Clear search" onClick={() => setSearch("")}>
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
              <ExploreCard key={item.id} opportunity={item} onView={setSelected} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search />
            <h3>No opportunities found</h3>
            <p>Try a different category or search term.</p>
            <Button variant="outline" onClick={reset}>Clear filters <ArrowRight /></Button>
          </div>
        )}
      </section>
      <ExploreDetails opportunity={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
