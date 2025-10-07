import React, { useState } from "react";
import MarketingHeader from "../components/MarketingHeader";
import SiteFooter from "../components/SiteFooter";
<MarketingHeader currentOverride="jobcenter" />


export default function JobCenter({ onBackHome, onOpenApp }) {
  const [tab, setTab] = useState("search"); // "search" | "dashboard"
  const [form, setForm] = useState({ url: "", title: "", freq: "daily" });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submit = (e) => {
    e.preventDefault();
    // stub; wire to backend later
    alert("Search saved!\n\n" + JSON.stringify(form, null, 2));
  };

  return (
    <div className="jobcenter-page">
      <MarketingHeader
        currentOverride="jobcenter"
        onGoHome={onBackHome}
        onOpenApp={onOpenApp}
        onOpenJobCenter={() => {}}
      />

      <main className="container">
        {/* Segmented tabs */}
        <div className="seg-wrap">
          <div className="seg">
            <button
              className={`seg-btn ${tab === "search" ? "is-active" : ""}`}
              onClick={() => setTab("search")}
            >
              Job Search
            </button>
            <button
              className={`seg-btn ${tab === "dashboard" ? "is-active" : ""}`}
              onClick={() => setTab("dashboard")}
            >
              Dashboard
            </button>
          </div>
        </div>

        {/* CONTENT */}
        {tab === "search" ? (
          <section className="tool-card card">
            <h2 className="tool-title">Find your dream job</h2>

            <form className="tool-form" onSubmit={submit}>
              <label className="label">
                Career Page URL: <span className="hint">ⓘ</span>
                <input
                  className="input"
                  placeholder="Enter careers page URL here"
                  value={form.url}
                  onChange={update("url")}
                  required
                />
              </label>

              <label className="label">
                Job title: <span className="hint">ⓘ</span>
                <input
                  className="input"
                  placeholder="Enter job title and press enter"
                  value={form.title}
                  onChange={update("title")}
                />
              </label>

              <div className="label">
                Search Frequency:
                <div className="freq-row">
                  <label className="radio">
                    <input
                      type="radio"
                      name="freq"
                      value="once"
                      checked={form.freq === "once"}
                      onChange={update("freq")}
                    />
                    <span>Once</span>
                  </label>
                  <label className="radio">
                    <input
                      type="radio"
                      name="freq"
                      value="hourly"
                      checked={form.freq === "hourly"}
                      onChange={update("freq")}
                    />
                    <span>Hourly</span>
                  </label>
                  <label className="radio">
                    <input
                      type="radio"
                      name="freq"
                      value="daily"
                      checked={form.freq === "daily"}
                      onChange={update("freq")}
                    />
                    <span>Daily</span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button className="btn tool-cta">Search</button>
              </div>
            </form>

            <div className="tool-block">
              <h3>Results:</h3>
              <p className="help">No results yet. Run a search to see matches here.</p>
            </div>

            <div className="tool-block">
              <h3>Search History:</h3>
              <p className="help">No stored results available.</p>
            </div>
          </section>
        ) : (
          <section className="tool-card card">
            <div className="tool-title center">Click Green, Apply Now!</div>

            <div className="dash-table">
              <div className="dash-head">
                <span>Company</span>
                <span>Date &amp; Time</span>
                <span>Keywords</span>
                <span>Frequency</span>
                <span>Runtime</span>
                <span>Actions</span>
              </div>
              {/* Empty state */}
              <div className="dash-empty help">No saved searches yet.</div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}





