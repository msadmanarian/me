(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const researchList = document.getElementById("research-list");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsEmpty = document.getElementById("projects-empty");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("project-search");
  const expList = document.getElementById("experience-list");
  const eduList = document.getElementById("education-list");
  const skillsGrid = document.getElementById("skills-grid");
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const toast = document.getElementById("toast");

  let activeFilter = "all";
  let searchTerm = "";

  // Theme initialization
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }

  function updateThemeIcon() {
    if (!themeBtn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    const span = themeBtn.querySelector(".theme-icon");
    if (span) span.innerHTML = isLight ? "&#9728;" : "&#9789;";
  }
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("portfolio-theme", next);
      updateThemeIcon();
    });
  }

  // Mobile menu
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function renderTags(container, tags) {
    tags.forEach(function (tagText) {
      container.appendChild(createEl("span", "tag", tagText));
    });
  }

  // Research
  if (researchList) {
    data.research.forEach(function (item) {
      const card = createEl("article", "card");
      const meta = createEl("div", "card-meta");
      meta.appendChild(createEl("span", "", item.venue));
      meta.appendChild(createEl("span", "", item.date));

      const title = createEl("h3", "", item.title);
      const sub = createEl("p", "card-sub", item.role + " · " + item.status);
      const desc = createEl("p", "", item.summary);
      const tags = createEl("div", "tag-row");
      renderTags(tags, item.tags);

      card.append(meta, title, sub, desc, tags);
      researchList.appendChild(card);
    });
  }

  // Projects
  function openProjectModal(project) {
    if (!modal || typeof modal.showModal !== "function") return;
    document.getElementById("modal-category").textContent = project.categoryLabel;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-subtitle").textContent = project.subtitle;
    document.getElementById("modal-desc").textContent = project.summary;

    const highlightsEl = document.getElementById("modal-highlights");
    highlightsEl.innerHTML = "";
    project.highlights.forEach(function (bullet) {
      highlightsEl.appendChild(createEl("li", "", bullet));
    });

    const tagsEl = document.getElementById("modal-tags");
    tagsEl.innerHTML = "";
    renderTags(tagsEl, project.tags);

    modal.showModal();
  }

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";

    const filtered = data.projects.filter(function (proj) {
      const matchesCat = activeFilter === "all" || proj.category === activeFilter;
      if (!matchesCat) return false;
      if (!searchTerm) return true;
      const haystack = [proj.title, proj.subtitle, proj.summary, proj.tags.join(" ")].join(" ").toLowerCase();
      return haystack.indexOf(searchTerm) !== -1;
    });

    if (projectsEmpty) {
      projectsEmpty.classList.toggle("hidden", filtered.length > 0);
    }

    filtered.forEach(function (proj) {
      const card = createEl("article", "card project-card");
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", "Inspect details for " + proj.title);

      const top = createEl("div");
      const badge = createEl("span", "badge", proj.categoryLabel);
      const title = createEl("h3", "", proj.title);
      title.style.marginTop = "0.75rem";
      const sub = createEl("p", "card-sub", proj.subtitle);
      const desc = createEl("p", "", proj.summary);
      const tags = createEl("div", "tag-row");
      renderTags(tags, proj.tags);

      top.append(badge, title, sub, desc, tags);

      const footer = createEl("div", "project-footer");
      footer.appendChild(createEl("span", "", "View highlights"));
      footer.appendChild(createEl("span", "", "->"));

      card.append(top, footer);

      card.addEventListener("click", function () {
        openProjectModal(proj);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openProjectModal(proj);
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  renderProjects();

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterBtns.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      renderProjects();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      searchTerm = searchInput.value.trim().toLowerCase();
      renderProjects();
    });
  }

  if (modal && modalClose) {
    modalClose.addEventListener("click", function () {
      modal.close();
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.close();
    });
  }

  // Experience
  if (expList) {
    data.experience.forEach(function (item) {
      const li = createEl("li", "timeline-item");
      const top = createEl("div", "timeline-top");
      top.appendChild(createEl("span", "timeline-role", item.role));
      top.appendChild(createEl("span", "timeline-period", item.period));

      const org = createEl("div", "timeline-org", item.org);
      const detail = createEl("p", "timeline-detail", item.detail);

      li.append(top, org, detail);
      expList.appendChild(li);
    });
  }

  // Education
  if (eduList) {
    data.education.forEach(function (edu) {
      const card = createEl("article", "card");
      const meta = createEl("div", "card-meta");
      meta.appendChild(createEl("span", "", edu.meta));
      meta.appendChild(createEl("span", "", edu.period));

      const title = createEl("h3", "", edu.degree);
      const inst = createEl("p", "card-sub", edu.institution);
      const notes = createEl("p", "", edu.notes);

      card.append(meta, title, inst, notes);
      eduList.appendChild(card);
    });
  }

  // Skills
  if (skillsGrid) {
    data.skills.forEach(function (group) {
      const card = createEl("article", "card skill-group");
      card.appendChild(createEl("h3", "", group.group));
      const tags = createEl("div", "tag-row");
      renderTags(tags, group.items);
      card.appendChild(tags);
      skillsGrid.appendChild(card);
    });
  }

  // Copy buttons + toast
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          function () {
            showToast("Copied " + value);
          },
          function () {
            showToast("Copy failed — select manually");
          }
        );
      } else {
        showToast("Clipboard API unavailable");
      }
    });
  });

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
