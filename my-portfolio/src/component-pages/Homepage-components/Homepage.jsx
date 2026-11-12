
import { useEffect, useState } from "react";
import "./background.css";
import "./navigation.css";

import ServicePage from "./Servicepage-components/Servicepage.jsx";
import ScrollDownButton from "./Scrolldownbutton.jsx";
import HomepageBackground from "./background.jsx";
import ProjectCarousel from "./ProjectCarousel.jsx";
import menuIcon from "../../assets/images/icons/menu-icon.svg";
import heroDeveloper from "../../assets/images/hero-developer.png";

function HomePage({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(
    () => window.location.hash || "#home"
  );

  useEffect(() => {
    function updateActiveLink() {
      setActiveHash(window.location.hash || "#home");
    }

    function updateActiveSection() {
      const viewportMiddle = window.innerHeight / 2;
      const sections = ["home", "Services"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const visibleSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= viewportMiddle && bounds.bottom >= viewportMiddle;
      });

      if (visibleSection) {
        setActiveHash(`#${visibleSection.id}`);
      }
    }

    function handleResponsiveNavigation(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        setMenuOpen(false);
      }

      if (event.type === "resize" && window.innerWidth > 750) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("hashchange", updateActiveLink);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("keydown", handleResponsiveNavigation);
    window.addEventListener("resize", handleResponsiveNavigation);
    updateActiveSection();

    return () => {
      window.removeEventListener("hashchange", updateActiveLink);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("keydown", handleResponsiveNavigation);
      window.removeEventListener("resize", handleResponsiveNavigation);
    };
  }, []);

  return (
    <>
      <section className="hero" id="home">
        <header className="site-header">
          <a className="brand" href="#home">
            Sumitdev.
          </a>

          <nav
            className={`site-nav ${menuOpen ? "is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {[
              ["#home", "HOME"],
              ["#Services", "SERVICES"],
              ["#contact", "CONTACT"],
            ].map(([href, label]) => (
              <a
                key={href}
                className={activeHash === href ? "active" : ""}
                href={href}
                aria-current={activeHash === href ? "page" : undefined}
                onClick={() => {
                  setActiveHash(href);
                  setMenuOpen(false);
                }}
              >
                <span>{label}</span>
              </a>
            ))}
          </nav>

          <button
            className="menu-toggle"
            type="button"
            aria-controls="main-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <img className="menu-icon" src={menuIcon} alt="" />
          </button>
        </header>

        <div className="hero-visual" aria-hidden="true">
          <img src={heroDeveloper} alt="" />
        </div>

        <ProjectCarousel />
        <ScrollDownButton />
        {children}
        <HomepageBackground />
      </section>

      {/* Services Section */}
      <ServicePage />
    </>
  );
}

export default HomePage;
