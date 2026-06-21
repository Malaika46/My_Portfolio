import { config } from "../config";
import "./MyWork.css";

const MyWork = () => {
  return (
    <div className="mw-page">
      {/* Back button */}
      <a href="/" className="mw-back" data-cursor="disable">
        ← Back to Home
      </a>

      {/* Header */}
      <div className="mw-hero">
        <p className="mw-hero-tag">Portfolio</p>
        <h1 className="mw-hero-title">
          All <span>Works</span>
        </h1>
        <p className="mw-hero-sub">
          A complete collection of projects I've built — from full-stack platforms to interactive web apps.
        </p>
      </div>

      {/* Grid */}
      <div className="mw-grid">
        {config.projects.map((project, index) => (
          <div className="mw-card" key={project.id}>
            <div className="mw-card-num">0{index + 1}</div>
            <div className="mw-card-img">
              <img src={project.image} alt={project.title} />
              <div className="mw-card-overlay" />
            </div>
            <div className="mw-card-body">
              <span className="mw-card-badge">{project.category}</span>
              <h3 className="mw-card-title">{project.title}</h3>
              <p className="mw-card-desc">{project.description}</p>
              <div className="mw-card-footer">
                <p className="mw-card-tech">{project.technologies}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mw-footer">
        <p>Want to collaborate on something cool?</p>
        <a href="/#contact" className="mw-footer-btn" data-cursor="disable">
          Get in Touch →
        </a>
      </div>
    </div>
  );
};

export default MyWork;
