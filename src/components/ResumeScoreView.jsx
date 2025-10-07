import React, { useEffect, useRef } from "react";

export default function ResumeScoreView({ data }) {
  const score = data?.score ?? 0;
  const deg = Math.min(360, Math.max(0, Math.round((score / 100) * 360)));
  const ringRef = useRef(null);

  useEffect(() => {
    // re-trigger glow when score prop updates from parent
    const el = ringRef.current;
    if (!el) return;
    el.classList.remove("glow");
    void el.offsetWidth;
    el.classList.add("glow");
  }, [deg]);

  return (
    <div className="card">
      <h2>Resume Score</h2>
      <p className="help">Match score + improvement tips (mock data).</p>
      <div className="separator" />
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <div ref={ringRef} className="score-ring" style={{ "--deg": `${deg}deg` }}>
          <span>{score}</span>
        </div>
        <ul>
          {(data?.tips ?? []).map((t, idx) => (
            <li key={`tip-${idx}`}>• {t}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
