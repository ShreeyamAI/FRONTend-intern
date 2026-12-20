# Responsive Portfolio — Shreeyam Yadav

A responsive single-page portfolio built with semantic HTML, mobile-first CSS, and vanilla JavaScript.

## What's Included

- **Semantic HTML (`index.html`)**: Uses `<header>`, `<nav>`, `<main>`, `<section>` (`#about`, `#projects`, `#contact`), and `<footer>`, with a mobile menu toggle button and filter controls.
- **Mobile-First CSS (`style.css`)**: Consistent colour and font variables in `:root`, single-column layout by default for small screens (`375px+`), `@media (min-width: 768px)` breakpoint for inline navigation and horizontal Flexbox project cards, and active filter pill styling.
- **Vanilla JavaScript (`script.js`)**:
  - Mobile hamburger menu toggle (`.open` class on `<nav>`, `aria-expanded` sync, auto-close on nav link click or `Escape` key).
  - Data-driven `projects` array rendered dynamically via `renderProjects()`.
  - Interactive tag filter buttons (`All`, `HTML/CSS`, `JavaScript`) using `Array.prototype.filter()` and `.map()`.
- **Assets (`images/`)**: Local profile photo with meaningful `alt` text.

## Screenshots

### Desktop View — Header, About & Dynamic Projects
![Desktop Top View](screenshots/desktop-top.png)

### Desktop View — Filtered JavaScript Projects & Contact
![Desktop Filtered Projects View](screenshots/desktop-projects-contact.png)

### Mobile View — Hamburger Menu & Stacked Layout
![Mobile Responsive View](screenshots/mobile-view.png)

## Project Structure

```text
.
├── index.html
├── style.css
├── script.js
├── images/
│   └── profile.jpg
├── screenshots/
│   ├── desktop-top.png
│   ├── desktop-projects-contact.png
│   └── mobile-view.png
└── README.md
```

## Run Locally

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8765
```

Then visit `http://localhost:8765`.
