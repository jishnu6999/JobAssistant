import React, { useState } from "react";

export default function GeneratedAnswer({ answer, onCopy }) {
  const [text, setText] = useState(answer?.text || "");

  return (
    <div className="answer">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0 }}>{answer?.title || "Generated Answer"}</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn ghost" onClick={() => setText(answer.text)}>
            Reset
          </button>
          <button className="btn" onClick={onCopy}>
            Copy
          </button>
        </div>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} />
      <p className="help">Approve, edit, or reject AI-generated content here.</p>
    </div>
  );
}
