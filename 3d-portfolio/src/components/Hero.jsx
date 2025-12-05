// src/components/Hero.jsx
import React from "react";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-grid">
        <div className="hero-pane">
          <p className="tag">Product Design Leadership</p>
          <h2 className="hero-label">designer</h2>
          <p className="subtitle hero-subtitle">
            Product designer blending narrative, motion, and systems thinking to
            produce experiences that feel intentional at every touchpoint.
          </p>
          <ul className="hero-list">
            <li>Design direction aligning business goals with crafted flows</li>
            <li>Motion playbooks that scale across platforms and devices</li>
            <li>
              Rapid Figma-to-Spline prototypes that secure stakeholder buy-in
            </li>
          </ul>
        </div>

        <div className="hero-figure">
          <div className="hero-figure__frame">
            <Spline scene="https://prod.spline.design/Oap2OBGaJTwl40gT/scene.splinecode" />
          </div>
        </div>

        <div className="hero-pane hero-pane--right">
          <p className="tag">Frontend Engineering</p>
          <h2 className="hero-label">&lt;coder&gt;</h2>
          <p className="subtitle hero-subtitle">
            Frontend engineer delivering resilient, high-fidelity interfaces
            with a modern web stack and production-ready workflows.
          </p>
          <ul className="hero-list">
            <li>React and Three.js builds tuned for smooth, 60fps delivery</li>
            <li>
              Design systems with accessibility, theming, and documentation
            </li>
            <li>Observability, QA, and CI pipelines guarding every release</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
