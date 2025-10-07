import React, { useState } from "react";

export default function ProfileForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    headline: "",
    skills: "",
    experience: "",
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="card">
      <h2>Profile & Settings</h2>
      <p className="help">Where the user’s data lives (name, skills, experience, etc.).</p>
      <div className="separator" />
      <div className="form-grid">
        <div>
          <label className="label">Full name</label>
          <input className="input" value={form.name} onChange={e => update("name", e.target.value)} placeholder="Jane Doe" />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="jane@company.com" />
        </div>
        <div className="full">
          <label className="label">Headline</label>
          <input className="input" value={form.headline} onChange={e => update("headline", e.target.value)} placeholder="Frontend Engineer | React | UX" />
        </div>
        <div className="full">
          <label className="label">Skills (comma separated)</label>
          <input className="input" value={form.skills} onChange={e => update("skills", e.target.value)} placeholder="React, Node, SQL, UX" />
        </div>
        <div className="full">
          <label className="label">Experience Summary</label>
          <textarea className="input" rows={4} value={form.experience} onChange={e => update("experience", e.target.value)} placeholder="2+ years building..."></textarea>
        </div>
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
        <button className="btn">Save</button>
        <button className="btn secondary">Reset</button>
      </div>
    </div>
  );
}
