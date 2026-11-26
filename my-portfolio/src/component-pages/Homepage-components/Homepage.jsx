import { useCallback, useEffect, useRef, useState } from "react";

import "./background.css";
import "./navigation.css";

import ModernScroller from "./Modernscroller.jsx";
import ScrollDownButton from "./Scrolldownbutton.jsx";
import HomepageBackground from "./background.jsx";
import ProjectCarousel from "./ProjectCarousel.jsx";

import menuIcon from "../../assets/images/icons/menu-icon.svg";
import heroDeveloper from "../../assets/images/hero-developer.png";

const SECTION_IDS = ["home", "Services", "contact"];
const SCROLL_KEYS = new Set([
  " ",
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
]);

function getSectionIdFromHash() {
  const hash = window.location.hash.replace("#", "");

  return SECTION_IDS.includes(hash) ? hash : "home";
}

function isEditableTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

function HomePage({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [homeScrollEnabled, setHomeScrollEnabled] = useState(
    () => getSectionIdFromHash() !== "home"
  );
  const [activeHash, setActiveHash] = useState(
    () => `#${getSectionIdFromHash()}`
  );
  const [isScrolling, setIsScrolling] = useState(false);
  const [showMenuButton, setShowMenuButton] = useState(
    () => getSectionIdFromHash() === "home" && window.scrollY <= 2
  );

  const scrollingRef = useRef(false);
  const scrollCleanupRef = useRef(null);

  const updateActiveHash = useCallback((sectionId) => {
    const nextHash = `#${sectionId}`;

    setActiveHash((currentHash) =>
      currentHash === nextHash ? currentHash : nextHash
    );
  }, []);

  const updateUrlHash = useCallback((sectionId) => {
    const nextHash = `#${sectionId}`;

    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextHash);
    }
  }, []);

  const finishScrolling = useCallback(() => {
    scrollCleanupRef.current?.();
    scrollCleanupRef.current = null;
    scrollingRef.current = false;
    setIsScrolling(false);
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      const target = document.getElementById(sectionId);

      if (!target) {
        console.error(`Section with id="${sectionId}" not found.`);
        return false;
      }

      if (scrollingRef.current) return false;

      scrollingRef.current = true;
      setIsScrolling(true);
      setMenuOpen(false);
      setHomeScrollEnabled(true);
      updateActiveHash(sectionId);
      updateUrlHash(sectionId);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const finish = () => {
        finishScrolling();

        if (sectionId === "home" && window.scrollY <= 2) {
          setHomeScrollEnabled(false);
          updateActiveHash("home");
          updateUrlHash("home");
        }
      };

      if (reducedMotion) {
        target.scrollIntoView({ block: "start" });
        finish();
        return true;
      }

      let fallbackTimer;
      let stopTimer;
      let settled = false;

      const cleanup = () => {
        if (settled) return;

        settled = true;
        window.clearTimeout(fallbackTimer);
        window.clearTimeout(stopTimer);
        window.removeEventListener("scroll", handleScroll);
        document.removeEventListener("scrollend", handleScrollEnd);
      };

      const complete = () => {
        cleanup();
        finish();
      };

      const handleScroll = () => {
        window.clearTimeout(stopTimer);
        stopTimer = window.setTimeout(() => {
          // Smooth scrolling can be interrupted by a wheel, touch, or
          // trackpad gesture. Treat a quiet scroll stream as completion so
          // the navigation lock can never remain stuck.
          complete();
        }, 120);
      };

      const handleScrollEnd = () => complete();

      scrollCleanupRef.current = cleanup;
      window.addEventListener("scroll", handleScroll, {
        passive: true,
      });

      if ("onscrollend" in document) {
        document.addEventListener("scrollend", handleScrollEnd, {
          once: true,
        });
      }

      fallbackTimer = window.setTimeout(complete, 12000);

      requestAnimationFrame(() => {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        if (Math.abs(target.getBoundingClientRect().top) <= 3) {
          complete();
        }
      });

      return true;
    },
    [finishScrolling, updateActiveHash, updateUrlHash]
  );

  // Lock wheel, touch, and keyboard scrolling while the hero is locked.
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const isLocked = !homeScrollEnabled;

    root.classList.toggle("homepage-scroll-locked", isLocked);
    body.classList.toggle("homepage-scroll-locked", isLocked);

    if (!isLocked) {
      return () => {
        root.classList.remove("homepage-scroll-locked");
        body.classList.remove("homepage-scroll-locked");
      };
    }

    const preventWheelAndTouch = (event) => event.preventDefault();
    const preventKeyboardScroll = (event) => {
      if (
        SCROLL_KEYS.has(event.key) &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
      }
    };

    window.addEventListener("wheel", preventWheelAndTouch, {
      passive: false,
    });
    window.addEventListener("touchmove", preventWheelAndTouch, {
      passive: false,
    });
    window.addEventListener("keydown", preventKeyboardScroll, {
      passive: false,
    });

    return () => {
      root.classList.remove("homepage-scroll-locked");
      body.classList.remove("homepage-scroll-locked");
      window.removeEventListener("wheel", preventWheelAndTouch);
      window.removeEventListener("touchmove", preventWheelAndTouch);
      window.removeEventListener("keydown", preventKeyboardScroll);
    };
  }, [homeScrollEnabled]);

  // Keep section state in sync and re-lock only after reaching the top.
  useEffect(() => {
    const updateFromScroll = () => {
      const viewportMiddle = window.innerHeight / 2;
      const visibleSection = SECTION_IDS.map((id) =>
        document.getElementById(id)
      )
        .filter(Boolean)
        .find((section) => {
          const bounds = section.getBoundingClientRect();

          return (
            bounds.top <= viewportMiddle &&
            bounds.bottom >= viewportMiddle
          );
        });

      if (!visibleSection) return;

      const sectionId = visibleSection.id;
      updateActiveHash(sectionId);
      setShowMenuButton(sectionId === "home" && window.scrollY <= 2);

      if (sectionId === "home" && window.scrollY <= 2) {
        setHomeScrollEnabled(false);
        updateUrlHash("home");
      } else if (sectionId !== "home") {
        setHomeScrollEnabled(true);
      }
    };

    const handleLocationChange = () => {
      const sectionId = getSectionIdFromHash();

      setHomeScrollEnabled(
        sectionId !== "home" || window.scrollY > 2
      );
      setShowMenuButton(sectionId === "home" && window.scrollY <= 2);
      updateActiveHash(sectionId);
    };

    window.addEventListener("scroll", updateFromScroll, {
      passive: true,
    });
    window.addEventListener("hashchange", handleLocationChange);
    window.addEventListener("popstate", handleLocationChange);
    updateFromScroll();

    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("hashchange", handleLocationChange);
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, [updateActiveHash, updateUrlHash]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    function handleResize() {
      if (window.innerWidth > 750) setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    return () => {
      scrollCleanupRef.current?.();
      scrollCleanupRef.current = null;
    };
  }, []);

  function handleSectionNavigation(event, sectionId) {
    event.preventDefault();
    scrollToSection(sectionId);
  }

  function handleScrollDown() {
    scrollToSection("Services");
  }

  return (
    <>
      <header className="site-header">
        {activeHash === "#home" && (
          <a
            className="brand"
            href="#home"
            onClick={(event) =>
              handleSectionNavigation(event, "home")
            }
          >
            Sumitdev.
          </a>
        )}

        <nav
          className={`site-nav ${menuOpen ? "is-open" : ""}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <button
            className="nav-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <span aria-hidden="true">&times;</span>
          </button>

          {[
            ["#home", "HOME"],
            ["#Services", "SERVICES"],
            ["#contact", "CONTACT"],
          ].map(([href, label]) => (
            <a
              key={href}
              className={activeHash === href ? "active" : ""}
              href={href}
              onClick={(event) =>
                handleSectionNavigation(event, href.slice(1))
              }
            >
              <span>{label}</span>
            </a>
          ))}
        </nav>

        <button
          className={`menu-toggle ${
            menuOpen || !showMenuButton ? "is-hidden" : ""
          }`}
          type="button"
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <img className="menu-icon" src={menuIcon} alt="" />
        </button>
      </header>

      <ModernScroller
        sections={SECTION_IDS}
        position="right"
        onNavigate={(sectionId) => scrollToSection(sectionId)}
      />

      <section className="hero" id="home">
        <div className="hero-visual" aria-hidden="true">
          <img src={heroDeveloper} alt="" />
        </div>

        <ProjectCarousel />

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
