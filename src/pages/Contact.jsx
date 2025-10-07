import React, { useState } from "react";
import MarketingHeader from "../components/MarketingHeader";
import SiteFooter from "../components/SiteFooter";

export default function Contact({ onBackHome, onOpenApp }) {
  const [form, setForm] = useState({ name:"", email:"", phone:"", topic:"General", message:"" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); window.scrollTo(0,0); }, 600);
  };

  return (
    <div>
      {/* Pass onBackHome so Home/brand takes you back to the landing screen */}
      <MarketingHeader
        currentOverride="contact"
        onGoHome={onBackHome}
        onOpenApp={onOpenApp}
        onOpenContact={() => {}}
      />

      <main className="container">
        {!sent ? (
          <section className="card contact-card">
            <h1 className="section-title" style={{ textAlign: "center" }}>Contact Us</h1>
            <p className="help center">Fill out the form below and we'll get back to you as soon as possible.</p>

            <form className="contact-grid" onSubmit={submit}>
              <div>
                <label className="label">Name</label>
                <input className="input" placeholder="Your full name" value={form.name} onChange={update("name")} required />
              </div>
              <div>
                <label className="label">Email</label>
                <input className="input" type="email" placeholder="you@email.com" value={form.email} onChange={update("email")} required />
              </div>
              <div>
                <label className="label">Phone Number</label>
                <input className="input" type="tel" placeholder="Your phone number" value={form.phone} onChange={update("phone")} />
              </div>
              <div>
                <label className="label">Topic</label>
                <select className="input" value={form.topic} onChange={update("topic")}>
                  <option>General</option>
                  <option>Pricing</option>
                  <option>Partnership</option>
                  <option>Support</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div className="full">
                <label className="label">Message</label>
                <textarea className="input" rows={6} placeholder="Please provide details about your inquiry..." value={form.message} onChange={update("message")} required />
              </div>
              <div className="form-actions full">
                <button className="btn" disabled={sending}>{sending ? "Sending…" : "Send Message"}</button>
              </div>
            </form>
          </section>
        ) : (
          <section className="card contact-success">
            <h2>Thanks—your message is in!</h2>
            <p className="help center">We’ll reply within one business day.</p>
            <div className="form-actions">
              <button className="btn" onClick={onBackHome}>← Back to Home</button>
              <button className="btn secondary" onClick={onOpenApp}>Open the App</button>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
