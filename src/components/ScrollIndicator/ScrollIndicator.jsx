import React from 'react';
import './ScrollIndicator.css';

export function ScrollIndicator({ activeSection = 'hero', theme = 'cream' }) {
  const sections = [
    { id: 'hero', label: 'Hero' },
    { id: 'manifesto', label: 'Manifesto' },
    { id: 'parcours', label: 'Journey' },
    { id: 'toolkit', label: 'Toolkit' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ];

  const activeIndex = sections.findIndex(s => s.id === activeSection);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`scroll-indicator theme-${theme}`} aria-label="Section navigation">
      {sections.map((sec, idx) => {
        const isActive = sec.id === activeSection;
        const isNeighbor = Math.abs(idx - activeIndex) === 1;

        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={(e) => handleClick(e, sec.id)}
            className={`scroll-indicator__item ${isActive ? 'is-active' : ''} ${isNeighbor ? 'is-neighbor' : ''}`}
            aria-label={sec.label}
          >
            <span className="scroll-indicator__bar" aria-hidden="true"></span>
            <span className="scroll-indicator__label">{sec.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export default ScrollIndicator;
