import React from "react";

const tabs = [
  { id: "assistant", label: "Assistant" },
  { id: "profile", label: "Profile / Settings" },
  { id: "score", label: "Resume Score" },
  { id: "answers", label: "Generated Answers" },
];

export default function Sidebar({ active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="pill" style={{ marginBottom: 8 }}>Core Features</div>
      <nav className="nav">
        {tabs.map(t => (
          <button
            key={t.id}
            className={active === t.id ? "active" : ""}
            onClick={() => onSelect(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
