// src/components/Projects.jsx
import React, { useMemo, useState } from "react";
import { projects } from "../data/portfolioData.js";

const Projects = () => {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("all");

  const categories = ["all", "web", "ui/ux", "3d", "fullstack"];

  const filteredProjects = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((proj) => proj.category === filter);
  }, [filter]);

  const rows = useMemo(() => {
    const even = [];
    const odd = [];
    filteredProjects.forEach((proj, idx) => {
      if (idx % 2 === 0) even.push(proj);
      else odd.push(proj);
    });
    return [even, odd];
  }, [filteredProjects]);

  return (
    <section
      id="projects"
      className="section projects-section scroll-section"
    >
      <div className="section-header">
        <div>
          <p className="tag">Featured Engagements</p>
          <h2>Selected product collaborations.</h2>
          <p className="subtitle">
            Explore marquees of shipped case studies. Click any tile to review
            the outcomes, stack, and live references.
          </p>
        </div>
      </div>

      <div className="project-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="marquee-grid">
        {rows.map((row, rowIndex) => (
          <div
            className={`marquee-row ${rowIndex === 1 ? "reverse" : ""}`}
            key={rowIndex}
            style={{ animationDuration: rowIndex === 0 ? "22s" : "26s" }}
          >
            {[...row, ...row].map((project, idx) => (
              <article
                key={`${project.title}-${idx}`}
                className="project-card"
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && setSelected(project)}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                </div>
                <div className="project-body">
                  <div className="project-top">
                    <p className="muted">{project.timeline}</p>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                  </div>
                  <div className="pill-row">
                    {project.tech.map((t) => (
                      <span key={t} className="pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>

      {selected && (
        <div className="project-modal" onClick={() => setSelected(null)}>
          <div
            className="project-modal__content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal__header">
              <div>
                <p className="tag">{selected.timeline}</p>
                <h3>{selected.title}</h3>
                <p className="subtitle">{selected.desc}</p>
              </div>
              <button
                className="close-btn"
                onClick={() => setSelected(null)}
                aria-label="Close dialog"
              >
                ×
              </button>
            </div>

            <div className="project-modal__body">
              <div className="project-modal__image">
                <img src={selected.image} alt={selected.title} />
              </div>
              <div className="project-modal__info">
                <h4>What I built</h4>
                <ul>
                  {selected.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="pill-row">
                  {selected.tech.map((t) => (
                    <span className="pill" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    className="btn primary"
                    href={selected.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    className="btn secondary"
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
