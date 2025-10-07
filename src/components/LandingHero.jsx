import React from "react";
import LogoJobAssistant from "./LogoJobAssistant";

export default function LandingHero({ onOpenApp }) {
  return (
    <section id="home" className="hero-grid">
      <div className="hero-left card">
        <div className="wordmark">
          <LogoJobAssistant size={24} />
          <span className="wordmark-text">JobAssistant.ai</span>
        </div>
        <h2 className="hero-title">Be First in Line for Your Dream Job</h2>
        <p className="hero-sub">Get notified instantly when positions open at your dream companies…</p>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button className="btn" onClick={onOpenApp}>Try JobAssistant.ai</button>
          <a className="btn secondary" href="#pricing">View Pricing</a>
        </div>
      </div>

      <div className="hero-right card">
        <h3 className="hero-right-title">Stay positive and keep searching</h3>
        <div className="hero-illustration" aria-hidden="true">{/* image/svg */}</div>
      </div>
    </section>
  );
}
