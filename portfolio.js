(() => {
  // Use project-specific paths relative to Portfolio and provide descriptive alt text.
  const projectMedia = [
    { id: "spectral-x", images: [] },
    { id: "depth-ai", images: [] },
    { id: "autonomous-rover", images: [] },
    { id: "bodega", images: [] },
    { id: "invest-iq", images: [] },
    { id: "plant-disease", images: [] }
  ];
  const mediaByProject = new Map(projectMedia.map((project) => [project.id, project.images]));
  const activeCarousels = new Map();
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const carouselObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const state = activeCarousels.get(entry.target);
        if (state) {
          state.isVisible = entry.isIntersecting;
          state.syncTimer();
        }
      });
    }, { threshold: 0.1 })
    : null;

  const stopCarousel = (element, state) => {
    state.stopTimer();
    if (carouselObserver) carouselObserver.unobserve(element);
    state.abortController.abort();
    activeCarousels.delete(element);
  };

  const removalObserver = "MutationObserver" in window
    ? new MutationObserver((records) => {
      records.forEach((record) => {
        record.removedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          activeCarousels.forEach((state, element) => {
            if (node === element || node.contains(element)) stopCarousel(element, state);
          });
        });
      });
    })
    : null;

  if (removalObserver && document.body) {
    removalObserver.observe(document.body, { childList: true, subtree: true });
  }

  const initializeCarousel = (element, images) => {
    if (images.length === 0) return;

    const project = element.closest(".case-study");
    const title = project && project.querySelector("h3")
      ? project.querySelector("h3").textContent.trim()
      : "Project";

    if (!project || !title) {
      console.error(`Cannot initialize project carousel "${element.dataset.projectCarousel}": project title is missing.`);
      return;
    }

    element.setAttribute("aria-roledescription", "carousel");
    element.setAttribute("aria-label", `${title} images`);

    const stage = document.createElement("div");
    stage.className = "project-carousel-stage";
    const image = document.createElement("img");
    image.className = "project-carousel-image";
    image.id = `carousel-image-${element.dataset.projectCarousel}`;
    image.loading = "lazy";
    image.decoding = "async";
    image.hidden = true;
    const imageStatus = document.createElement("p");
    imageStatus.className = "project-carousel-image-status";
    imageStatus.setAttribute("role", "status");
    imageStatus.hidden = true;
    imageStatus.textContent = "This project image could not be loaded.";
    stage.append(image, imageStatus);

    const pagination = document.createElement("div");
    pagination.className = "project-carousel-pagination";
    pagination.setAttribute("aria-label", "Choose a project image");

    let currentIndex = 0;
    const multipleImages = images.length > 1;
    const dots = [];

    const updatePagination = () => {
      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    };

    const showImage = (index) => {
      currentIndex = (index + images.length) % images.length;
      const selectedImage = images[currentIndex];

      if (!selectedImage || typeof selectedImage.src !== "string" || selectedImage.src.startsWith("/")) {
        image.hidden = true;
        imageStatus.hidden = false;
        imageStatus.textContent = "Add a relative image path for this project.";
        console.error(`Invalid image path in the "${element.dataset.projectCarousel}" carousel.`);
        updatePagination();
        return;
      }

      let source;
      try {
        source = new URL(selectedImage.src, document.baseURI);
      } catch (error) {
        image.hidden = true;
        imageStatus.hidden = false;
        console.error(`Invalid image URL in the "${element.dataset.projectCarousel}" carousel.`, error);
        updatePagination();
        return;
      }

      if (source.origin !== window.location.origin) {
        image.hidden = true;
        imageStatus.hidden = false;
        imageStatus.textContent = "Use a local image file for this project.";
        console.error(`Project images must use local paths: "${selectedImage.src}".`);
        updatePagination();
        return;
      }

      image.classList.remove("is-visible");
      image.hidden = false;
      image.alt = selectedImage.alt || `${title}, image ${currentIndex + 1}`;
      imageStatus.hidden = true;
      image.onload = () => image.classList.add("is-visible");
      image.onerror = () => {
        image.hidden = true;
        imageStatus.hidden = false;
        console.error(`Unable to load project image "${selectedImage.src}".`);
      };
      image.src = source.href;

      if (image.complete && image.naturalWidth > 0) {
        requestAnimationFrame(() => image.classList.add("is-visible"));
      }
      updatePagination();
    };

    const makeControl = (direction) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `project-carousel-control project-carousel-control-${direction}`;
      button.setAttribute("aria-controls", image.id);
      button.setAttribute("aria-label", `${direction === "previous" ? "Previous" : "Next"} ${title} image`);
      button.textContent = direction === "previous" ? "←" : "→";
      stage.append(button);
      return button;
    };

    let timer = null;
    const abortController = new AbortController();
    const state = {
      abortController,
      isVisible: !carouselObserver,
      isHovered: false,
      isFocused: false,
      isTouching: false,
      stopTimer: () => {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
      },
      syncTimer: () => {
        const shouldRun = multipleImages
          && state.isVisible
          && !document.hidden
          && !reducedMotion.matches
          && !state.isHovered
          && !state.isFocused
          && !state.isTouching;

        if (shouldRun && timer === null) {
          timer = window.setInterval(() => showImage(currentIndex + 1), 2000);
        } else if (!shouldRun) {
          state.stopTimer();
        }
      }
    };

    if (multipleImages) {
      const previous = makeControl("previous");
      const next = makeControl("next");
      previous.addEventListener("click", () => showImage(currentIndex - 1), { signal: abortController.signal });
      next.addEventListener("click", () => showImage(currentIndex + 1), { signal: abortController.signal });

      images.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "project-carousel-dot";
        dot.setAttribute("aria-label", `Show ${title} image ${index + 1} of ${images.length}`);
        dot.setAttribute("aria-controls", image.id);
        dot.addEventListener("click", () => showImage(index), { signal: abortController.signal });
        dots.push(dot);
        pagination.append(dot);
      });

      element.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "touch") state.isHovered = true;
        state.syncTimer();
      }, { signal: abortController.signal });
      element.addEventListener("pointerleave", (event) => {
        if (event.pointerType !== "touch") state.isHovered = false;
        state.syncTimer();
      }, { signal: abortController.signal });
      element.addEventListener("focusin", () => {
        state.isFocused = true;
        state.syncTimer();
      }, { signal: abortController.signal });
      element.addEventListener("focusout", (event) => {
        if (!element.contains(event.relatedTarget)) state.isFocused = false;
        state.syncTimer();
      }, { signal: abortController.signal });

      let touchStart = null;
      stage.addEventListener("touchstart", (event) => {
        if (event.touches.length !== 1) return;
        touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
        state.isTouching = true;
        state.syncTimer();
      }, { passive: true, signal: abortController.signal });
      stage.addEventListener("touchend", (event) => {
        const start = touchStart;
        touchStart = null;
        state.isTouching = false;
        const touch = event.changedTouches[0];
        if (start && event.changedTouches.length === 1 && touch) {
          const deltaX = touch.clientX - start.x;
          const deltaY = touch.clientY - start.y;
          if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
            showImage(currentIndex + (deltaX < 0 ? 1 : -1));
          }
        }
        state.syncTimer();
      }, { passive: true, signal: abortController.signal });
      stage.addEventListener("touchcancel", () => {
        touchStart = null;
        state.isTouching = false;
        state.syncTimer();
      }, { passive: true, signal: abortController.signal });
    }

    element.replaceChildren(stage);
    if (multipleImages) element.append(pagination);

    showImage(0);
    if (multipleImages) {
      activeCarousels.set(element, state);
      if (carouselObserver) carouselObserver.observe(element);
    }
  };

  document.querySelectorAll("[data-project-carousel]").forEach((element) => {
    const projectId = element.dataset.projectCarousel;
    if (!mediaByProject.has(projectId)) {
      console.error(`No image collection is configured for project "${projectId}".`);
      return;
    }
    initializeCarousel(element, mediaByProject.get(projectId));
  });

  const syncCarouselTimers = () => {
    activeCarousels.forEach((state) => state.syncTimer());
  };
  document.addEventListener("visibilitychange", syncCarouselTimers);
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", syncCarouselTimers);
  } else {
    reducedMotion.addListener(syncCarouselTimers);
  }
  window.addEventListener("pagehide", () => {
    activeCarousels.forEach((state) => state.stopTimer());
  });
  window.addEventListener("pageshow", syncCarouselTimers);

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
