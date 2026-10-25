import React, { useState } from 'react';
import './Parcours.css';

export function Parcours() {
  const [currentStep, setCurrentStep] = useState(0);

  // 4 Sequence Stages matching Video 00:13 - 00:29:
  // 0: First -> algorithms & competitive code
  // 1: Then -> machine learning & scalable systems
  // 2: Today -> I bridge
  // 3: The Two -> blocks meet and expand into full-bleed gradient
  const steps = [
    {
      keyword: 'First',
      headline: 'algorithms & competitive code.',
      subtitle: '500+ LeetCode problems solved · Contest Rating 1554',
      bgTheme: 'dark',
    },
    {
      keyword: 'Then',
      headline: 'machine learning & scalable systems.',
      subtitle: 'Time-series regression · 0.957 peak R² · MLOps pipelines',
      bgTheme: 'dark',
    },
    {
      keyword: 'Today',
      headline: 'I bridge',
      subtitle: 'Turning mathematical algorithms into high-throughput software',
      bgTheme: 'cream',
      isBridge: true,
    },
    {
      keyword: 'Today',
      headline: 'the two.',
      subtitle: 'Architecting end-to-end full-stack intelligence',
      bgTheme: 'gradient',
      isMerged: true,
    },
  ];

  const handleNext = () => {
    setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setCurrentStep((prev) => (prev > 0 ? prev - 1 : steps.length - 1));
  };

  const stepData = steps[currentStep];

  return (
    <section className={`parcours-guillaume-exact step-${currentStep} theme-${stepData.bgTheme}`} id="parcours">
      
      {/* Intro Header */}
      <div className="parcours-top-label">
        <span className="journey-title-small">MY JOURNEY</span>
      </div>

      {/* Main Narrative Viewport */}
      <div className="journey-viewport">
        
        {/* Stages 0 & 1: Typography Centered in Dark */}
        {(currentStep === 0 || currentStep === 1) && (
          <div className="journey-text-stage animate-fade">
            <span className="journey-keyword">{stepData.keyword}</span>
            <h3 className="journey-headline">{stepData.headline}</h3>
            <p className="journey-sub">{stepData.subtitle}</p>
          </div>
        )}

        {/* Stage 2: 'Today I bridge' with Left & Right Gradient Pill Curtains (Video 00:25) */}
        {currentStep === 2 && (
          <div className="journey-bridge-stage animate-fade">
            <div className="bridge-pill bridge-pill--left"></div>
            <div className="bridge-center-content">
              <span className="journey-keyword-cream">{stepData.keyword}</span>
              <h3 className="journey-headline-cream">{stepData.headline}</h3>
            </div>
            <div className="bridge-pill bridge-pill--right"></div>
          </div>
        )}

        {/* Stage 3: 'the two.' Blocks Touch & Merge into Full Bleed Gradient (Video 00:26 - 00:29) */}
        {currentStep === 3 && (
          <div className="journey-merged-stage animate-fade">
            <div className="full-bleed-gradient" aria-hidden="true"></div>
            <div className="merged-content">
              <h3 className="journey-headline-white">{stepData.headline}</h3>
              <p className="journey-sub-white">{stepData.subtitle}</p>
            </div>
          </div>
        )}

      </div>

      {/* Interactive Step Navigator matching Video Timeline */}
      <div className="journey-timeline-controls">
        <div className="step-dots-row">
          {steps.map((_, idx) => (
            <button
              key={idx}
              className={`timeline-dot-btn ${currentStep === idx ? 'is-active' : ''}`}
              onClick={() => setCurrentStep(idx)}
              aria-label={`Jump to stage ${idx + 1}`}
            >
              <span className="dot-line"></span>
              <span className="dot-label">0{idx + 1}</span>
            </button>
          ))}
        </div>

        <div className="step-arrows-wrap">
          <button className="timeline-arrow-btn" onClick={handlePrev} aria-label="Previous step">
            ←
          </button>
          <button className="timeline-arrow-btn" onClick={handleNext} aria-label="Next step">
            →
          </button>
        </div>
      </div>

    </section>
  );
}

export default Parcours;
