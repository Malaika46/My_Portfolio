import { useEffect, useRef } from "react";
import "./styles/About.css";
import { config } from "../config";

const About = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => { });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-video-container">
        <video
          ref={videoRef}
          src="/video/part2.webm"
          loop
          muted
          playsInline
          className="about-video"
        />
      </div>
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <p className="para">
          {config.about.description}
        </p>
        
        <div className="about-stats">
          <div className="stat-box">
            <h4>2+</h4>
            <span>Years of<br/>Experience</span>
          </div>
          <div className="stat-box">
            <h4>10+</h4>
            <span>Projects<br/>Completed</span>
          </div>
          <div className="stat-box">
            <h4>15+</h4>
            <span>Technologies<br/>Mastered</span>
          </div>
        </div>

        <div className="about-actions">
          <a data-href="#contact" href="#contact" className="about-btn primary">Let's Talk</a>
          <a href="/Malaika_Muneer_Resume.pdf" target="_blank" rel="noopener noreferrer" className="about-btn secondary">Download Resume</a>
        </div>
      </div>
    </div>
  );
};

export default About;
