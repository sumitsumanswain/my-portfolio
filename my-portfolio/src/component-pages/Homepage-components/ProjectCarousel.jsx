
import { useEffect, useState } from "react";

import amazonClone from "../../assets/images/Amazone-clone.png";
import calculator from "../../assets/images/calculator.png";
import chatBot from "../../assets/images/chat-bot-clone.png";
import rockPaperScissors from "../../assets/images/Rock Paper Scissors Dashboard.png";
import youtubeClone from "../../assets/images/youtube-clone.png";

import "./ProjectCarousel.css";

const defaultProjects = [
  { title: "Amazon clone", image: amazonClone },
  { title: "Calculator", image: calculator },
  { title: "AI chat bot", image: chatBot },
  { title: "Rock paper scissors", image: rockPaperScissors },
  { title: "YouTube clone", image: youtubeClone },
];

export default function ProjectCarousel({ projects = defaultProjects }) {
  // Duplicate projects for continuous scrolling
  const scrollingProjects = [...projects, ...projects];

  // Store selected image index
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isPreviewOpen = selectedIndex !== null;

  // Open image preview
  const openPreview = (index) => {
    setSelectedIndex(index % projects.length);
  };

  // Close image preview
  const closePreview = () => {
    setSelectedIndex(null);
  };

  // Show previous image
  const showPrevious = (e) => {
    e.stopPropagation();

    setSelectedIndex((prev) =>
      (prev - 1 + projects.length) % projects.length
    );
  };

  // Show next image
  const showNext = (e) => {
    e.stopPropagation();

    setSelectedIndex((prev) =>
      (prev + 1) % projects.length
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isPreviewOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      }

      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          (prev - 1 + projects.length) % projects.length
        );
      }

      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          (prev + 1) % projects.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPreviewOpen, projects.length]);

  return (
    <>
      {/* PROJECT CAROUSEL */}
      <section
        className={`project-carousel ${
          isPreviewOpen ? "project-carousel--preview-open" : ""
        }`}
        aria-label="Featured projects"
      >
        {/* Project Overview Label */}
        <div className="project-carousel__callout" aria-hidden="true">
          <span>Project Overview</span>
          <span className="project-carousel__callout-arrow">→</span>
        </div>

        {/* Scrolling Images */}
        <div className="project-carousel__viewport">
          <div className="project-carousel__track">
            {scrollingProjects.map((project, index) => (
              <button
                type="button"
                className="project-carousel__card"
                key={`${project.title}-${index}`}
                onClick={() => openPreview(index)}
                aria-label={`View ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                />

                <span>{project.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE PREVIEW / LIGHTBOX */}
      
      {isPreviewOpen && (
        <div
          className="project-lightbox"
          onClick={(e) => {
            // Close only when the actual background is clicked
            if (e.target === e.currentTarget) {
              closePreview();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
        >
          {/* CLOSE BUTTON */}
          <button
            type="button"
            className="project-lightbox__close glass-button"
            onClick={closePreview}
            aria-label="Close preview"
          >
            ×
          </button>

          {/* LEFT BUTTON */}
          <button
            type="button"
            className="project-lightbox__nav project-lightbox__prev glass-button"
            onClick={showPrevious}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          {/* IMAGE CONTAINER */}
          <div className="project-lightbox__content">
            <img
              key={selectedIndex}
              src={projects[selectedIndex].image}
              alt={projects[selectedIndex].title}
              onClick={(e) => e.stopPropagation()}
            />

            <div className="project-lightbox__caption">
              <span className="project-lightbox__title">
                {projects[selectedIndex].title}
              </span>

              <span className="project-lightbox__counter">
                {selectedIndex + 1} / {projects.length}
              </span>
            </div>
          </div>

          {/* RIGHT BUTTON */}
          <button
            type="button"
            className="project-lightbox__nav project-lightbox__next glass-button"
            onClick={showNext}
            aria-label="Next image"
          >
            &#10095;
          </button>
        </div>
      )}

    </>
  );
}
