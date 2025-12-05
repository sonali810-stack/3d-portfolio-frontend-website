// src/components/Education.jsx
import React from "react";
import { education } from "../data/portfolioData.js";

const Education = () => {
  return (
    <section id="education" className="section scroll-section">
      <div className="section-header">
        <div>
          <p className="tag">Education</p>
          <h2>Continuous learning that sharpens delivery.</h2>
          <p className="subtitle">
            Blending Computer Science fundamentals with targeted motion and 3D
            programs to stay ahead of the curve.
          </p>
        </div>
      </div>
      <div className="timeline">
        {education.map((ed) => (
          <div key={ed.degree} className="timeline-item">
            <h3>{ed.degree}</h3>
            <p className="muted">{ed.institute}</p>
            <p className="muted">{ed.period}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
