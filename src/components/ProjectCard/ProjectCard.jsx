import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './ProjectCard.css';
import { Button } from '../Button/Button';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({});
  const [glareStyle, setGlareStyle] = useState({ opacity: 0 });
  const prefersReduced = useReducedMotion();
  const indexStr = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -((y - centerY) / centerY) * 8;
    const rotateY = ((x - centerX) / centerX) * 8;

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(8px)`,
      transition: 'transform 0.1s ease-out'
    });

    setGlareStyle({
      opacity: 1,
      background: `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(240, 39, 61, 0.22) 0%, transparent 65%)`
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
    });
    setGlareStyle({ opacity: 0, transition: 'opacity 0.4s ease' });
  };

  return (
    <article
      className="project-card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
    >
      {/* 3D dynamic lighting glare overlay */}
      <div className="project-card-glare" style={glareStyle} aria-hidden="true"></div>

      <div className="project-card-image-wrap">
        <Link to={`/projects/${project.slug}`} className="project-card-image-link">
          <img
            src={project.coverImage}
            alt={project.title}
            className="project-card-image"
            loading="lazy"
          />
          <div className="project-card-overlay"></div>
          <span className="project-card-num-watermark">{indexStr}</span>
        </Link>
      </div>

      <div className="project-card-body">
        <div className="project-card-meta">
          <span className="project-card-index">{indexStr} // {project.category}</span>
          {project.metrics && project.metrics[0] && (
            <span className="project-card-metric-badge">
              {project.metrics[0].label}: <strong>{project.metrics[0].value}</strong>
            </span>
          )}
        </div>

        <h3 className="project-card-title">
          <Link to={`/projects/${project.slug}`}>
            {project.title}
          </Link>
        </h3>

        <p className="project-card-summary">
          {project.summary}
        </p>

        <div className="project-card-tech-list">
          {project.technologies.slice(0, 5).map((tech) => (
            <span key={tech} className="project-card-tech-pill">
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="project-card-tech-pill more">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <div className="project-card-actions">
          <Button
            to={`/projects/${project.slug}`}
            variant="outline"
            size="sm"
            icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>}
          >
            VIEW CASE STUDY
          </Button>

          {project.demoUrl && (
            <Button
              href={project.demoUrl}
              variant="primary"
              size="sm"
              icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><polygon points="10 8 16 12 10 16 10 8"></polygon></svg>}
            >
              LIVE DEMO
            </Button>
          )}

          {project.githubUrl && (
            <Button
              href={project.githubUrl}
              variant="secondary"
              size="sm"
              icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>}
            >
              GITHUB
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}

