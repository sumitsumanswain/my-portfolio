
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
  const [homeScrollEnabled, setHomeScrollEnabled] = useState(
    () => window.location.hash !== "" && window.location.hash !== "#home"
  );

  const [activeHash, setActiveHash] = useState(
    () => window.location.hash || "#home"
  );

  // Lock scrolling until the user clicks Scroll Down
  useEffect(() => {
    document.body.style.overflow = homeScrollEnabled ? "" : "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [homeScrollEnabled]);

  // Detect active section
  useEffect(() => {
    function updateActiveSection() {
      const viewportMiddle = window.innerHeight / 2;

      const sections = ["home", "Services", "contact"]
        .map((id) => document.getElementById(id))
        .filter(Boolean);

      const visibleSection = sections.find((section) => {
        const bounds = section.getBoundingClientRect();

        return (
          bounds.top <= viewportMiddle &&
          bounds.bottom >= viewportMiddle
        );
      });

      if (visibleSection) {
        setActiveHash(`#${visibleSection.id}`);
      }
    }

    function handleHashChange() {
      const hash = window.location.hash || "#home";

      setActiveHash(hash);

      if (hash !== "#home") {
        setHomeScrollEnabled(true);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth > 750) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Scroll down button action
  function handleScrollDown() {
    setHomeScrollEnabled(true);
    setActiveHash("#Services");

    document.getElementById("Services")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <>
      <header className="site-header">
        {activeHash === "#home" && (
          <a className="brand" href="#home">
            Sumitdev.
          </a>
        )}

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
              onClick={() => {
                setActiveHash(href);
                setHomeScrollEnabled(true);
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

      <section className="hero" id="home">
        <div className="hero-visual" aria-hidden="true">
          <img src={heroDeveloper} alt="" />
        </div>

        <ProjectCarousel />

        <ScrollDownButton onClick={handleScrollDown} />

        {children}

        <HomepageBackground />
      </section>

      <ServicePage />
    </>
  );
}

export default HomePage;
