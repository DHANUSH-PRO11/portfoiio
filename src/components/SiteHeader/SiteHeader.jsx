import React, { useState, useEffect } from 'react';
import './SiteHeader.css';
import { contactInfo } from '../../data/socialLinks';

export function SiteHeader({ activeSection = 'hero', theme = 'cream' }) {
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState('EN');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'journey', href: '#parcours' },
    { label: 'toolkit', href: '#toolkit' },
    { label: 'projects', href: '#projects' },
    { label: 'playground', href: '#contact' },
    { label: 'contact', href: '#contact' },
  ];

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} theme-${theme}`}>
      {/* Left Monogram Logo in Cursive/Fluid Script */}
      <a href="#hero" className="site-header__logo" aria-label="Dhanush G Home">
        <svg className="logo-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <text
            x="50%"
            y="56%"
            dominantBaseline="middle"
            textAnchor="middle"
            className="logo-svg-text"
          >
            dg
          </text>
        </svg>
      </a>

      {/* Center Frosted Capsule Navigation */}
      <nav className="site-header__nav" aria-label="Main Navigation">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={`site-header__link ${activeSection === item.href.slice(1) ? 'is-active' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Right Controls: Language Switcher EN/FR & Availability Status */}
      <div className="site-header__actions">
        <button
          className="lang-switcher"
          onClick={() => setLang(prev => (prev === 'EN' ? 'FR' : 'EN'))}
          aria-label="Toggle language"
        >
          <span className={lang === 'EN' ? 'active-lang' : ''}>EN</span>
          <span className="lang-sep">/</span>
          <span className={lang === 'FR' ? 'active-lang' : ''}>FR</span>
        </button>

        <a href={`mailto:${contactInfo.email}`} className="status-badge" title="Click to send an email">
          <span className="status-dot" aria-hidden="true"></span>
          <span className="status-text">Available 2026</span>
        </a>
      </div>
    </header>
  );
}

export default SiteHeader;
