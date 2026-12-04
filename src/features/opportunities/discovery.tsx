import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Search,
  ShieldCheck,
  HeartHandshake,
  Sprout,
  GraduationCap,
  Stethoscope,
  BriefcaseBusiness,
  Users,
  House,
  Wallet,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, filterOpportunities, opportunities, type Category } from "./data";
import { OpportunityCard } from "./opportunity-card";
import homepagePhoto from "@/assets/homepage-children-clean.jpg";

const categoryIcons = {
  Education: GraduationCap,
  Healthcare: Stethoscope,
  Employment: BriefcaseBusiness,
  Mentorship: Users,
  "Basic necessities": House,
  "Financial support": Wallet,
};

export function Discovery() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [search, setSearch] = useState("");
  const results = filterOpportunities(opportunities, category, search);
  const reset = () => {
    setCategory("All");
    setSearch("");
  };
  return (
    <main>
      <section className="community-cover">
        <img
           src={homepagePhoto}
           alt="Children smiling together outdoors"
           width={992}
           height={672}
          fetchPriority="high"
        />
        <div className="cover-shade" />
        <div className="page-width cover-content">
          <span className="eyebrow">
            <span /> EVERY PERSON. EVERY POSSIBILITY.
          </span>
          <h1>HopeBridge</h1>
          <p>
            A little support.
            <br />A new beginning.
          </p>
          <div className="cover-bottom">
            <span>Put children’s futures first. Support vulnerable people across Ethiopia.</span>
            <Button
              variant="hero"
              onClick={() =>
                document.getElementById("opportunities")?.scrollIntoView({
                  behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "instant"
                    : "smooth",
                })
              }
            >
              Explore opportunities <ArrowDown />
            </Button>
          </div>
        </div>
        <span className="cover-image-note">Photo: Bartosz Hadyniak / Getty Images</span>
      </section>
      <section className="trust-band" aria-label="Our principles">
        <div className="page-width trust-inner">
          <div>
            <ShieldCheck />
            <span>
              Carefully verified needs<small>Administrator review before publication</small>
            </span>
          </div>
          <div>
            <HeartHandshake />
            <span>
              Support with dignity<small>People first. Privacy always.</small>
            </span>
          </div>
          <div>
            <Sprout />
            <span>
              A path toward independence<small>Meaningful support, lasting possibilities</small>
            </span>
          </div>
        </div>
      </section>
      <section className="page-width discovery-section" id="opportunities">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">FIND YOUR CONNECTION</span>
            <h2>Small acts. Meaningful change.</h2>
            <p>Children come first. Vulnerable adults remain part of our community of support.</p>
          </div>
          <span className="fictional-note">
            <span /> Fictional opportunities
          </span>
        </div>
        <div className="discovery-toolbar">
          <div className="category-filters" aria-label="Support category">
            <Button
              variant={category === "All" ? "default" : "ghost"}
              onClick={() => setCategory("All")}
              aria-pressed={category === "All"}
            >
              All opportunities
            </Button>
            {categories.map((item) => {
              const Icon = categoryIcons[item];
              return (
                <Button
                  key={item}
                  variant={category === item ? "default" : "ghost"}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  <Icon />
                  {item}
                </Button>
              );
            })}
          </div>
          <div className="search-row">
            <label className="search-field">
              <Search size={18} />
              <input
                aria-label="Search opportunities"
                placeholder="Search by need, keyword, or location"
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
            <span className="all-locations">
              <SlidersHorizontal size={15} />
              All locations
            </span>
          </div>
        </div>
        {results.length ? (
          <div className="opportunity-grid">
            {results.map((opportunity) => (
              <OpportunityCard key={opportunity.id} opportunity={opportunity} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Search size={30} />
            <h3>No opportunities found</h3>
            <p>Try another need, category, or location.</p>
            <Button variant="outline" onClick={reset}>
              Clear filters <ArrowRight />
            </Button>
          </div>
        )}
        <div className="discovery-end">
          <ShieldCheck size={16} />
          <p>
            Every story deserves dignity. These fictional cases contain no private beneficiary
            information.
          </p>
        </div>
      </section>
    </main>
  );
}
