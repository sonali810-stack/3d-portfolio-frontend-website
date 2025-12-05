// src/components/Testimonials.jsx
import React from "react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager, TechCorp",
    company: "TechCorp",
    text: "Working with Alex was a game-changer. The attention to detail and ability to translate complex requirements into elegant solutions exceeded our expectations. Delivered on time with zero bugs.",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
  },
  {
    name: "Michael Roberts",
    role: "Founder, StartupHub",
    company: "StartupHub",
    text: "Exceptional work on our MVP. Alex brought creative solutions to technical challenges and maintained clear communication throughout. The final product was polished and performant.",
    avatar: "https://i.pravatar.cc/150?img=12",
    rating: 5,
  },
  {
    name: "Emily Watson",
    role: "Creative Director, DesignCo",
    company: "DesignCo",
    text: "Rare to find a developer who understands both design and engineering. Alex implemented our motion designs flawlessly and even suggested improvements that enhanced the user experience.",
    avatar: "https://i.pravatar.cc/150?img=9",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="section testimonials-section scroll-section"
    >
      <div className="section-header">
        <div>
          <p className="tag">Client Feedback</p>
          <h2>Trusted by teams worldwide.</h2>
          <p className="subtitle">
            Real feedback from real projects. Every collaboration is a
            partnership built on delivery, communication, and craft.
          </p>
        </div>
      </div>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-header">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="testimonial-avatar"
              />
              <div>
                <h4>{testimonial.name}</h4>
                <p className="testimonial-role">{testimonial.role}</p>
              </div>
            </div>
            <div className="testimonial-rating">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="star">
                  ★
                </span>
              ))}
            </div>
            <p className="testimonial-text">{testimonial.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
