import React from "react";
import MarketingHeader from "../components/MarketingHeader";
import SiteFooter from "../components/SiteFooter";

const plans = [
  {
    name: "Free",
    tagline: "Kickstart your search",
    popular: false,
    bullets: [
      "Track up to 3 career-page URLs",
      "Daily checks for new roles",
      "Basic resume match score",
      "Community tips newsletter",
    ],
    cta: { label: "Start Free", action: "app" },
  },
  {
    name: "Starter",
    tagline: "Apply smarter, weekly cadence",
    popular: false,
    bullets: [
      "Track up to 10 URLs",
      "Daily role alerts",
      "Resume score with keyword hints",
      "One-click answer drafts",
    ],
    cta: { label: "Select Starter", action: "app" },
  },
  {
    name: "Pro",
    tagline: "Most popular • move first",
    popular: true,
    bullets: [
      "Track up to 25 URLs",
      "Near-instant alerts when roles appear",
      "Advanced resume score + specific fixes",
      "Tailored Q&A + form autofill",
      "Priority email support",
    ],
    cta: { label: "Select Pro", action: "app" },
  },
  {
    name: "Teams",
    tagline: "For cohorts & career centers",
    popular: false,
    bullets: [
      "Shared target lists & analytics",
      "Role distribution and tracking",
      "Admin controls & SSO (on request)",
      "Onboarding session & support",
    ],
    cta: { label: "Contact Sales", action: "contact" },
  },
];

export default function Pricing({ onBackHome, onOpenApp }) {
  const go = (p) => {
    if (p.cta.action === "app") onOpenApp?.();
    if (p.cta.action === "contact") onBackHome?.(); // or open a contact page if you have one
  };

  return (
    <div className="pricing-page">
      <MarketingHeader currentOverride="pricing" onOpenApp={onOpenApp} onOpenPricing={() => {}} />

      <main className="container">
        <section className="section">
          <h1 className="section-title" style={{ textAlign: "center" }}>Choose Your Best Plan</h1>
          <p className="help center">Find the right set of features for how you search—no prices shown here.</p>

          <div className="pricing-grid">
            {plans.map((p) => (
              <article key={p.name} className={`card plan-card animate-in ${p.popular ? "plan-popular" : ""}`}>
                {p.popular && <div className="plan-ribbon">Most popular</div>}
                <div className="plan-head">
                  <div className="plan-name">{p.name}</div>
                  <div className="plan-tag">{p.tagline}</div>
                </div>

                <ul className="plan-list">
                  {p.bullets.map((b, i) => <li key={i}>• {b}</li>)}
                </ul>

                <button className="btn plan-cta" onClick={() => go(p)}>{p.cta.label}</button>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-banner" id="signup">
          <div className="cta-inner">
            <div>
              <h2>Not sure which plan?</h2>
              <p className="help">Start free, upgrade anytime. Your targets and settings carry over.</p>
            </div>
            <div className="cta-actions">
              <button className="btn" onClick={onOpenApp}>Start Free</button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
