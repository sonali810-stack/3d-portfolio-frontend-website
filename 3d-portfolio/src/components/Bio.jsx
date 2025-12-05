// src/components/Bio.jsx
import React from "react";

const Bio = () => {
  return (
    <section id="bio" className="section bio-section scroll-section">
      <div className="bio-container">
        <div className="bio-content">
          <p className="tag">About Me</p>
          <h2>Bridging pixels and performance.</h2>
          <div className="bio-text">
            <p>
              I'm a full-stack developer who sees code as a creative medium.
              With <strong>3+ years</strong> of experience, I specialize in
              crafting digital experiences that marry aesthetic precision with
              technical rigor.
            </p>
            <p>
              My journey started with frontend design, evolved through React
              ecosystems, and now spans 3D web experiences with Three.js and
              Spline. I believe great products aren't just functional—they tell
              stories, evoke emotion, and respect the user's time.
            </p>
            <p>
              When I'm not coding, you'll find me exploring design systems,
              contributing to open source, or experimenting with generative art.
              I'm passionate about <span className="accent">motion design</span>
              , <span className="accent">accessibility</span>, and building
              tools that empower creative teams.
            </p>
          </div>
          <div className="bio-stats">
            <div className="stat-card">
              <h3>50+</h3>
              <p>Projects Delivered</p>
            </div>
            <div className="stat-card">
              <h3>15+</h3>
              <p>Happy Clients</p>
            </div>
            <div className="stat-card">
              <h3>100%</h3>
              <p>On-Time Delivery</p>
            </div>
            <div className="stat-card">
              <h3>3+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Bio;
