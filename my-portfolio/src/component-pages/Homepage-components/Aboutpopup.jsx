
import { useEffect } from "react";
import "./Aboutpopup.css";

const technologies = [
  "HTML",
  "JavaScript",
  "CSS",
  "React.js",
  "Tailwind CSS",
  "AI Prompt",
  "Figma Design",
  "Git",
  "GitHub",
  "Deployment-AWS",
];

const skills = [
  {
    name: "React.js",
    icon: "react/react-original.svg",
  },
  {
    name: "JavaScript",
    icon: "javascript/javascript-original.svg",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss/tailwindcss-original.svg",
  },
  {
    name: "C++",
    icon: "cplusplus/cplusplus-original.svg",
  },
];

export default function AboutPopup({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="about-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="about-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-heading"
      >
        {/* Close Button */}
        <button
          className="about-close"
          onClick={onClose}
          aria-label="Close About popup"
        >
          ×
        </button>

        <div className="about-content">

          {/* Left Section */}
          <div className="about-left">

            <h2 id="about-heading" className="about-heading">
              ABOUT ME
            </h2>

            <p className="about-description">
              I help business owners and busy web developers to
              design & develop creative websites that fit their
              vision and attract visitors to stay forever.
              Technologies and tools that I use to create such
              awesome websites.
            </p>

            {/* Technology Tags */}
            <div className="technology-tags">
              {technologies.map((tech) => (
                <span
                  className="tech-tag"
                  key={tech}
                  data-tooltip={tech}
                  title={tech}
                >
                  #{tech}
                </span>
              ))}
            </div>

            {/* Frontend Skills */}
            <h2 className="frontend-heading">
              FRONTEND DEVELOPER
            </h2>

            <div className="frontend-skills">
              {skills.map((skill) => (
                <div
                  className="skill-item"
                  key={skill.name}
                  data-tooltip={skill.name}
                  title={skill.name}
                >
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}`}
                    alt={`${skill.name} logo`}
                  />

                  <span>{skill.name}</span>
                </div>
              ))}
            </div>

          </div>

          {/* Right Illustration */}
          <div className="about-right">
            <div className="about-glow"></div>

            <div className="about-illustration">
              <div className="code-window">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="code-icon">
                  &lt;/&gt;
                </div>
              </div>

              <div className="developer-card">
                <div className="developer-avatar">👨‍💻</div>
                <h3>Creative Developer</h3>
                <p>Building Digital Experiences</p>
                <div className="developer-status">
                  <span></span> Available for projects
                </div>
              </div>

              <div className="floating-code">&lt;code /&gt;</div>
              <div className="floating-star">✦</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
