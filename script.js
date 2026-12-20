console.log("Portfolio script loaded");

const projects = [
  {
    title: "Weather Snapshot",
    description: "A clean single-day forecast card layout built with semantic HTML and Flexbox.",
    tags: ["HTML/CSS"],
    link: "#"
  },
  {
    title: "Reading List Tracker",
    description: "An interactive personal bookshelf page with category filters and dynamic DOM updates.",
    tags: ["HTML/CSS", "JavaScript"],
    link: "#"
  },
  {
    title: "Quick Quiz App",
    description: "A lightweight frontend quiz interface with instant score feedback and clean state updates.",
    tags: ["JavaScript"],
    link: "#"
  }
];

const nav = document.querySelector("header nav");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const projectsGrid = document.querySelector("#projects-grid");
const projectsStatus = document.querySelector("#projects-status");
const filterButtons = document.querySelectorAll(".filter-btn");

function closeMobileMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (nav && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMobileMenu();
      menuToggle.focus();
    }
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeLink(url) {
  const trimmed = String(url || "#").trim();
  if (trimmed === "#" || trimmed.startsWith("#") || trimmed.startsWith("/")) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed, window.location.origin);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? trimmed : "#";
  } catch {
    return "#";
  }
}

function renderProjects(selectedTag = "All", announce = false) {
  if (!projectsGrid) return;

  projectsGrid.innerHTML = "";

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  if (filteredProjects.length === 0) {
    projectsGrid.innerHTML = `<p class="empty-state">No projects found for ${escapeHtml(selectedTag)}.</p>`;
  } else {
    projectsGrid.innerHTML = filteredProjects
      .map((project) => {
        const safeTitle = escapeHtml(project.title);
        const safeDescription = escapeHtml(project.description);
        const safeHref = escapeHtml(sanitizeLink(project.link));
        const tagsMarkup = project.tags
          .map((tag) => `<li class="project-tag">${escapeHtml(tag)}</li>`)
          .join("");

        return `
          <article class="project-card">
            <div>
              <h3>${safeTitle}</h3>
              <p>${safeDescription}</p>
              <ul class="project-tags" role="list">
                ${tagsMarkup}
              </ul>
            </div>
            <a href="${safeHref}">View Project</a>
          </article>
        `;
      })
      .join("");
  }

  if (announce && projectsStatus) {
    const countLabel = filteredProjects.length === 1 ? "project" : "projects";
    projectsStatus.textContent =
      selectedTag === "All"
        ? `Showing all ${filteredProjects.length} ${countLabel}.`
        : `Showing ${filteredProjects.length} ${countLabel} tagged ${selectedTag}.`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    const selectedTag = button.dataset.filter || "All";
    renderProjects(selectedTag, true);
  });
});

renderProjects();
