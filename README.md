# Single-Page Portfolio — Shreeyam Yadav

A clean, responsive single-page portfolio built using only semantic HTML and modern CSS.

## What's Included

- **Semantic HTML (`index.html`)**: Uses `<header>`, `<nav>`, `<main>`, `<section>` (`#about`, `#projects`, `#contact`), `<article>`, and `<footer>`.
- **CSS Variables & Box Model (`style.css`)**: Consistent colour palette and typography defined in `:root`, smooth anchor scrolling (`scroll-behavior: smooth`), and balanced spacing.
- **Flexbox Layout**: Responsive navigation bar, About section alignment, and a Flexbox row of 3 project cards with hover lift transitions.
- **Assets (`images/`)**: Local profile photo with meaningful `alt` text.

## Screenshots

### Desktop View — Header, About & Projects
![Desktop Top View](screenshots/desktop-top.png)

### Desktop View — Projects Hover Effect & Contact
![Desktop Projects and Contact View](screenshots/desktop-projects-contact.png)

### Mobile View
![Mobile Responsive View](screenshots/mobile-view.png)

## Project Structure

```text
.
├── index.html
├── style.css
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
