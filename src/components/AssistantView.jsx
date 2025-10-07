import React, { useState } from "react";
import ResumeUpload from "./ResumeUpload";
import { analyzeResumeFile } from "../services/api";

export default function AssistantView({ onAnalyzeResume, onSearchBackgroundBump }) {
  const [url, setUrl] = useState("");
  const [status, setStatus] = useState("Idle"); // Idle | Running | Done
  const [resumeFile, setResumeFile] = useState(null);

  const run = async () => {
    if (!resumeFile) {
      alert("Please upload a resume first.");
      return;
    }
    setStatus("Running");
    onSearchBackgroundBump && onSearchBackgroundBump();
    try {
      const result = await analyzeResumeFile(resumeFile, url);
      onAnalyzeResume(result);
      setStatus("Done");
      const ring = document.querySelector(".score-ring");
      if (ring) { ring.classList.remove("glow"); void ring.offsetWidth; ring.classList.add("glow"); }
    } catch (e) {
      console.error(e);
      setStatus("Idle");
      alert("Failed to analyze resume (mock). Check console for details.");
    }
  };

  return (
    <div className="card">
      <div className="assistant-header">
        <h2>Main Assistant</h2>
        <div className="assistant-cta">
          <span className="badge">{status}</span>
          <button className="btn" onClick={run}>Analyze Resume</button>
        </div>
      </div>

      <div className="row" style={{ marginTop: 10 }}>
        <div className="col">
          <label className="label">Job URL (optional)</label>
          <input
            className="input"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://company.com/careers/..."
          />
        </div>
        <div className="col">
          <label className="label">Your Resume</label>
          <ResumeUpload onSelect={setResumeFile} />
        </div>
      </div>

      <p className="help" style={{ marginTop: 8 }}>
        Upload a resume, paste a job URL (optional), then press <b>Analyze Resume</b> to see a mock score and tips.
      </p>
    </div>
  );
}
