// src/components/Experience.jsx
import React from "react";
import { experience } from "../data/portfolioData.js";

const Experience = () => {
  return (
    <section id="experience" className="section scroll-section">
      <div className="section-header">
        <div>
          <p className="tag">Experience</p>
          <h2>Trusted to deliver high-impact launches.</h2>
          <p className="subtitle">
            Blending product thinking, polished execution, and a calm cadence
            across in-house, agency, and open-source teams.
          </p>
        </div>
      </div>
      <div className="timeline">
        {experience.map((exp) => (
          <div key={exp.role} className="timeline-item">
            <div className="timeline-top">
              <div>
                <h3>{exp.role}</h3>
                <p className="muted">
                  {exp.company} · {exp.period}
                </p>
              </div>
              <span className="pill pill-ghost">UI & Motion</span>
            </div>
            <ul>
              {exp.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
