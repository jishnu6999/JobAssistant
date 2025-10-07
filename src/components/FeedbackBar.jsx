import React from "react";

export default function FeedbackBar({ value, onChange }) {
  return (
    <div className="feedback">
      <span className="help">Feedback:</span>
      <button
        className={`up ${value === "up" ? "active up" : ""}`}
        onClick={() => onChange(value === "up" ? undefined : "up")}
        title="Thumbs up"
      >👍</button>
      <button
        className={`down ${value === "down" ? "active down" : ""}`}
        onClick={() => onChange(value === "down" ? undefined : "down")}
        title="Thumbs down"
      >👎</button>
    </div>
  );
}
