import React, { useState, useEffect } from 'react';
import './GuillaumeHero.css';

export function GuillaumeHero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 30;
      const y = (e.clientY / innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };

    const handleScroll = () => {
      // Scroll progression from 0 to 1 over the first 400px of scrolling
      const progress = Math.min(1, Math.max(0, window.scrollY / 380));
      setScrollProgress(progress);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Exact animation directions matching Video 00:00 - 00:05
  // Name moves out to top-left & bottom-left as you scroll down
  const line1Transform = `translate(${-scrollProgress * 90}px, ${-scrollProgress * 40}px)`;
  const line1Opacity = Math.max(0, 1 - scrollProgress * 1.4);

  const line2Transform = `translate(${-scrollProgress * 70}px, ${scrollProgress * 50}px)`;
  const line2Opacity = Math.max(0, 1 - scrollProgress * 1.4);

  // Monogram rotates continuously with scroll + mouse
  const monogramRotY = scrollProgress * 180 + mousePos.x * 1.2;
  const monogramRotX = -mousePos.y * 1.2;

  // New roles slide into opposite diagonal corners (Video 00:03 - 00:05)
  // Top-Right role: "software developer" / "creative developer"
  const roleTopRightOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.25) * 1.6));
  const roleTopRightTransform = `translate(${(1 - scrollProgress) * 70}px, ${(1 - scrollProgress) * -40}px)`;

  // Bottom-Left role: "machine learning" / "art director"
  const roleBottomLeftOpacity = Math.min(1, Math.max(0, (scrollProgress - 0.25) * 1.6));
  const roleBottomLeftTransform = `translate(${(1 - scrollProgress) * -70}px, ${(1 - scrollProgress) * 40}px)`;

  return (
    <section className="hero-guillaume-exact" id="hero">
      <div className="hero-frame-exact">
        
        {/* Radiant Fluid Color Mesh Gradient Backdrop */}
        <div className="hero-mesh-bg" aria-hidden="true">
          <div className="mesh-glow mesh-glow-1"></div>
          <div className="mesh-glow mesh-glow-2"></div>
          <div className="mesh-glow mesh-glow-3"></div>
        </div>

        {/* Central Typographic Stage */}
        <div
          className="hero-stage-content"
          style={{
            transform: `perspective(1000px) rotateY(${mousePos.x * 0.35}deg) rotateX(${-mousePos.y * 0.35}deg)`,
          }}
        >
          {/* Top-Right Corner Role: Slides in from Right as Name splits (Video 00:04) */}
          <div
            className="split-corner-role role-top-right"
            style={{
              opacity: roleTopRightOpacity,
              transform: roleTopRightTransform,
            }}
          >
            <span className="role-main-text">software developer</span>
            <span className="role-sub-text">creative engineer</span>
          </div>

          {/* Central Name & 3D Monogram (Video 00:00 - 00:02) */}
          <div className="hero-name-container">
            <h1
              className="hero-name-line name-line-1"
              style={{
                transform: line1Transform,
                opacity: line1Opacity,
              }}
            >
              dhanush
            </h1>

            <h1
              className="hero-name-line name-line-2"
              style={{
                transform: line2Transform,
                opacity: line2Opacity,
              }}
            >
              g.
            </h1>

            {/* Central 3D Floating Monogram */}
            <div
              className="hero-3d-monogram"
              style={{
                transform: `translate(-50%, -50%) rotateY(${monogramRotY}deg) rotateX(${monogramRotX}deg) translateZ(40px)`,
              }}
              aria-hidden="true"
            >
              <div className="monogram-face front">dg</div>
              <div className="monogram-face back">dg</div>
            </div>
          </div>

          {/* Bottom-Left Corner Role: Slides in from Left as Name splits (Video 00:04) */}
          <div
            className="split-corner-role role-bottom-left"
            style={{
              opacity: roleBottomLeftOpacity,
              transform: roleBottomLeftTransform,
            }}
          >
            <span className="role-main-text">machine learning</span>
            <span className="role-sub-text">algorithms &amp; dsa</span>
          </div>
        </div>

        {/* Bottom Coordinates & Scroll Prompt */}
        <div className="hero-bottom-meta">
          <span className="mono-subtle">COIMBATORE, INDIA · 2024–2028</span>
          <a href="#manifesto" className="hero-down-arrow" aria-label="Scroll to Manifesto">
            ↓
          </a>
        </div>

      </div>
    </section>
  );
}

export default GuillaumeHero;
