(() => {
  const projects = [
    {
      id: "spectral-x",
      title: "Spectral X — Intelligent Railway Security Screening",
      category: "Robotics & edge sensing",
      shortDescription: "A proposed railway-screening workflow combining quadruped robotics, near-infrared sensing, multimodal context, and edge-assisted interpretation.",
      status: "Concept brief — evidence pending",
      overviewImages: [],
      details: {
        abstract: "Railway inspection as a constrained sensing problem: direct a scan at a point of interest, combine visual context with a spot NIR measurement, and treat uncertain readings as inconclusive rather than definitive.",
        role: "Not yet supplied",
        teamSize: null,
        problem: "The supplied project brief describes a need to inspect constrained railway areas while keeping uncertain measurements from being treated as definitive.",
        methodology: "The proposed workflow combines mobile visual context, a directed near-infrared scan, confidence-aware edge interpretation, and local record storage.",
        technologyStack: {
          "AI and computer vision": ["Near-infrared sensing", "Sensor fusion", "Edge AI", "Confidence handling"],
          "Hardware and embedded platforms": ["Quadruped robotics", "Jetson Orin Nano"],
          "Sensors and peripherals": ["Hamamatsu C14486GA"]
        },
        architecture: "Mobile context → directed NIR scan → edge interpretation → local record.",
        outcomes: [],
        limitations: ["Hardware integration is not demonstrated.", "Detection accuracy and operational effectiveness are not measured.", "Team responsibilities are not documented."],
        evidence: [],
        links: {}
      }
    },
    {
      id: "depth-ai",
      title: "Real-Time Monocular Depth Estimation Using Edge AI",
      category: "AI & computer vision",
      shortDescription: "A single-camera perception pipeline combining object detection and monocular depth estimation for driver-awareness research.",
      status: "Implementation details incomplete",
      overviewImages: [],
      details: {
        abstract: "The public MonocularDepth repository combines Ultralytics YOLO object detection with MiDaS depth estimation.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "Monocular perception can provide depth cues from a lower-cost single-camera setup, but estimates can be scale-ambiguous and scene-dependent.",
        methodology: "Python implementation using YOLO object detection and MiDaS depth estimation, with CUDA selection and CPU fallback.",
        technologyStack: {
          "Programming languages": ["Python"],
          "AI and computer vision": ["MiDaS", "YOLOv8"],
          "Frameworks and libraries": ["PyTorch", "OpenCV", "Ultralytics", "Supervision"]
        },
        architecture: "Image/video input → object detection → monocular depth estimation → qualitative output.",
        outcomes: [],
        limitations: ["No test dataset or validation protocol is documented.", "No latency or accuracy measurements are available.", "No edge-device deployment is verified."],
        evidence: [],
        links: {
          github: "https://github.com/Dhanushya5642/MonocularDepth",
          video: "https://github.com/Dhanushya5642/MonocularDepth/blob/master/output.mp4",
          notes: "depth.html"
        }
      }
    },
    {
      id: "autonomous-rover",
      title: "Autonomous Rover Using Depth AI",
      category: "Robotics & autonomy",
      shortDescription: "A simulation-described rover exploring GPS-free navigation, obstacle avoidance, sand excavation, and berm placement.",
      status: "Simulation described; evidence pending",
      overviewImages: [],
      details: {
        abstract: "A simulation-described off-world mission focused on GPS-free operation, localization, path planning, obstacle avoidance, excavation, and transport.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "Navigate and complete tasks in a simulated environment without relying on GPS.",
        methodology: "Onboard localization, path planning, obstacle avoidance, and excavation/transport tasks are described at system level.",
        technologyStack: {
          "AI and computer vision": ["Depth perception"],
          "Software and systems": ["Localization", "Path planning", "Obstacle avoidance"]
        },
        architecture: "Perception → localization → path planning → motion and excavation control.",
        outcomes: [],
        limitations: ["No physical rover or field deployment is documented.", "No implementation diagram or test data is included.", "Navigation and task metrics are not reported."],
        evidence: [],
        links: { notes: "rover.html" }
      }
    },
    {
      id: "bodega",
      title: "Bodega — A Place to Feel Fresh Groceries",
      category: "Full-stack web application",
      shortDescription: "A MERN-stack grocery retail application with product discovery, customer flows, and reusable interface components.",
      status: "Project brief supplied",
      overviewImages: [],
      details: {
        abstract: "A grocery retail application with separate public frontend and backend repositories.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "Provide product discovery and customer-facing grocery retail flows.",
        methodology: "A React frontend communicates with a Node.js/Express backend backed by MongoDB.",
        technologyStack: {
          "Programming languages": ["JavaScript"],
          "Frameworks and libraries": ["React", "React Router", "Node.js", "Express.js", "Tailwind CSS", "Material UI"],
          "Databases and APIs": ["MongoDB", "Mongoose"]
        },
        architecture: "React client → Express API → MongoDB.",
        outcomes: [],
        limitations: ["Individual contributions are not documented.", "Test results are not supplied.", "No live demo URL is available."],
        evidence: [],
        links: {
          frontend: "https://github.com/Dhanushya5642/Bodega-frontend",
          backend: "https://github.com/Dhanushya5642/Bodega-backend"
        }
      }
    },
    {
      id: "invest-iq",
      title: "Multi-Factor Investment Intelligent Platform",
      category: "Data analysis & web platform",
      shortDescription: "SmartInvest / Invest IQ analyzes market history, technical and fundamental factors, risk, comparisons, and exports.",
      status: "Project brief supplied",
      overviewImages: [],
      details: {
        abstract: "Daily OHLCV retrieval and an explainable 0–100 score across technical trend, momentum, fundamentals, and risk.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "Present market history and multiple investment-analysis factors in a consistent, explainable interface.",
        methodology: "Retrieve market data, calculate technical and fundamental indicators, apply dynamic score-weight renormalization, and export results.",
        technologyStack: {
          "Programming languages": ["Python", "TypeScript"],
          "Frameworks and libraries": ["FastAPI", "React"],
          "Databases and APIs": ["yfinance"]
        },
        architecture: "Market data retrieval → indicators and risk analysis → weighted score → React interface and CSV export.",
        outcomes: [],
        limitations: ["Repository-reported tests were not rerun for this portfolio update.", "No investment return or recommendation-quality claim is made.", "Sentiment analysis is future work."],
        evidence: [],
        links: {
          github: "https://github.com/Dhanushya5642/InvestIQ",
          architecture: "https://github.com/Dhanushya5642/InvestIQ/blob/main/docs/ARCHITECTURE.md",
          scoring: "https://github.com/Dhanushya5642/InvestIQ/blob/main/docs/SCORING_METHODOLOGY.md",
          testing: "https://github.com/Dhanushya5642/InvestIQ/blob/main/docs/TESTING.md"
        }
      }
    },
    {
      id: "plant-disease",
      title: "Plant Disease Detection",
      category: "AI & infrared analysis",
      shortDescription: "An AI and infrared-assisted plant-disease project described around camera input and disease prediction.",
      status: "Details limited",
      overviewImages: [],
      details: {
        abstract: "The existing project page describes camera input and infrared analysis for plant-disease prediction.",
        role: "Individual contribution not yet supplied",
        teamSize: null,
        problem: "The crop and disease classes, sensing hardware, and intended detection workflow are not yet supplied.",
        methodology: "",
        technologyStack: {},
        architecture: "",
        outcomes: [],
        limitations: ["No dataset, model, sensor setup, evaluation, or repository is documented.", "No diagnosis performance or deployment claim is made."],
        evidence: [],
        links: { notes: "plant.html" }
      }
    }
  ];

  const mediaByProject = new Map(projects.map((project) => [project.id, project.overviewImages]));
  const projectList = document.getElementById("project-list");
  let previouslyFocusedElement = null;

  const makeTagList = (items) => {
    if (!Array.isArray(items) || items.length === 0) return null;
    const list = document.createElement("ul");
    list.className = "tag-list";
    items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });
    return list;
  };

  const appendDetailSection = (container, title, content) => {
    if (!title || !content || (Array.isArray(content) && content.length === 0)) return;
    const section = document.createElement("section");
    section.className = "project-detail-section";
    const heading = document.createElement("h4");
    heading.textContent = title;
    section.append(heading);

    if (Array.isArray(content)) {
      const list = document.createElement("ul");
      content.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.append(li);
      });
      section.append(list);
    } else {
      const paragraph = document.createElement("p");
      paragraph.textContent = content;
      section.append(paragraph);
    }
    container.append(section);
  };

  const closeProjectModal = (dialog) => {
    if (dialog.open) dialog.close();
  };

  const openProjectModal = (project) => {
    const dialog = document.getElementById("project-modal");
    if (!dialog) return;

    previouslyFocusedElement = document.activeElement;
    dialog.replaceChildren();

    const header = document.createElement("header");
    header.className = "project-modal-header";
    const headingWrap = document.createElement("div");
    const status = document.createElement("span");
    status.className = "status-tag";
    status.textContent = project.status || "Status not supplied";
    const heading = document.createElement("h3");
    heading.id = "project-modal-title";
    heading.textContent = project.title;
    headingWrap.append(status, heading);

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "project-modal-close";
    closeButton.setAttribute("aria-label", `Close ${project.title} details`);
    closeButton.textContent = "×";
    closeButton.addEventListener("click", () => closeProjectModal(dialog));
    header.append(headingWrap, closeButton);

    const body = document.createElement("div");
    body.className = "project-modal-body";
    const meta = document.createElement("div");
    meta.className = "project-modal-meta";

    [
      ["Category", project.category],
      ["Role", project.details.role],
      ["Team size", project.details.teamSize == null ? "Not supplied" : String(project.details.teamSize)]
    ].forEach(([label, value]) => {
      const item = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = label;
      const span = document.createElement("span");
      span.textContent = value || "Not supplied";
      item.append(strong, span);
      meta.append(item);
    });
    body.append(meta);

    appendDetailSection(body, "Full abstract", project.details.abstract);
    appendDetailSection(body, "Problem", project.details.problem);
    appendDetailSection(body, "Methodology", project.details.methodology);
    appendDetailSection(body, "Architecture", project.details.architecture);
    appendDetailSection(body, "Limitations", project.details.limitations);
    appendDetailSection(body, "Outcomes", project.details.outcomes);

    const stackEntries = Object.entries(project.details.technologyStack || {})
      .filter(([, values]) => Array.isArray(values) && values.length > 0);
    if (stackEntries.length > 0) {
      const stackSection = document.createElement("section");
      stackSection.className = "project-detail-section";
      const stackHeading = document.createElement("h4");
      stackHeading.textContent = "Technology stack";
      stackSection.append(stackHeading);
      stackEntries.forEach(([groupName, values]) => {
        const groupHeading = document.createElement("strong");
        groupHeading.textContent = groupName;
        stackSection.append(groupHeading, makeTagList(values));
      });
      body.append(stackSection);
    }

    const evidence = document.createElement("section");
    evidence.className = "project-detail-section";
    const evidenceHeading = document.createElement("h4");
    evidenceHeading.textContent = "Evidence gallery";
    const evidenceEmpty = document.createElement("div");
    evidenceEmpty.className = "project-evidence-empty";
    evidenceEmpty.textContent = "Evidence has not been supplied yet.";
    evidence.append(evidenceHeading, evidenceEmpty);
    body.append(evidence);

    const links = Object.entries(project.details.links || {})
      .filter(([, href]) => typeof href === "string" && href.length > 0);
    if (links.length > 0) {
      const linksSection = document.createElement("section");
      linksSection.className = "project-detail-section";
      const linksHeading = document.createElement("h4");
      linksHeading.textContent = "Project links";
      linksSection.append(linksHeading);
      links.forEach(([label, href]) => {
        const link = document.createElement("a");
        link.className = "text-link";
        link.href = href;
        if (/^https?:\/\//.test(href)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        link.textContent = `${label.charAt(0).toUpperCase()}${label.slice(1)} →`;
        linksSection.append(link);
      });
      body.append(linksSection);
    }

    dialog.append(header, body);
    dialog.setAttribute("aria-labelledby", "project-modal-title");
    dialog.showModal();
    closeButton.focus();
  };

  if (projectList) {
    projects.forEach((project, index) => {
      const article = document.createElement("article");
      article.className = `case-study${index === 0 ? " case-study-featured" : ""}`;
      article.id = project.id;

      const head = document.createElement("div");
      head.className = "case-head";
      const headingWrap = document.createElement("div");
      const heading = document.createElement("h3");
      heading.textContent = project.title;
      const summary = document.createElement("p");
      summary.className = "summary";
      summary.textContent = project.shortDescription;
      headingWrap.append(heading, summary);
      const caseIndex = document.createElement("span");
      caseIndex.className = "case-index";
      caseIndex.setAttribute("aria-hidden", "true");
      caseIndex.textContent = String(index + 1).padStart(2, "0");
      head.append(headingWrap, caseIndex);

      const carousel = document.createElement("div");
      carousel.className = "project-carousel";
      carousel.dataset.projectCarousel = project.id;
      carousel.setAttribute("role", "region");
      carousel.setAttribute("aria-label", `${project.title} images`);
      if (project.overviewImages.length === 0) {
        const empty = document.createElement("div");
        empty.className = "project-carousel-empty";
        empty.setAttribute("role", "status");
        empty.textContent = "Project images coming soon.";
        carousel.append(empty);
      }

      const action = document.createElement("button");
      action.type = "button";
      action.className = "project-details-action";
      action.textContent = "View project details";
      action.setAttribute("aria-haspopup", "dialog");
      action.addEventListener("click", () => openProjectModal(project));

      article.append(head, carousel, action);
      projectList.append(article);
    });
  }

  const modal = document.createElement("dialog");
  modal.id = "project-modal";
  modal.className = "project-modal";
  modal.addEventListener("close", () => {
    if (previouslyFocusedElement instanceof HTMLElement) previouslyFocusedElement.focus();
  });
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeProjectModal(modal);
  });
  document.body.append(modal);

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
