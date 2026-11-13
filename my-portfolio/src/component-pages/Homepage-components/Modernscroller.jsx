
import { useEffect, useState } from "react";
import "./Modrnscroller.css";

export default function ModernScroller({
  sections = ["home", "Services", "contact"],
  position = "right",
  onNavigate,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActiveSection = () => {
      const middle = window.innerHeight / 2;

      const index = sections.findIndex((id) => {
        const element = document.getElementById(id);
        if (!element) return false;

        const rect = element.getBoundingClientRect();

        return rect.top <= middle && rect.bottom >= middle;
      });

      if (index !== -1) {
        setActiveIndex(index);
      }
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [sections]);

  const scrollToSection = (index) => {
    const element = document.getElementById(sections[index]);

    if (!element) return;

    setActiveIndex(index);

    if (onNavigate) {
      onNavigate(sections[index]);
    } else {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div
      className={`modern-scroller ${position}`}
      aria-label="Page navigation"
    >
      <button
        className="scroller-arrow"
        onClick={() =>
          scrollToSection(Math.max(0, activeIndex - 1))
        }
        disabled={activeIndex === 0}
        aria-label="Previous section"
      >
        ↑
      </button>

      <div className="scroller-track">
        {sections.map((section, index) => (
          <button
            key={section}
            className={`scroller-dot ${
              activeIndex === index ? "active" : ""
            }`}
            onClick={() => scrollToSection(index)}
            aria-label={`Go to ${section}`}
            aria-current={
              activeIndex === index ? "location" : undefined
            }
          />
        ))}
      </div>

      <button
        className="scroller-arrow"
        onClick={() =>
          scrollToSection(
            Math.min(sections.length - 1, activeIndex + 1)
          )
        }
        disabled={activeIndex === sections.length - 1}
        aria-label="Next section"
      >
        ↓
      </button>

      <span className="scroller-count">
        {String(activeIndex + 1).padStart(2, "0")}/
        {String(sections.length).padStart(2, "0")}
      </span>
    </div>
  );
}
