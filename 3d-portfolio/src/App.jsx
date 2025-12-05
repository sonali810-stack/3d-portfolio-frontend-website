// src/App.jsx
import React, { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Bio from "./components/Bio.jsx";
import Projects from "./components/Projects.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import ThreeBackground from "./components/ThreeBackground.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";

function App() {
  useEffect(() => {
    const sections = document.querySelectorAll(".scroll-section");
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-active", entry.isIntersecting);
        });
      },
      { threshold: 0.45, rootMargin: "-10% 0px" }
    );

    sections.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <ScrollProgress />
      <ThreeBackground />
      <div className="app-overlay">
        <Navbar />
        <main className="app">
          <Hero />
          <Bio />
          <Projects />
          <Testimonials />
          <Experience />
          <Skills />
          <Education />
          <Contact />
        </main>
        <footer className="footer">
          <p>
            © {new Date().getFullYear()} Alex · Built with React, Three.js &amp;
            Spline
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
