import React, { useState, useEffect } from 'react';
import './ToolkitWheel.css';

export function ToolkitWheel() {
  const [activeTab, setActiveTab] = useState('creative'); // 'creative' | 'ml' | 'systems'
  const [flippedCards, setFlippedCards] = useState({});
  const [hoveredCard, setHoveredCard] = useState(null);

  // Deck 1: Creative Front-end (Exact match to Video 00:30 - 00:37)
  const creativeDeck = [
    {
      id: 'js',
      line1: 'Java',
      line2: 'script',
      badge: null,
      tag: 'Language',
      bgColor: '#ffea79',
      textColor: '#18181b',
      tagBg: '#000000',
      tagColor: '#ffffff',
      details: 'ES6+, Async/Await, DOM manipulation, High-perf interactive web apps',
      project: 'A* Route Master & Portfolios',
    },
    {
      id: 'threejs',
      line1: 'three',
      line2: '.js',
      badge: null,
      tag: '3D Library',
      bgColor: '#ffffff',
      textColor: '#18181b',
      tagBg: '#000000',
      tagColor: '#ffffff',
      details: 'WebGL shaders, scene graphs, particle fields, 3D interactive canvases',
      project: 'Memories of Ghibli & 3D Hero',
    },
    {
      id: 'glsl',
      line1: 'GL',
      line2: 'SL',
      badge: 'Currently learning',
      tag: 'Shader language',
      bgColor: '#141416',
      textColor: '#ffffff',
      tagBg: '#27272a',
      tagColor: '#a1a1aa',
      details: 'Vertex & Fragment shaders, procedural fluid noise, generative color meshes',
      project: 'Vibrant Mesh Shaders',
    },
    {
      id: 'gsap',
      line1: 'GS',
      line2: 'AP',
      badge: 'Currently learning',
      tag: 'Motion Library',
      bgColor: '#08281a',
      textColor: '#4ade80',
      tagBg: '#15803d',
      tagColor: '#dcfce7',
      details: 'ScrollTrigger timelines, kinetic typography, momentum pin transitions',
      project: 'Interactive Experience Motion',
    },
    {
      id: 'vue',
      line1: 'Vue',
      line2: '.js',
      badge: null,
      tag: 'Framework',
      bgColor: '#059669',
      textColor: '#ffffff',
      tagBg: '#064e3b',
      tagColor: '#a7f3d0',
      details: 'Composition API, reactive state management, component architectures',
      project: 'Dynamic Client Portals',
    },
    {
      id: 'react',
      line1: 'Re',
      line2: 'act',
      badge: 'Currently learning',
      tag: 'Framework',
      bgColor: '#0f172a',
      textColor: '#38bdf8',
      tagBg: '#1e293b',
      tagColor: '#7dd3fc',
      details: 'React 19, Custom Hooks, Virtual DOM, Micro-interactions & animations',
      project: 'AI Traffic Dashboard & Agronex',
    },
    {
      id: 'webflow',
      line1: 'Web',
      line2: 'flow',
      badge: null,
      tag: 'Website builder',
      bgColor: '#ffffff',
      textColor: '#2563eb',
      tagBg: '#dbeafe',
      tagColor: '#1d4ed8',
      details: 'Visual CMS, responsive layout engines, clean production semantic exports',
      project: 'Editorial Client Platforms',
    },
    {
      id: 'shopify',
      line1: 'Sho',
      line2: 'pify',
      badge: null,
      tag: 'E-commerce',
      bgColor: '#84cc16',
      textColor: '#14532d',
      tagBg: '#365314',
      tagColor: '#f7fee7',
      details: 'Liquid templates, store customization, headless commerce integration',
      project: 'High-Conversion Web Storefronts',
    },
  ];

  // Deck 2: Machine Learning & AI Systems (Dhanush G Specialization)
  const mlDeck = [
    {
      id: 'python',
      line1: 'Py',
      line2: 'thon',
      badge: null,
      tag: 'Core Language',
      bgColor: '#fde047',
      textColor: '#1c1917',
      tagBg: '#000000',
      tagColor: '#ffffff',
      details: 'Vectorized NumPy, algorithmic pipelines, data engineering scripts',
      project: 'Agronex & Railway Crowd Flow',
    },
    {
      id: 'pytorch',
      line1: 'Py',
      line2: 'Torch',
      badge: 'Deep Learning',
      tag: 'Tensors & Vision',
      bgColor: '#ff6b4a',
      textColor: '#ffffff',
      tagBg: '#991b1b',
      tagColor: '#fecaca',
      details: 'Neural nets, foliar pathology transfer learning, continuous regression',
      project: 'Agronex Pathology Diagnostic',
    },
    {
      id: 'scikit',
      line1: 'Sci',
      line2: 'kit',
      badge: null,
      tag: 'Machine Learning',
      bgColor: '#a855f7',
      textColor: '#ffffff',
      tagBg: '#581c87',
      tagColor: '#e9d5ff',
      details: 'XGBoost, Random Forests, chronological k-fold validation without leakage',
      project: 'Railway Platform Crowd Forecast',
    },
    {
      id: 'fastapi',
      line1: 'Fast',
      line2: 'API',
      badge: null,
      tag: 'Inference Engine',
      bgColor: '#ffffff',
      textColor: '#0f766e',
      tagBg: '#0f766e',
      tagColor: '#ccfbf1',
      details: 'Asynchronous REST, Pydantic schemas, sub-18ms sub-second routing',
      project: 'Dynamic Rerouting Microservice',
    },
    {
      id: 'xgboost',
      line1: 'XG',
      line2: 'Boost',
      badge: '0.957 R²',
      tag: 'GBDT Regressor',
      bgColor: '#0f172a',
      textColor: '#fb923c',
      tagBg: '#1e293b',
      tagColor: '#fed7aa',
      details: 'Continuous time-series regression forecasting commuter surges',
      project: 'Time-Series Crowd Spikes Engine',
    },
    {
      id: 'docker',
      line1: 'Doc',
      line2: 'ker',
      badge: null,
      tag: 'MLOps & DevOps',
      bgColor: '#0284c7',
      textColor: '#ffffff',
      tagBg: '#0369a1',
      tagColor: '#e0f2fe',
      details: 'Multi-stage container builds, CI/CD champion-challenger deployment gates',
      project: 'Reproducible Deployment Stacks',
    },
    {
      id: 'graph',
      line1: 'Graph',
      line2: 'DSA',
      badge: '500+ Solved',
      tag: 'A* & Dijkstra',
      bgColor: '#18181b',
      textColor: '#4ade80',
      tagBg: '#27272a',
      tagColor: '#bbf7d0',
      details: 'A* heuristic pathfinding, dynamic choke point incident bypass',
      project: 'Sub-18ms Road Network Solver',
    },
    {
      id: 'pandas',
      line1: 'Pan',
      line2: 'das',
      badge: null,
      tag: 'Data Prep',
      bgColor: '#38bdf8',
      textColor: '#0c4a6e',
      tagBg: '#0369a1',
      tagColor: '#f0f9ff',
      details: 'Feature engineering, rolling window lags, zero-leakage temporal splits',
      project: '15k+ Real Observation Pipelines',
    },
  ];

  // Deck 3: Art Direction & Design (Exact match to Video 00:38 - 00:43)
  const artDeck = [
    {
      id: 'figma',
      line1: 'Fig',
      line2: 'ma',
      badge: null,
      tag: 'Design tool',
      bgColor: '#1e1e1e',
      textColor: '#ff7262',
      tagBg: '#ff7262',
      tagColor: '#ffffff',
      details: 'Design systems, auto-layout, interactive prototypes, component tokens',
      project: 'UI/UX Design Frameworks',
    },
    {
      id: 'photoshop',
      line1: 'Photo',
      line2: 'shop',
      badge: null,
      tag: 'Image edition tool',
      bgColor: '#001e36',
      textColor: '#31a8ff',
      tagBg: '#00335c',
      tagColor: '#b3e0ff',
      details: 'Layer comping, texture synthesis, image retouching & color balancing',
      project: 'Editorial Imagery & Hero Art',
    },
    {
      id: 'illustrator',
      line1: 'Illu',
      line2: 'strator',
      badge: null,
      tag: 'Vector design tool',
      bgColor: '#331400',
      textColor: '#ff9a00',
      tagBg: '#5c2400',
      tagColor: '#ffd699',
      details: 'Vector typography, bespoke bezier monograms, SVG paths & assets',
      project: 'Sinusoidal SVGs & Brand Logos',
    },
    {
      id: 'indesign',
      line1: 'In',
      line2: 'Design',
      badge: null,
      tag: 'Layout design tool',
      bgColor: '#2b0014',
      textColor: '#ff3366',
      tagBg: '#4d0024',
      tagColor: '#ffb3cc',
      details: 'Editorial grid systems, baseline typography, publication layouts',
      project: 'Magazine & Portfolio Layouts',
    },
    {
      id: 'aftereffects',
      line1: 'After',
      line2: 'Effects',
      badge: null,
      tag: 'Motion design tool',
      bgColor: '#00005b',
      textColor: '#9999ff',
      tagBg: '#00008f',
      tagColor: '#ccccff',
      details: 'Motion graphic keyframing, ease curves, UI interaction choreographies',
      project: 'Dynamic Video Demos & Micro-motion',
    },
    {
      id: 'capcut',
      line1: 'Cap',
      line2: 'Cut',
      badge: null,
      tag: 'Video editing tool',
      bgColor: '#ffffff',
      textColor: '#18181b',
      tagBg: '#000000',
      tagColor: '#ffffff',
      details: 'Pacing, cut rhythm, kinetic captions, multi-layer video workflows',
      project: 'Walkthrough Demonstrations',
    },
    {
      id: 'lightroom',
      line1: 'Light',
      line2: 'room',
      badge: null,
      tag: 'Photo grading',
      bgColor: '#001e36',
      textColor: '#31a8ff',
      tagBg: '#00335c',
      tagColor: '#b3e0ff',
      details: 'Color grading, grain texture treatment, chromatic adjustments',
      project: 'Cinematic Mood Profiles',
    },
    {
      id: 'gztransition',
      line1: 'gl',
      line2: 'Three',
      badge: 'Transition',
      tag: 'Creative Lead',
      bgColor: 'linear-gradient(135deg, #ff416c, #8a2387)',
      textColor: '#ffffff',
      tagBg: 'rgba(255,255,255,0.2)',
      tagColor: '#ffffff',
      isGradient: true,
      details: 'Unified intersection of creative art direction and robust code',
      project: 'Full Creative Direction',
    },
  ];

  let currentDeck = creativeDeck;
  if (activeTab === 'ml') currentDeck = mlDeck;
  if (activeTab === 'art') currentDeck = artDeck;

  const [isFanned, setIsFanned] = useState(false);

  useEffect(() => {
    setIsFanned(false);
    const timer = setTimeout(() => {
      setIsFanned(true);
    }, 80);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="toolkit-exact" id="toolkit">
      <div className="toolkit-inner-exact">
        
        {/* Section Header */}
        <div className="toolkit-header-exact">
          <h2 className="toolkit-main-title">Toolkit</h2>

          {/* Subtitle / Category Switch Tabs matching Video 00:30 - 00:43 */}
          <div className="toolkit-nav-tabs">
            <button
              className={`toolkit-nav-btn ${activeTab === 'creative' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('creative');
                setFlippedCards({});
              }}
            >
              Creative Front-end
            </button>
            <span className="tab-separator">•</span>
            <button
              className={`toolkit-nav-btn ${activeTab === 'ml' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('ml');
                setFlippedCards({});
              }}
            >
              Machine Learning &amp; AI
            </button>
            <span className="tab-separator">•</span>
            <button
              className={`toolkit-nav-btn ${activeTab === 'art' ? 'is-active' : ''}`}
              onClick={() => {
                setActiveTab('art');
                setFlippedCards({});
              }}
            >
              Art Direction
            </button>
          </div>
        </div>

        {/* The Exact Hand-of-Cards Fan Layout (Video 00:30 - 00:43) */}
        <div className="card-fan-stage">
          <div className="card-fan-deck" role="region" aria-label="Interactive skill card deck">
            {currentDeck.map((card, idx) => {
              const total = currentDeck.length;
              // Symmetrical arc math
              const centerIdx = (total - 1) / 2;
              const diff = idx - centerIdx;
              
              // Angle ranges from -18deg to +18deg
              const rotAngle = diff * 5.2;
              // Horizontal overlap positioning
              const transX = diff * 64;
              // Arch curve (center is higher, outer cards slightly lower)
              const transY = Math.abs(diff) * Math.abs(diff) * 3.8;

              const isFlipped = !!flippedCards[card.id];
              const isHovered = hoveredCard === card.id;

              return (
                <div
                  key={card.id}
                  className={`fan-card-wrapper ${isHovered ? 'is-hovered' : ''} ${isFlipped ? 'is-flipped' : ''} ${isFanned ? 'is-fanned' : 'is-stacked'}`}
                  style={{
                    '--fan-rot': isFanned ? `${rotAngle}deg` : '0deg',
                    '--fan-x': isFanned ? `${transX}px` : '0px',
                    '--fan-y': isFanned ? `${transY}px` : '0px',
                    transitionDelay: isFanned ? `${Math.abs(diff) * 0.045}s` : '0s',
                    zIndex: isHovered || isFlipped ? 50 : 10 + idx,
                  }}
                  onMouseEnter={() => setHoveredCard(card.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => toggleFlip(card.id)}
                  title="Click to flip card and see details"
                >
                  <div className="playing-card">
                    
                    {/* Front Face of Playing Card */}
                    <div
                      className="card-face card-face--front"
                      style={{
                        background: card.isGradient ? card.bgColor : undefined,
                        backgroundColor: !card.isGradient ? card.bgColor : undefined,
                        color: card.textColor,
                      }}
                    >
                      {/* Top Pill / Badge if applicable */}
                      <div className="card-badge-slot">
                        {card.badge && (
                          <span
                            className="card-top-badge"
                            style={{
                              borderColor: card.tagBg,
                            }}
                          >
                            {card.badge}
                          </span>
                        )}
                      </div>

                      {/* Giant Bespoke 2-Line Typographic Title */}
                      <div className="card-typography-center">
                        <span className="card-line-1">{card.line1}</span>
                        <span className="card-line-2">{card.line2}</span>
                      </div>

                      {/* Bottom Category Pill */}
                      <div className="card-bottom-slot">
                        <span
                          className="card-bottom-pill"
                          style={{
                            backgroundColor: card.tagBg,
                            color: card.tagColor,
                          }}
                        >
                          {card.tag}
                        </span>
                      </div>
                    </div>

                    {/* Back Face of Playing Card (Real Project & Engineering Data) */}
                    <div className="card-face card-face--back">
                      <div className="card-back-inner">
                        <div className="card-back-top">
                          <span className="card-back-tag">APPLIED IN PRODUCTION</span>
                          <h4 className="card-back-name">
                            {card.line1} {card.line2}
                          </h4>
                        </div>
                        <p className="card-back-details">{card.details}</p>
                        <div className="card-back-project">
                          <span className="project-bullet">●</span>
                          <span className="project-name">{card.project}</span>
                        </div>
                        <span className="card-back-hint">CLICK TO FLIP BACK ↺</span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Interaction Guide */}
        <div className="toolkit-bottom-guide">
          <span className="guide-text">HOVER TO ELEVATE • CLICK CARD TO REVEAL PRODUCTION IMPACT</span>
        </div>

      </div>
    </section>
  );
}

export default ToolkitWheel;
