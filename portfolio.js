(() => {
  const nav = document.getElementById("primary-nav");
  const toggle = document.getElementById("nav-toggle");

  if (nav && toggle) {
    const mobile = window.matchMedia("(max-width: 920px)");

    const syncNavigation = () => {
      toggle.hidden = !mobile.matches;
      if (!mobile.matches) {
        nav.hidden = false;
        toggle.setAttribute("aria-expanded", "false");
      } else {
        nav.hidden = toggle.getAttribute("aria-expanded") !== "true";
      }
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      toggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
      nav.hidden = expanded;
    });

    nav.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement && mobile.matches) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
        nav.hidden = true;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobile.matches && !nav.hidden) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
        nav.hidden = true;
        toggle.focus();
      }
    });

    mobile.addEventListener("change", syncNavigation);
    syncNavigation();
  }

  const sections = document.querySelectorAll("[data-nav-section]");
  const links = document.querySelectorAll("#primary-nav a[href^='#']");

  if ("IntersectionObserver" in window && sections.length && links.length) {
    const linkById = new Map(
      Array.from(links, (link) => [link.getAttribute("href").slice(1), link])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;

        links.forEach((link) => link.removeAttribute("aria-current"));
        const activeLink = linkById.get(visible.target.id);
        if (activeLink) activeLink.setAttribute("aria-current", "location");
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );

    sections.forEach((section) => observer.observe(section));
  }
})();
