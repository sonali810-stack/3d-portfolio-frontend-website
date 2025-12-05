// src/components/Contact.jsx
import React from "react";
import { contactInfo } from "../data/portfolioData.js";

const Contact = () => {
  return (
    <section id="contact" className="section scroll-section">
      <div className="section-header">
        <div>
          <p className="tag">Contact</p>
          <h2>Let&apos;s plan your next launch.</h2>
          <p className="subtitle">
            Share the challenge, the runway, and the success metrics—we&apos;ll
            map a plan that makes the product stand apart.
          </p>
        </div>
      </div>
      <div className="contact-layout">
        <div>
          <p>
            Your roadmap deserves thoughtful execution. I partner with teams to
            move from concept to polished release.
          </p>
          <ul className="contact-list">
            <li>
              <strong>Email:</strong> {contactInfo.email}
            </li>
            <li>
              <strong>Location:</strong> {contactInfo.location}
            </li>
            <li>
              <strong>GitHub:</strong> {contactInfo.github}
            </li>
            <li>
              <strong>LinkedIn:</strong> {contactInfo.linkedin}
            </li>
          </ul>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Demo only: form submission not wired yet.");
          }}
        >
          <input placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="4" placeholder="Your Message" required />
          <button type="submit" className="btn primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
