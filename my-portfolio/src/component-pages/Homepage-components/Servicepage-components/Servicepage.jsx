
import { useEffect, useState } from "react";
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

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelectedService(null);
      }
    }

    if (selectedService) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedService]);

  return (
    <section className="services-section" id="Services">
      <div className="services-container">
        <div className="services-heading">
          <span>MY</span>{" "}
          <span className="services-heading-highlight">Services</span>
          <p>
            What I can do for you
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.id}>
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
                onClick={() => setSelectedService(service)}
              >
                Read More
                <span aria-hidden="true"> →</span>
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedService && (
        <div
          className="service-modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedService(null);
            }
          }}
        >
          <div
            className="service-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <button
              className="service-modal-close"
              type="button"
              aria-label="Close service details"
              onClick={() => setSelectedService(null)}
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

            <p className="service-modal-description">
              {selectedService.details}
            </p>

            <h3>What I Offer</h3>

            <ul className="service-features">
              {selectedService.features.map((feature) => (
                <li key={feature}>
                  <span className="feature-check">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className="service-button modal-done-button"
              type="button"
              onClick={() => setSelectedService(null)}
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
