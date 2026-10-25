import React from 'react';
import './SkillsShowcase.css';
import { skillCategories } from '../../data/skills';
import { ScrollReveal } from '../../components/ScrollReveal/ScrollReveal';
import { Button } from '../../components/Button/Button';

export function SkillsShowcase() {
  return (
    <section className="skills-showcase-section">
      <div className="container">
        <ScrollReveal>
          <div className="badge-roman">04 // CORE CAPABILITIES</div>
          <div className="showcase-header-split">
            <h2 className="section-title">
              TECHNICAL ARSENAL &amp;<br />
              <span className="gradient-red-text">DISCIPLINED SYSTEMS.</span>
            </h2>
            <div className="preview-cta-wrap">
              <Button to="/skills" variant="outline" size="md">
                VIEW FULL SKILLS MATRIX ↗
              </Button>
            </div>
          </div>
        </ScrollReveal>

        <div className="skills-preview-grid">
          {skillCategories.map((cat, idx) => (
            <ScrollReveal key={cat.id} delay={idx * 0.1}>
              <div className="skill-cat-tile">
                <span className="cat-num">0{idx + 1}</span>
                <h3 className="cat-tile-title">{cat.title}</h3>
                <p className="cat-tile-desc">{cat.description}</p>
                <div className="cat-pills-row">
                  {cat.skills.slice(0, 4).map((s) => (
                    <span key={s.name} className="cat-pill">
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsShowcase;
