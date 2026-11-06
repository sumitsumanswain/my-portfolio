
export function initNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (!menuToggle || !siteNav) return;

  // Set active navbar link
  function setActiveLink(activeLink) {
    siteNav.querySelectorAll("a").forEach((link) => {
      const isActive = link === activeLink;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Open and close mobile menu
  function toggleMenu() {
    const isOpen =
      menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Open menu" : "Close menu"
    );

    siteNav.classList.toggle("is-open", !isOpen);
  }

  // Close mobile menu
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    siteNav.classList.remove("is-open");
  }

  // Menu button click
  menuToggle.addEventListener("click", toggleMenu);

  // Navbar link click
  siteNav.addEventListener("click", (event) => {
    const link =
      event.target instanceof Element
        ? event.target.closest("a")
        : null;

    if (!link || !siteNav.contains(link)) return;

    setActiveLink(link);
    closeMenu();
  });

  // Detect active link from URL hash
  function updateActiveLink() {
    const currentHash = window.location.hash;

    const currentLink = [
      ...siteNav.querySelectorAll("a"),
    ].find((link) => {
      return (
        link.hash &&
        link.hash === currentHash &&
        link.origin === window.location.origin &&
        link.pathname === window.location.pathname
      );
    });

    if (currentLink) {
      setActiveLink(currentLink);
    }
  }

  window.addEventListener("hashchange", updateActiveLink);
  updateActiveLink();

  // Cleanup event listeners
  return () => {
    menuToggle.removeEventListener("click", toggleMenu);
    siteNav.removeEventListener("click", handleLinkClick);
    window.removeEventListener("hashchange", updateActiveLink);
  };
}
