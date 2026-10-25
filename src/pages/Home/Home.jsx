import React from 'react';
import './Home.css';
import { GuillaumeHero } from '../../components/GuillaumeHero/GuillaumeHero';
import { Manifesto } from '../../components/Manifesto/Manifesto';
import { Parcours } from '../../components/Parcours/Parcours';
import { ToolkitWheel } from '../../components/ToolkitWheel/ToolkitWheel';
import { ProjectsShowcase } from '../../components/ProjectsShowcase/ProjectsShowcase';
import { NextFooter } from '../../components/NextFooter/NextFooter';

export function Home() {
  return (
    <div className="home-page guillaume-experience">
      {/* 01: Framed Viewport Hero with Generative Fluid Mesh & Identity */}
      <GuillaumeHero />

      {/* 02: Kinetic Typography Manifesto on Cream Stage */}
      <Manifesto />

      {/* 03: The Trajectory / Journey with 3-Step Stepper & Parting Curtains */}
      <Parcours />

      {/* 04: The Iconic Rotating Radial Wheel Toolkit with 3D Flip Cards */}
      <ToolkitWheel />

      {/* 05: Editorial Projects List with Cursor-Tracking Thumbnail Reveal */}
      <ProjectsShowcase />

      {/* 06: Sinusoidal SVG Text-on-a-Path with Glowing Orb & Curtain Reveal Footer */}
      <NextFooter />
    </div>
  );
}

export default Home;
