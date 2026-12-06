
import { useEffect, useState } from "react";
import AboutPopup from "./Aboutpopup";
import "./Heroleftsection.css";
import "./About.css";

const roles = ["Frontend Developer.", "& AI Prompt Engineer"];

export default function HeroLeftSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 45 : 90;

    if (!isDeleting && displayText === currentRole) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);

      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayText === "") {
      const timeout = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length);
        setIsDeleting(false);
      }, 300);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setDisplayText(
        isDeleting
          ? currentRole.substring(0, displayText.length - 1)
          : currentRole.substring(0, displayText.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <>
      <section className="hero-left">
        <p className="hero-intro">
          <span className="blinking-dot"></span>
          HELLO, I'M
        </p>

        <h1 className="hero-name">SUMIT SMAN SWAIN</h1>

        <h2 className="hero-role">
          <span className="gradient-text">{displayText}</span>
          <span className="typing-cursor">|</span>
        </h2>

        <p className="hero-description">
          Creating modern, responsive & beautiful Web Designing experiences.
        </p>

        <div className="hero-actions">
          <a
            href="/Sumit_Suman_Swain_CV.pdf"
            download="Sumit_Suman_Swain_CV.pdf"
            className="download-btn"
          >
            Download CV <span>↗</span>
          </a>

          <button
            type="button"
            className="about-btn"
            onClick={() => setIsAboutOpen(true)}
          >
            ABOUT
          </button>
        </div>
      </section>

      <AboutPopup
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />
    </>
  );
}
