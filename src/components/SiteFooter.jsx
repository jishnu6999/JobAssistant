import React from "react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#how">How it Works</a></li>
            <li><a href="#signup">Sign Up</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>About</h4>
          <p>
            JobAssistant.ai helps candidates apply earlier and smarter with real-time alerts,
            resume scoring, and tailored content—so you show up first and look ready.
          </p>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <div className="socials">
            {["in","x","ig","yt","tiktok"].map((k) => (
              <a key={k} href="#" aria-label={k} className="social-btn">◆</a>
            ))}
          </div>
        </div>
      </div>
      <div className="footnote">
        © {new Date().getFullYear()} JobAssistant.ai — All rights reserved.
      </div>
    </footer>
  );
}
