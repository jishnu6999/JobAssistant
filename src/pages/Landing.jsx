import React from "react";
import MarketingHeader from "../components/MarketingHeader";
import LogoJobAssistant from "../components/LogoJobAssistant";
import SiteFooter from "../components/SiteFooter";

export default function Landing({ onOpenApp, onOpenContact }) {
  return (
    <div>
      <MarketingHeader onOpenApp={onOpenApp} onOpenContact={onOpenContact} />

      <main className="container">
        {/* HERO */}
        <section id="home" className="hero-pro card">
          <div className="hero-pro-left">
            <div className="wordmark">
              <LogoJobAssistant size={22} />
              <span className="wordmark-text">JobAssistant.ai</span>
            </div>
            <h1 className="hero-title">Beat the Crowd. Land Interviews Faster.</h1>
            <p className="hero-sub">
              Real-time role alerts and AI tools that tune your resume to the job—so
              you apply first and stand out.
            </p>
            <div className="hero-actions">
              <button className="btn" onClick={onOpenApp}>Try JobAssistant.ai</button>
              <a className="btn secondary" href="#how">See how it works</a>
            </div>
          </div>

          <div className="hero-pro-right">
            <div className="hero-illustration pro" aria-hidden="true">
              <svg viewBox="0 0 260 180">
                <defs>
                  <linearGradient id="glow" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#60a5fa" />
                  </linearGradient>
                </defs>
                <rect x="0" y="0" width="260" height="180" rx="16" fill="url(#glow)" opacity="0.18" />
                <g transform="translate(30,24)">
                  <rect width="140" height="100" rx="10" fill="#fff" />
                  <rect x="12" y="14" width="80" height="10" rx="5" fill="#e5e7eb" />
                  <rect x="12" y="34" width="116" height="10" rx="5" fill="#e5e7eb" />
                  <rect x="12" y="54" width="72" height="10" rx="5" fill="#e5e7eb" />
                  <circle cx="120" cy="100" r="28" fill="#111827" />
                  <text x="120" y="106" textAnchor="middle" fontSize="16" fill="#fff" fontWeight="700">92</text>
                </g>
                <g transform="translate(190,40)">
                  <circle cx="0" cy="0" r="22" fill="#111827" />
                  <path d="M-6 0 h12" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M0 -6 v12" stroke="#fff" strokeWidth="3" strokeLinecap="round"/>
                </g>
              </svg>
            </div>
          </div>
        </section>

        {/* PROBLEM CARDS */}
        <section className="section" id="problem">
          <h2 className="section-title">Why most searches stall</h2>
          <p className="help center">
            Roles fill fast. If you’re late or look generic, you’re invisible.
          </p>
          <div className="problem-grid">
            {[
              { t: "Late to Apply", d: "Openings disappear in hours. Be among the first—every time." },
              { t: "Generic Resume", d: "One-size-fits-all doesn’t win. Tailor to each job in minutes." },
              { t: "Too Much Noise", d: "Chasing feeds & boards is exhausting. Let alerts come to you." },
              { t: "Scattered Workflow", d: "Links, notes, answers… everywhere. Keep it all in one place." },
            ].map((c, i) => (
              <article className="card problem-card animate-in" key={i}>
                <div className="underline-title">{c.t}</div>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section" id="how">
          <h2 className="section-title">How JobAssistant.ai helps</h2>
          <p className="help center">From “hmm, maybe” to “interview booked” in a few focused steps.</p>

          <div className="steps-grid">
            {[
              { t: "Pick Targets", d: "Choose companies and roles you actually want.", n: 1 },
              { t: "Paste a Job Link", d: "Drop a careers URL—our agent watches it for updates.", n: 2 },
              { t: "Get Instant Alerts", d: "We ping you when a relevant role appears.", n: 3 },
              { t: "Upload Your Resume", d: "Get a match score with specific improvement tips.", n: 4 },
              { t: "Tailor in Seconds", d: "Generate editable answers & smart autofill for apps.", n: 5 },
              { t: "Apply First", d: "Beat the crowd with a tight, on-target application.", n: 6 },
            ].map((s) => (
              <article className="card step-card animate-in" key={s.n}>
                <div className="badge-number">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="section" id="features">
          <h2 className="section-title">Everything you need to move fast</h2>
          <div className="feature-grid">
            {[
              { t: "Instant Alerts", d: "Real-time pings for fresh roles from your target list." },
              { t: "Resume Match Score", d: "See how well you align—plus clear steps to improve." },
              { t: "Tailored Answers", d: "Polished, editable responses for common app questions." },
              { t: "Form Autofill", d: "Stop retyping. Reuse your profile safely and quickly." },
            ].map((f, i) => (
              <article className="card feature-card animate-in" key={i}>
                <div className="pill">{f.t}</div>
                <p>{f.d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="cta-banner" id="signup">
          <div className="cta-inner">
            <div>
              <h2>Be among the first applicants</h2>
              <p className="help">Start monitoring your dream companies today.</p>
            </div>
            <div className="cta-actions">
              <button className="btn" onClick={onOpenApp}>Start Free</button>
              <a className="btn secondary" href="#pricing">View Pricing</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
