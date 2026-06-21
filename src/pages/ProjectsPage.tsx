import { config } from "../config";
import "./ProjectsPage.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const ProjectsPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pp-container">
      <div className="pp-nav">
        <button onClick={() => navigate("/")} className="pp-back-btn">
          <span>←</span> Back to Home
        </button>
      </div>

      <header className="pp-header">
        <h1 className="pp-title">
          My <span>Works</span>
        </h1>
        <p className="pp-subtitle">
          A showcase of my journey, featuring web applications, beautiful interfaces, and full-stack solutions.
        </p>
      </header>

      <div className="pp-grid">
        {config.projects.map((project, index) => {
          const content = (
            <>
              <div className="pp-card-image-wrapper">
                <img src={project.image} alt={project.title} className="pp-card-image" />
                <div className="pp-card-overlay">
                  <span className="pp-view-btn">View Live Project</span>
                </div>
              </div>
              <div className="pp-card-content">
                <div className="pp-card-category">{project.category}</div>
                <h3 className="pp-card-title">{project.title}</h3>
                <p className="pp-card-desc">{project.description || project.technologies}</p>
                <div className="pp-card-tech">
                  {project.technologies}
                </div>
              </div>
            </>
          );

          return project.link ? (
            <a 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="pp-card" 
              key={project.id || index}
              style={{ display: "block", textDecoration: "none", color: "inherit" }}
            >
              {content}
            </a>
          ) : (
            <div className="pp-card" key={project.id || index}>
              {content}
            </div>
          );
        })}
      </div>
      
      <footer className="pp-footer">
        <h2>Ready to start your next project?</h2>
        <button onClick={() => navigate("/")} className="pp-contact-btn">
          Let's Talk
        </button>
      </footer>
    </div>
  );
};

export default ProjectsPage;
