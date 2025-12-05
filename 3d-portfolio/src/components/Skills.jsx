// src/components/Skills.jsx
import React from "react";
import { skills } from "../data/portfolioData.js";

const Skills = () => {
  const skillEntries = Object.entries(skills);

  return (
    <section id="skills" className="section scroll-section">
      <div className="section-header">
        <div>
          <p className="tag">Toolkit</p>
          <h2>Stack purpose-built for interactive products.</h2>
          <p className="subtitle">
            End-to-end capabilities covering interface craft, performant
            engineering, motion systems, and 3D storytelling.
          </p>
        </div>
      </div>
      <div className="skills-grid">
        {skillEntries.map(([group, items]) => (
          <SkillGroup key={group} title={group} items={items} />
        ))}
      </div>
    </section>
  );
};

const SkillGroup = ({ title, items }) => (
  <div className="skill-group">
    <div className="skill-heading">
      <h3>{title}</h3>
      <span className="pill pill-ghost">{items.length} tools</span>
    </div>
    <div className="pill-column">
      {items.map((s) => (
        <span key={s} className="pill">
          {s}
        </span>
      ))}
    </div>
  </div>
);

export default Skills;
