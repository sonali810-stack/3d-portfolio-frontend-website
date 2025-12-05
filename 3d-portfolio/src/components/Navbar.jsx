import React, { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#bio", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleDownloadResume = () => {
    // Create a temporary link to download resume
    const link = document.createElement("a");
    link.href = "/resume.pdf"; // You'll need to add your resume PDF to public folder
    link.download = "Alex_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Go to top">
          <span className="brand-mark" />
          <div>
            <span className="brand-name">alex</span>
            <span className="brand-tag">full stack developer</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="btn tertiary" onClick={handleDownloadResume}>
            Download Resume
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
