import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  GraduationCap,
  Stethoscope,
  ShoppingBasket,
  House,
  Users,
  Sprout,
  ShieldCheck,
  HeartHandshake,
  LockKeyhole,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { OpportunityBrowser } from "./opportunity-browser";
import learningSpace from "@/assets/learning-space.jpg";
import {
  processSteps,
  sampleImpact,
  supportAreas,
  type SupportArea,
} from "./data";

const areaIcons = [GraduationCap, Stethoscope, ShoppingBasket, House, Users, Sprout];

export function Homepage() {
  const [area, setArea] = useState<SupportArea | "All">("All");
  const showOpportunities = () =>
    document
      .getElementById("opportunities")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  return (
    <main className="home-page">
      <section className="community-cover home-cover">
        <img
          src={learningSpace}
          alt="A welcoming classroom with books, pencils, and a school bag; no children are pictured"
          width={1536}
          height={1024}
          fetchPriority="high"
        />
        <div className="cover-shade" />
        <div className="page-width cover-content">
          <span className="eyebrow">
            <span /> CHILDREN FIRST. POSSIBILITIES AHEAD.
          </span>
          <h1>HopeBridge</h1>
          <p>
            Every child deserves
            <br />a chance to thrive.
          </p>
          <div className="cover-bottom">
            <span>
              Helping vulnerable children in Ethiopia access school supplies and tuition,
              health checkups, nutritious food, safe housing, and caring mentors—coordinated
              through their authorized guardians or child-protection organizations.
            </span>
            <div className="home-actions">
              <Button variant="hero" asChild>
                <Link to="/sponsor/register">
                  Become a sponsor <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="cover" asChild>
                <Link to="/organizations">
                  Support as an organization <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <span className="cover-image-note">Illustrative learning space</span>
      </section>

      <section className="trust-band" aria-label="Our commitments">
        <div className="page-width trust-inner">
          <div>
            <ShieldCheck />
            <span>
              Review process in development<small>Planned administrator review before publication</small>
            </span>
          </div>
          <div>
            <LockKeyhole />
            <span>
              Child privacy first<small>Sample stories show no names or photos</small>
            </span>
          </div>
          <div>
            <HeartHandshake />
            <span>
              Responsible support<small>Designed around authorized representatives</small>
            </span>
          </div>
        </div>
      </section>

      <section className="home-section page-width" aria-labelledby="support-heading">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">MANY WAYS TO MAKE A DIFFERENCE</span>
            <h2 id="support-heading">Care today. Possibility tomorrow.</h2>
            <p>Support the everyday foundations of a child’s future.</p>
          </div>
          <span className="home-location">
            <MapPin size={15} /> Starting in Ethiopia
          </span>
        </div>
        <div className="support-grid">
          {supportAreas.map((item, index) => {
            const Icon = areaIcons[index] ?? Sprout;
            return (
              <article className="support-card" key={item.name}>
                <Icon />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <Button
                  variant="link"
                  onClick={() => {
                    setArea(item.name);
                    showOpportunities();
                  }}
                  aria-label={`Explore ${item.name.toLowerCase()} opportunities`}
                >
                  Explore <ArrowRight />
                </Button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="process-band" aria-labelledby="process-heading">
        <div className="page-width home-section">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">HOW HOPEBRIDGE WORKS</span>
              <h2 id="process-heading">A thoughtful path from need to support.</h2>
              <p>Every step puts the child’s safety and dignity first.</p>
            </div>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => (
              <div className="process-step" key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="impact-band" aria-labelledby="impact-heading">
        <div className="page-width">
          <div className="impact-heading">
            <div>
              <span className="section-eyebrow">THE POSSIBILITIES WE WORK TOWARD</span>
              <h2 id="impact-heading">Small acts can add up.</h2>
            </div>
            <span className="fictional-note">
              <span /> Fictional sample statistics · Not actual results
            </span>
          </div>
          <div className="impact-grid">
            {sampleImpact.map((item) => (
              <div key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OpportunityBrowser area={area} onAreaChange={setArea} />

      <section className="safeguarding-band" aria-labelledby="safety-heading">
        <div className="page-width safeguarding-inner">
          <div>
            <span className="section-eyebrow">OUR SAFEGUARDING COMMITMENTS</span>
            <h2 id="safety-heading">
              Their future matters.
              <br />
              Their privacy does, too.
            </h2>
            <p>
              Children are represented by authorized guardians or child-protection organizations.
              Support is built around dignity—not exposure.
            </p>
          </div>
          <ul>
            <li>
              <ShieldCheck />
              Planned: applications reviewed by authorized administrators
            </li>
            <li>
              <LockKeyhole />
              No full names, exact addresses, identifiable child photos, or medical records
            </li>
            <li>
              <Users />
              No public child accounts or direct sponsor-to-child communication
            </li>
            <li>
              <Sprout />
              Planned: progress recorded with evidence, dates, and milestones
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
