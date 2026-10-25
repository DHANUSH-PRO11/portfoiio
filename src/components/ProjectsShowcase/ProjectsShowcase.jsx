import React, { useState } from 'react';
import './ProjectsShowcase.css';
import { projects } from '../../data/projects';

export function ProjectsShowcase() {
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeDeckIndex, setActiveDeckIndex] = useState(0);

  // Expanded project showcase items including creative & AI projects matching Video 00:44 - 01:34
  const displayProjects = [
    {
      id: 'ai-traffic-prediction',
      slug: 'ai-traffic-prediction',
      title: 'ai traffic prediction',
      clientOrTagline: 'Dynamic Rerouting & Continuous GBDT',
      category: 'Graph Algorithms & ML',
      roles: ['Creative Development', 'Graph Solvers', 'Python / Leaflet'],
      subtitle: '都市交通の最適化 · SUB-SECOND ROUTE OPTIMIZATION',
      description:
        'An intelligent transportation and navigation system combining continuous travel-time regression with dynamic graph routing to alleviate urban road congestion. Implemented GBDT regression along with A* and Dijkstra graph algorithms to calculate optimal routes in under 18 milliseconds.',
      thumbnails: [
        '/images/project_traffic_ai.jpg',
        '/images/project_railway_crowd.jpg',
        '/images/project_agronex.jpg',
      ],
      gallery: [
        {
          title: 'Dynamic Geospatial Heatmap',
          caption: 'Sub-18ms arterial incident rerouting with live Leaflet tiles.',
          img: '/images/project_traffic_ai.jpg',
        },
        {
          title: 'Continuous GBDT Model Engine',
          caption: 'Travel-time edge regression trained on rainfall & incident surges.',
          img: '/images/project_railway_crowd.jpg',
        },
        {
          title: 'Production Docker Container',
          caption: 'Multi-stage FastAPI deployment sub-second microservices.',
          img: '/images/project_agronex.jpg',
        },
      ],
      link: 'https://github.com/DHANUSH-PRO11',
      metrics: '< 18ms Latency · Continuous GBDT',
    },
    {
      id: 'smart-railway-crowd',
      slug: 'smart-railway-crowd',
      title: 'smart railway crowd',
      clientOrTagline: 'Multi-Horizon Commuter Forecasting',
      category: 'Time-Series MLOps',
      roles: ['MLOps Pipelines', 'XGBoost', 'Docker CI/CD'],
      subtitle: 'リアルタイム混雑予測 · 0.957 R² PRECISION ENGINE',
      description:
        'A multi-horizon platform crowd regression system forecasting passenger density across 15, 30, and 60-minute windows with automated champion-challenger MLOps validation, outperforming persistence heuristics by over 53%.',
      thumbnails: [
        '/images/project_railway_crowd.jpg',
        '/images/project_traffic_ai.jpg',
        '/images/project_agronex.jpg',
      ],
      gallery: [
        {
          title: 'Chronological Cross-Validation',
          caption: 'Zero data leakage folds across 15,000+ real station observations.',
          img: '/images/project_railway_crowd.jpg',
        },
        {
          title: 'Multi-Horizon Surge Forecasting',
          caption: '15, 30, and 60-minute temporal risk forecast curves.',
          img: '/images/project_traffic_ai.jpg',
        },
      ],
      link: 'https://github.com/DHANUSH-PRO11',
      metrics: '0.957 R² · 29.5 MAE',
    },
    {
      id: 'memories-of-ghibli',
      slug: 'memories-of-ghibli',
      title: 'memories of ghibli',
      clientOrTagline: 'An Interactive Journey Through Miyazaki Worlds',
      category: 'Creative Three.js Experience',
      roles: ['Creative Development', 'Three.js', 'Creative Lead'],
      subtitle: 'ジブリの思い出 · MEMORIES OF GHIBLI',
      description:
        'An interactive journey through Miyazaki’s worlds, conceived as a hunt for hidden memories. Art direction, creative coordination and 3D scene design: 32 interactive objects and more than 50 assets curated and optimized in Blender, reducing geometric complexity tenfold while preserving visual richness and performance.',
      thumbnails: [
        '/images/project_agronex.jpg',
        '/images/project_traffic_ai.jpg',
        '/images/project_railway_crowd.jpg',
      ],
      gallery: [
        {
          title: 'The Picnic Table on the Lake',
          caption: 'Interactive 3D lake scene rendered with custom WebGL water shaders.',
          img: '/images/project_agronex.jpg',
        },
        {
          title: 'Miyazaki Island & Sea Sanctuary',
          caption: 'Atmospheric volumetric lighting and procedural cel-shaded foliage.',
          img: '/images/project_traffic_ai.jpg',
        },
        {
          title: 'Spirited Sky & Flying Dragon',
          caption: 'Interactive camera panning with smooth momentum dampening.',
          img: '/images/project_railway_crowd.jpg',
        },
      ],
      link: 'https://github.com/DHANUSH-PRO11',
      metrics: 'WebGL 3D · 60 FPS',
    },
    {
      id: 'agronex-agriculture',
      slug: 'agronex-agriculture',
      title: 'agronex agriculture',
      clientOrTagline: 'Sub-Second Crop Pathology & Voice Telemetry',
      category: 'Full-Stack & Computer Vision',
      roles: ['React 19', 'FastAPI', 'Bilingual Audio NLP'],
      subtitle: 'スマート農業プラットフォーム · BILINGUAL PATHOLOGY',
      description:
        'A full-stack agricultural diagnostics platform using React 19 and FastAPI with computer-vision pathology classification and bilingual voice streaming in Tamil (தமிழ்) and English for accessible field operations.',
      thumbnails: [
        '/images/project_agronex.jpg',
        '/images/project_railway_crowd.jpg',
        '/images/project_traffic_ai.jpg',
      ],
      gallery: [
        {
          title: 'Foliar Leaf Pathology Classifier',
          caption: 'Sub-250ms asynchronous multipart image classification.',
          img: '/images/project_agronex.jpg',
        },
        {
          title: 'Tamil & English Audio Synthesis',
          caption: 'Bilingual streaming voice advisory for rural smallholder operations.',
          img: '/images/project_traffic_ai.jpg',
        },
      ],
      link: 'https://github.com/DHANUSH-PRO11',
      metrics: '97.8% Accuracy · Bilingual NLP',
    },
    {
      id: 'render-rush-portal',
      slug: 'render-rush-portal',
      title: 'render rush hackathon',
      clientOrTagline: 'Real-Time Submission & Score Telemetry',
      category: 'Full-Stack Web Architecture',
      roles: ['Node / Express', 'WebSockets', 'PostgreSQL'],
      subtitle: 'リアルタイムハッカソン · PRODUCTION TELEMETRY',
      description:
        'High-concurrency portal handling live project submissions, judge telemetry, and real-time WebSocket score updates for competitive technical events.',
      thumbnails: [
        '/images/project_traffic_ai.jpg',
        '/images/project_agronex.jpg',
        '/images/project_railway_crowd.jpg',
      ],
      gallery: [
        {
          title: 'Concurrent Live Leaderboard',
          caption: 'Sub-50ms WebSocket telemetry broadcast to hundreds of participants.',
          img: '/images/project_railway_crowd.jpg',
        },
      ],
      link: 'https://github.com/DHANUSH-PRO11',
      metrics: 'Real-Time WebSockets · PostgreSQL',
    },
  ];

  const handleOpenCaseStudy = (proj) => {
    setSelectedProject(proj);
    setActiveDeckIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseCaseStudy = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIdx = displayProjects.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (currentIdx + 1) % displayProjects.length;
    setSelectedProject(displayProjects[nextIdx]);
    setActiveDeckIndex(0);
  };

  return (
    <section className="projects-showcase-exact" id="projects">
      <div className="projects-container-exact">
        
        {/* Section Header */}
        <div className="projects-header-exact">
          <h2 className="projects-title-exact">Projects</h2>
        </div>

        {/* Typographic Centered Project List (Video 00:44 - 00:52 & 01:09 - 01:13) */}
        <div className="projects-editorial-list" role="list">
          {displayProjects.map((project) => {
            const isHovered = hoveredProjectId === project.id;
            // Split title for subtle in-between image scatter (Video 00:48)
            const titleWords = project.title.split(' ');
            const firstWord = titleWords[0];
            const restWords = titleWords.slice(1).join(' ');

            return (
              <div
                key={project.id}
                className={`project-title-row ${isHovered ? 'is-active-hover' : ''}`}
                onMouseEnter={() => setHoveredProjectId(project.id)}
                onMouseLeave={() => setHoveredProjectId(null)}
                onClick={() => handleOpenCaseStudy(project)}
                role="listitem"
              >
                <div className="project-title-wrapper">
                  <span className="project-word-first">{firstWord}</span>

                  {/* Floating Scatter Thumbnails appearing around/between letters (Video 00:46 - 00:51) */}
                  {isHovered && (
                    <span className="scatter-thumbnails-group" aria-hidden="true">
                      {project.thumbnails.map((thumb, tIdx) => (
                        <span
                          key={tIdx}
                          className={`scatter-thumb-pill scatter-thumb-${tIdx}`}
                        >
                          <img src={thumb} alt="" className="scatter-thumb-img" />
                        </span>
                      ))}
                    </span>
                  )}

                  <span className="project-word-rest">{restWords}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore All Archives Footnote */}
        <div className="projects-bottom-note">
          <span className="note-text">CLICK ANY PROJECT TO LAUNCH INTERACTIVE CASE STUDY DRAWER ↗</span>
        </div>

      </div>

      {/* =========================================================================
          EXACT CASE STUDY MODAL / DRAWER (Video 01:14 - 01:34)
          ========================================================================= */}
      {selectedProject && (
        <div className="case-study-overlay" role="dialog" aria-modal="true">
          <div className="case-study-backdrop" onClick={handleCloseCaseStudy}></div>

          <div className="case-study-content">
            
            {/* Top Close Button */}
            <button
              className="case-study-close-btn"
              onClick={handleCloseCaseStudy}
              aria-label="Close project modal"
            >
              ✕
            </button>

            <div className="case-study-body">
              
              {/* Left Column: Brand Emblem, Japanese Quote, Title, Tags, Description */}
              <div className="case-study-info">
                
                {/* Brand / Project Artwork Emblem */}
                <div className="case-study-emblem">
                  <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3v18" />
                    <path d="M3 12h18" />
                  </svg>
                  <span className="case-study-badge-num">
                    {displayProjects.findIndex((p) => p.id === selectedProject.id) + 1} / {displayProjects.length}
                  </span>
                </div>

                {/* Subtitle / Thematic Tagline */}
                <div className="case-study-subtitle-wrap">
                  <span className="case-study-subtitle">{selectedProject.subtitle}</span>
                  <p className="case-study-quote-sub">
                    Le vent s’est levé · Engineering intelligent code
                  </p>
                </div>

                {/* Main Big Title */}
                <h3 className="case-study-main-title">{selectedProject.title}</h3>

                {/* Role Pill Badges (Video 01:17) */}
                <div className="case-study-roles">
                  {selectedProject.roles.map((role, rIdx) => (
                    <span key={rIdx} className="case-study-role-pill">
                      {role}
                    </span>
                  ))}
                </div>

                {/* Narrative Description Paragraphs */}
                <div className="case-study-description">
                  <p>{selectedProject.description}</p>
                </div>

                {/* Live Experience CTA */}
                <div className="case-study-actions">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="case-study-cta-link"
                  >
                    <span>View the experience</span>
                    <span className="cta-arrow">↗</span>
                  </a>
                  <span className="case-study-metric-chip">{selectedProject.metrics}</span>
                </div>

              </div>

              {/* Right Column: Stacked Interactive Card Gallery Deck (Video 01:18 - 01:32) */}
              <div className="case-study-gallery-deck">
                
                {/* Visual Card Display with Rounded Stadium Pill Frame */}
                <div className="gallery-stadium-card">
                  <img
                    src={selectedProject.gallery[activeDeckIndex]?.img || selectedProject.thumbnails[0]}
                    alt={selectedProject.gallery[activeDeckIndex]?.title || selectedProject.title}
                    className="gallery-stadium-img"
                  />
                  <div className="gallery-caption-overlay">
                    <span className="gallery-item-title">
                      {selectedProject.gallery[activeDeckIndex]?.title}
                    </span>
                    <span className="gallery-item-desc">
                      {selectedProject.gallery[activeDeckIndex]?.caption}
                    </span>
                  </div>
                </div>

                {/* Gallery Slide Thumbnails */}
                {selectedProject.gallery.length > 1 && (
                  <div className="gallery-deck-dots">
                    {selectedProject.gallery.map((item, gIdx) => (
                      <button
                        key={gIdx}
                        className={`gallery-dot-btn ${activeDeckIndex === gIdx ? 'is-active' : ''}`}
                        onClick={() => setActiveDeckIndex(gIdx)}
                        aria-label={`Slide ${gIdx + 1}`}
                      >
                        <span className="gallery-dot-fill"></span>
                      </button>
                    ))}
                  </div>
                )}

                {/* "Up Next" Bottom Navigation Button (Video 01:32) */}
                <div className="case-study-footer-nav">
                  <button className="up-next-btn" onClick={handleNextProject}>
                    <div className="up-next-text-wrap">
                      <span className="up-next-label">Up next</span>
                      <span className="up-next-name">
                        {
                          displayProjects[
                            (displayProjects.findIndex((p) => p.id === selectedProject.id) + 1) %
                              displayProjects.length
                          ].title
                        }
                      </span>
                    </div>
                    <span className="up-next-arrow">→</span>
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}

export default ProjectsShowcase;
