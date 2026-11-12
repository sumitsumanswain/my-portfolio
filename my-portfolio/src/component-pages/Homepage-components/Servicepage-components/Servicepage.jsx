
import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import "./Servicepage.css";

const services = [
  {
    id: 1,
    icon: "</>",
    title: "Web Development",
    description:
      "Modern, responsive and high-performance websites designed to grow your business.",
    details:
      "I create responsive, fast, and user-friendly websites using modern web technologies. From landing pages to complete web applications, every project is built with performance, accessibility, and clean design in mind.",
    features: [
      "Responsive Website Development",
      "React.js Development",
      "Frontend Development",
      "Website Optimization",
      "Cross-browser Compatibility",
      "Modern UI Implementation",
    ],
  },
  {
    id: 2,
    icon: "✎",
    title: "UI/UX Design",
    description:
      "Beautiful and intuitive interfaces focused on creating the best user experience.",
    details:
      "I design attractive and easy-to-use digital experiences. My design process focuses on understanding users, creating wireframes, developing prototypes, and delivering polished interfaces.",
    features: [
      "User Interface Design",
      "User Experience Design",
      "Wireframing",
      "Interactive Prototyping",
      "Mobile App Design",
      "Usability Testing",
    ],
  },
  {
    id: 3,
    icon: "▯",
    title: "App Design",
    description:
      "Creative mobile application designs with seamless navigation and modern experiences.",
    details:
      "I design modern mobile application experiences with clean layouts, intuitive navigation, and consistent design systems. Every screen is designed to make the app simple and enjoyable to use.",
    features: [
      "Mobile App UI Design",
      "App Wireframing",
      "App Prototyping",
      "Responsive Layouts",
      "Design Systems",
      "User-friendly Navigation",
    ],
  },
];

function ServicePage() {
  const [selectedService, setSelectedService] = useState(null);

  // Update state with native browser View Transition.
  // Falls back to a normal React update when unsupported.
  const updateWithTransition = useCallback((callback) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !document.startViewTransition ||
      reducedMotion
    ) {
      callback();
      return;
    }

    document.startViewTransition(() => {
      flushSync(callback);
    });
  }, []);

  // Open and close modal using the same transition.
  const openService = useCallback((service) => {
    updateWithTransition(() => {
      setSelectedService(service);
    });
  }, [updateWithTransition]);

  const closeService = useCallback(() => {
    updateWithTransition(() => {
      setSelectedService(null);
    });
  }, [updateWithTransition]);

  // Lock background scrolling while modal is open.
  useEffect(() => {
    if (!selectedService) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    function handleEscape(event) {
      if (event.key === "Escape") {
        closeService();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedService, closeService]);

  return (
    <section className="services-section" id="Services">
      <div className="services-container">

        {/* Services Heading */}
        <div className="services-heading">
          <span>MY</span>{" "}
          <span className="services-heading-highlight">
            Services
          </span>

          <p>What I can do for you</p>
        </div>

        {/* Services Cards */}
        <div className="services-grid">
          {services.map((service) => (
            <article
              className="service-card"
              key={service.id}
            >
              <div className="service-icon">
                {service.icon}
              </div>

              <h2>{service.title}</h2>

              <p className="service-description">
                {service.description}
              </p>

              <button
                className="service-button"
                type="button"
                onClick={() => openService(service)}
              >
                Read More
                <span aria-hidden="true"> →</span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          className="service-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeService();
            }
          }}
        >
          <div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            aria-describedby="service-modal-description"
          >
            <button
              className="service-modal-close"
              type="button"
              aria-label="Close service details"
              onClick={closeService}
            >
              ×
            </button>

            <div className="service-modal-icon">
              {selectedService.icon}
            </div>

            <span className="service-modal-label">
              MY SERVICES
            </span>

            <h2 id="service-modal-title">
              {selectedService.title}
            </h2>

            <p
              className="service-modal-description"
              id="service-modal-description"
            >
              {selectedService.details}
            </p>

            <h3>What I Offer</h3>

            <ul className="service-features">
              {selectedService.features.map((feature) => (
                <li key={feature}>
                  <span className="feature-check">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className="service-button modal-done-button"
              type="button"
              onClick={closeService}
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default ServicePage;
