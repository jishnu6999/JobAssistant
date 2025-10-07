import React from "react";

const tabs = [
  { id: "assistant", label: "Assistant" },
  { id: "profile", label: "Profile / Settings" },
  { id: "score", label: "Resume Score" },
  { id: "answers", label: "Generated Answers" },
];

export default function TabsBar({ active, onSelect }) {
  return (
    <div className="app-tabs">
      <nav className="app-tabs-inner">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`app-tab ${active === t.id ? "current" : ""}`}
            onClick={() => onSelect(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
