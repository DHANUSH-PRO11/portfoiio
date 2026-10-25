import React, { useState } from 'react';
import './NextFooter.css';
import { contactInfo, socialLinks } from '../../data/socialLinks';

export function NextFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const linkedin = socialLinks.find((s) => s.name === 'LinkedIn')?.url || 'https://linkedin.com';
  const github = socialLinks.find((s) => s.name === 'GitHub')?.url || 'https://github.com';
  const leetcode = socialLinks.find((s) => s.name === 'LeetCode')?.url || 'https://leetcode.com';

  return (
    <section className="next-footer-section-exact" id="contact">
      
      {/* 01: What's Next Intro (Video 00:53) */}
      <div className="next-intro-exact">
        <h2 className="next-headline-exact">What's next?</h2>
        <a
          href={leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="next-detour-link"
        >
          <span>A detour through the Playground</span>
          <span className="detour-arrow">↗</span>
        </a>
      </div>

      {/* 02: Kinetic Giant Angled Typography Flow (Video 00:54 - 00:58) */}
      <div className="next-kinetic-flow" aria-hidden="true">
        <div className="kinetic-track">
          <span className="kinetic-phrase">
            <span className="kinetic-word word-white">If our visions align,</span>
            <span className="kinetic-word word-grad-1">let's</span>
            <span className="kinetic-word word-grad-2">shape</span>
            <span className="kinetic-word word-grad-3">what's</span>
            <span className="kinetic-word word-grad-4">next</span>
            <span className="kinetic-word word-grad-5">together.</span>
          </span>
          <span className="kinetic-phrase" aria-hidden="true">
            <span className="kinetic-word word-white">If our visions align,</span>
            <span className="kinetic-word word-grad-1">let's</span>
            <span className="kinetic-word word-grad-2">shape</span>
            <span className="kinetic-word word-grad-3">what's</span>
            <span className="kinetic-word word-grad-4">next</span>
            <span className="kinetic-word word-grad-5">together.</span>
          </span>
        </div>
      </div>

      {/* 03: The Iconic Arched Mesh Gradient Footer Card (Video 00:59 - 01:08) */}
      <div className="footer-arched-wrapper">
        <div className="footer-mesh-card">
          
          {/* Radiant Fluid Color Mesh Gradient Backdrop */}
          <div className="footer-card-mesh-bg" aria-hidden="true">
            <div className="footer-mesh-glow footer-glow-1"></div>
            <div className="footer-mesh-glow footer-glow-2"></div>
            <div className="footer-mesh-glow footer-glow-3"></div>
            <div className="footer-mesh-noise"></div>
          </div>

          {/* Inner Card Content */}
          <div className="footer-card-inner">
            
            {/* Left Side: Proposition & Apprenticeship Meta (Video 01:00) */}
            <div className="footer-prop-block">
              <p className="footer-prop-title">
                Open to joining<br />
                a high-impact engineering team
              </p>
              <span className="footer-role-period">
                Apprenticeship &amp; Full-Time Roles · 2026
              </span>
              <div className="footer-legal-row">
                <span className="legal-notice">Legal notice</span>
                <span className="legal-dot">•</span>
                <span className="copyright">© 2026 Dhanush G</span>
              </div>
            </div>

            {/* Right Side: Navigation Columns (Video 01:00) */}
            <div className="footer-nav-columns">
              
              {/* Explore Column */}
              <div className="footer-col">
                <span className="footer-col-title">Explore</span>
                <nav className="footer-links-list" aria-label="Explore navigation">
                  <a href="#parcours" className="footer-nav-link">Journey</a>
                  <a href="#toolkit" className="footer-nav-link">Toolkit</a>
                  <a href="#projects" className="footer-nav-link">Projects</a>
                  <a href="#hero" className="footer-nav-link">Playground</a>
                  <a href="#contact" className="footer-nav-link">Contact</a>
                </nav>
              </div>

              {/* Contact Column */}
              <div className="footer-col">
                <span className="footer-col-title">Contact</span>
                <nav className="footer-links-list" aria-label="Contact links">
                  <a href={linkedin} target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                    LinkedIn ↗
                  </a>
                  <a href={github} target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                    GitHub ↗
                  </a>
                  <a href={leetcode} target="_blank" rel="noopener noreferrer" className="footer-nav-link">
                    LeetCode ↗
                  </a>
                  <button onClick={handleCopyEmail} className="footer-nav-link footer-email-btn">
                    <span>Email ↗</span>
                    {copied && <span className="copied-tag">✓</span>}
                  </button>
                </nav>
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

export default NextFooter;
