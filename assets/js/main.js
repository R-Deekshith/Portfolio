(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector("#nav-links");
  const dialog = document.querySelector("#project-dialog");
  const dialogTitle = document.querySelector("#dialog-title");
  const dialogCategory = document.querySelector("#dialog-category");
  const dialogDescription = document.querySelector("#dialog-description");
  const dialogFeatures = document.querySelector("#dialog-features");
  const dialogNote = document.querySelector("#dialog-note");
  const dialogLink = document.querySelector("#dialog-link");
  const dialogClose = document.querySelector(".dialog-close");
  const year = document.querySelector("#current-year");
  const backToTop = document.querySelector("#back-to-top");

  const projects = {
    research: {
      category: "AI / RESEARCH",
      title: "AI Research Assistant",
      description: "A team-developed browser-based academic research assistant. Deekshith's documented contribution focuses on evidence verification, citation validation, and contradiction detection to improve research reliability.",
      features: [
        "Verify research evidence and citation support.",
        "Validate citations and detect contradictions across research material.",
        "Use the browser interface hosted on Vercel.",
        "Run the local Python helper, Ollama, and SearXNG for full research workflows."
      ],
      note: "Vercel serves the browser interface only; it does not host the complete research engine. Full research workflows require the locally running Python helper, Ollama, and SearXNG. Team responsibilities are documented in the web-version repository README.",
      linkText: "View web-version source",
      href: "https://github.com/krish29-RJ/AI-Research-Assistant/tree/web-version"
    },
    pulsemonitor: {
      category: "MONITORING / RELIABILITY",
      title: "PulseMonitor",
      description: "A platform for monitoring websites and REST APIs, tracking outages and recovery, retaining check history, and publishing public status pages.",
      features: [
        "Monitor websites and REST APIs.",
        "Track outages, recovery, and check history.",
        "Publish public status pages.",
        "Support operational notifications."
      ],
      note: "The GitHub repository is private. The supplied live demo is publicly reachable.",
      linkText: "Private repository",
      href: "https://github.com/R-Deekshith/PulseMonitor"
    },
    stp: {
      category: "SECURITY / PLATFORM",
      title: "Security Testing Platform (STP)",
      description: "An API-only security assessment workspace integrating external security providers, with centralized findings, assessment tracking, and report exports.",
      features: [
        "Coordinate API-based security assessment workflows.",
        "Integrate external security providers.",
        "Centralize and review findings.",
        "Track assessments and export reports."
      ],
      note: "The GitHub repository is private. The public demo opens the platform sign-in page; workspace access may require an account.",
      linkText: "Private repository",
      href: "https://github.com/R-Deekshith/STP"
    }
  };

  if (year) year.textContent = String(new Date().getFullYear());

  const updateHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const trackedNavLinks = navLinks
    ? Array.from(navLinks.querySelectorAll('a[href^="#"]')).filter((link) => document.querySelector(link.getAttribute("href")))
    : [];
  const updateScrollControls = () => {
    const marker = window.scrollY + Math.min(180, window.innerHeight * 0.24);
    let activeId = "";
    trackedNavLinks.forEach((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target && target.offsetTop <= marker) activeId = target.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3 && trackedNavLinks.length) {
      activeId = trackedNavLinks[trackedNavLinks.length - 1].getAttribute("href").slice(1);
    }
    trackedNavLinks.forEach((link) => {
      const active = link.getAttribute("href") === "#" + activeId;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 420);
  };
  updateScrollControls();
  window.addEventListener("scroll", updateScrollControls, { passive: true });
  window.addEventListener("resize", updateScrollControls);
  if (backToTop) {
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const closeNavigation = () => {
    if (!navToggle || !navLinks) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  };

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navLinks.classList.toggle("is-open", !isOpen);
    });
    navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNavigation));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNavigation();
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });
    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  const openProject = (key) => {
    const project = projects[key];
    if (!project || !dialog || typeof dialog.showModal !== "function") return;
    dialogCategory.textContent = project.category;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogNote.textContent = project.note;
    dialogFeatures.replaceChildren();
    project.features.forEach((feature) => {
      const item = document.createElement("li");
      item.textContent = feature;
      dialogFeatures.appendChild(item);
    });
    dialogLink.href = project.href;
    dialogLink.innerHTML = project.linkText + ' <span aria-hidden="true">↗</span>';
    dialog.showModal();
  };

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.project));
  });

  if (dialogClose && dialog) dialogClose.addEventListener("click", () => dialog.close());
  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }
})();