import React, { useState, useEffect, useRef } from 'react';
import './Manifesto.css';

export function Manifesto() {
  const sectionRef = useRef(null);
  const [scrollX, setScrollX] = useState(0);

  const sentence = "I engineer intelligent systems at the intersection of algorithms and code.";
  
  // Stagger offsets matching Guillaume Zhu's playful wavy baseline (Video 00:06 - 00:12)
  const staggers = [
    0, 0,
    -8, 10, -6, 8, -4, 12, -8, 6, 0,
    -6, 8, -10, 6, -8, 12, -4, 10, -6, 8, 0,
    -10, 6, -8, 12, -4, 10, 0,
    -4, 8, 0,
    -6, 10, -8, 0,
    -10, 6, -8, 12, -6, 8, -4, 10, -8, 6, -10, 8, 0,
    -8, 6, 0,
    -10, 6, -8, 12, -4, 10, -8, 6, -10, 8, 0,
    -6, 8, -4, 0,
    -10, 8, -6, 12, 0
  ];

  let charIndex = 0;

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how far the section has scrolled through the viewport
      // Starts as section enters bottom (rect.top <= windowHeight)
      // Finishes when section leaves top (rect.bottom <= 0)
      const totalDistance = windowHeight + rect.height;
      const currentScroll = windowHeight - rect.top;
      const progress = Math.min(1, Math.max(0, currentScroll / totalDistance));

      // Translate text horizontally from right to left across viewport (Video 00:06 - 00:12)
      // Starts with positive offset (right), moves left to negative offset
      const maxTranslatePercent = 42; 
      const translateX = (1 - progress * 2) * maxTranslatePercent;
      setScrollX(translateX);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="manifesto-guillaume-exact" id="manifesto" ref={sectionRef}>
      <div className="manifesto-viewport-strip">
        <h2
          className="manifesto-kinetic-text"
          style={{
            transform: `translateX(${scrollX}%)`,
          }}
        >
          {sentence.split(' ').map((word, wordIdx) => (
            <span key={wordIdx} className="manifesto-word-wrap">
              {word.split('').map((char, cIdx) => {
                const offset = staggers[charIndex % staggers.length] || 0;
                charIndex++;
                return (
                  <span
                    key={cIdx}
                    className="staggered-char"
                    style={{ '--char-offset': `${offset}px` }}
                  >
                    {char}
                  </span>
                );
              })}
              <span className="word-space">&nbsp;</span>
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}

export default Manifesto;
