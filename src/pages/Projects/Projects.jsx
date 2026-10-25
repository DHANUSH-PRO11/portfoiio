import React, { useState } from 'react';
import './Projects.css';
import { projects } from '../../data/projects';
import { ProjectCard } from '../../components/ProjectCard/ProjectCard';
import { ScrollReveal } from '../../components/ScrollReveal/ScrollReveal';
import { FeaturedProjects } from '../../sections/FeaturedProjects/FeaturedProjects';

export function Projects() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const categories = ['ALL', 'MACHINE LEARNING', 'GRAPH ALGORITHMS', 'FULL-STACK'];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'MACHINE LEARNING') return project.technologies.some(t => t.includes('Machine Learning') || t.includes('XGBoost') || t.includes('GBDT'));
    if (activeFilter === 'GRAPH ALGORITHMS') return project.technologies.some(t => t.includes('A*') || t.includes('Dijkstra'));
    if (activeFilter === 'FULL-STACK') return project.technologies.some(t => t.includes('React') || t.includes('FastAPI') || t.includes('PostgreSQL'));
    return true;
  });

  return (
    <div className="projects-page">
      {/* Cinematic Circular Mask Reveal Showcase */}
      <FeaturedProjects />

      <div className="container" style={{ marginTop: '5rem' }}>
        
        {/* Page Header */}
        <ScrollReveal>
          <div className="badge-roman">03 // COMPLETE ARCHIVES &amp; FILTER MATRIX</div>
          <h2 className="projects-hero-title">
            ALL PRODUCTION SYSTEMS &amp;<br />
            <span className="gradient-red-text">CASE STUDIES.</span>
          </h2>
          <p className="lead-text" style={{ maxWidth: '720px', marginTop: '1rem' }}>
            Filter Dhanush G's engineering projects by domain—machine learning regression, sub-second graph solvers, or full-stack web platforms.
          </p>
        </ScrollReveal>

        {/* Filter Bar */}
        <div className="projects-filter-bar">
          <div className="filter-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="filter-count">
            SHOWING {filteredProjects.length} OF {projects.length} PROJECTS
          </span>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.1}>
              <ProjectCard project={project} index={idx} />
            </ScrollReveal>
          ))}
        </div>

      </div>
    </div>
  );
}
