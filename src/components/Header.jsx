import React from "react";
import LogoJobAssistant from "./LogoJobAssistant";

export default function Header({ onGoHome }) {
  const goHome = () => onGoHome && onGoHome();

  return (
    <header className="header">
      {/* Brand (clickable to go Home) */}
      <div
        className="brand"
        role="button"
        tabIndex={0}
        onClick={goHome}
        onKeyDown={(e) => e.key === "Enter" && goHome()}
      >
        <div className="brand-logo"><LogoJobAssistant size={36} /></div>
        <div>
          <h1 className="brand-title heading-xl">JobAssistant.ai</h1>
          <div className="brand-sub">Agentic UI prototype</div>
        </div>
      </div>

      {/* Actions aligned RIGHT, styled like the home nav pills */}
      <div className="header-actions">
        <button className="btn nav-outline" onClick={goHome}>← Home</button>
        <span className="badge pill">Alpha</span>
        <button className="btn nav-solid">Give Feedback</button>
      </div>
    </header>
  );
}
