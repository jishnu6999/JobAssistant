import React, { useEffect, useState } from "react";
import LogoJobAssistant from "./LogoJobAssistant";

const SECTIONS = ["home","faq","pricing","contact","jobcenter","signup"];

export default function MarketingHeader({
  onOpenApp,
  onOpenContact,
  onOpenPricing,      // optional
  onOpenJobCenter,    // optional
  onGoHome,           // optional (used on stand-alone pages)
  currentOverride,    // highlights the correct pill on stand-alone pages
}) {
  const [current, setCurrent] = useState(currentOverride || "home");

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => { if (currentOverride) setCurrent(currentOverride); }, [currentOverride]);

  // Enable scroll spy only on the landing page
  useEffect(() => {
    if (currentOverride) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );
    SECTIONS.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [currentOverride]);

  const goHome = () => (onGoHome ? onGoHome() : scrollToId("home"));

  return (
    <header className="navbar">
      <div className="nav-left" role="button" tabIndex={0} onClick={goHome} onKeyDown={(e)=>e.key==="Enter"&&goHome()}>
        <LogoJobAssistant size={28} />
        <h1 className="nav-brand">JobAssistant.ai</h1>
      </div>

      <nav className="nav-links">
        <button className={`nav-link ${current==="home"?"current":""}`} onClick={goHome}>Home</button>
        <button className={`nav-link ${current==="faq"?"current":""}`} onClick={() => scrollToId("faq")}>FAQ</button>
        <button className={`nav-link ${current==="pricing"?"current":""}`} onClick={() => (onOpenPricing ? onOpenPricing() : scrollToId("pricing"))}>Pricing</button>
        <button className={`nav-link ${current==="contact"?"current":""}`} onClick={() => (onOpenContact ? onOpenContact() : scrollToId("contact"))}>Contact</button>
        <button className={`nav-link ${current==="jobcenter"?"current":""}`} onClick={() => (onOpenJobCenter ? onOpenJobCenter() : scrollToId("jobcenter"))}>Job Center</button>
      </nav>

      <div className="nav-ctas">
        <button className="btn nav-outline" onClick={() => scrollToId("signup")}>Sign Up</button>
        <button className="btn nav-solid" onClick={onOpenApp}>Try App</button>
      </div>
    </header>
  );
}
