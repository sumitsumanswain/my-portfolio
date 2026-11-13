
import { useEffect, useRef, useState } from "react";

import "./background.css";
import "./navigation.css";

import ModernScroller from "./Modernscroller.jsx";
import ScrollDownButton from "./Scrolldownbutton.jsx";
import HomepageBackground from "./background.jsx";
import ProjectCarousel from "./ProjectCarousel.jsx";

import menuIcon from "../../assets/images/icons/menu-icon.svg";
import heroDeveloper from "../../assets/images/hero-developer.png";

function HomePage({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const [homeScrollEnabled, setHomeScrollEnabled] = useState(
    () =>
      window.location.hash !== "" &&
      window.location.hash !== "#home"
  );

  const [activeHash, setActiveHash] = useState(
    () => window.location.hash || "#home"
  );

  const [isScrolling, setIsScrolling] = useState(false);

  const scrollingRef = useRef(false);

  // HOMEPAGE SCROLL LOCK
  useEffect(() => {
    document.documentElement.classList.toggle(
      "homepage-scroll-locked",
      !homeScrollEnabled
    );

    return () => {
      document.documentElement.classList.remove(
        "homepage-scroll-locked"
      );
    };
  }, [homeScrollEnabled]);

  // ACTIVE SECTION DETECTION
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

  // COMMON SMOOTH SCROLL FUNCTION
  function scrollToTarget(target) {
    if (!target) return;

    setHomeScrollEnabled(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    });
  }

  // SCROLL DOWN BUTTON ACTION
  function handleScrollDown() {
    if (scrollingRef.current) return;

    const services = document.getElementById("Services");

    if (!services) {
      console.error('Services section id="Services" not found.');
      return;
    }

    scrollingRef.current = true;
    setIsScrolling(true);

    setActiveHash("#Services");
    setMenuOpen(false);
    setHomeScrollEnabled(true);

    let stopTimer;
    let fallbackTimer;
    let finished = false;

    function finishScrolling() {
      if (finished) return;

      finished = true;

      clearTimeout(stopTimer);
      clearTimeout(fallbackTimer);

      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scrollend", finishScrolling);

      scrollingRef.current = false;
      setIsScrolling(false);
    }

    function handleScroll() {
      clearTimeout(stopTimer);

      stopTimer = window.setTimeout(() => {
        finishScrolling();
      }, 200);
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    document.addEventListener("scrollend", finishScrolling, {
      once: true,
    });

    fallbackTimer = window.setTimeout(() => {
      finishScrolling();
    }, 12000);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        services.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        if (
          Math.abs(services.getBoundingClientRect().top) < 3
        ) {
          finishScrolling();
        }
      });
    });
  }

  // MODERN SCROLLER NAVIGATION
  function handleScrollerNavigation(sectionId) {
    const target = document.getElementById(sectionId);

    if (!target) {
      console.error(`Section with id="${sectionId}" not found.`);
      return;
    }

    setHomeScrollEnabled(true);
    setActiveHash(`#${sectionId}`);
    setMenuOpen(false);

    scrollToTarget(target);
  }

  return (
    <>
      {/* HEADER */}
      <header className="site-header">

        {activeHash === "#home" && (
          <a className="brand" href="#home">
            Sumitdev.
          </a>
        )}

        {/* NAVIGATION */}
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

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <img
            className="menu-icon"
            src={menuIcon}
            alt=""
          />
        </button>
      </header>

      {/* MODERN CUSTOM SCROLLER */}
      <ModernScroller
        sections={["home", "Services", "contact"]}
        position="right"
        onNavigate={handleScrollerNavigation}
      />

      {/* HERO SECTION */}
      <section className="hero" id="home">

        <div className="hero-visual" aria-hidden="true">
          <img src={heroDeveloper} alt="" />
        </div>

        <ProjectCarousel />

        {/* SCROLL DOWN BUTTON */}
        <ScrollDownButton
          onClick={handleScrollDown}
          isLocked={isScrolling}
        />

        {children}

        <HomepageBackground />

      </section>
    </>
  );
}

export default HomePage;
