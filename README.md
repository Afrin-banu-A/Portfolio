# Afrin.dev – Exploring the Digital Universe (THE AFRINVERSE)

A space-themed personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero frontend frameworks).

## Pages & Features

- **Cinematic Space Intro (`index.html`)**
  - Multi-layer deep-space starfield `<canvas>` with cosmic particles
  - Solar system planets, orbital paths, and left/right floating futuristic satellites
  - Front-facing astronaut with an independently animated waving hand behind the central **EXPLORE MY UNIVERSE** button
  - Cosmic portal warp transition into `home.html` and full `prefers-reduced-motion` support
- **Homepage (`home.html`)**
  - Semantic layout with fixed glassmorphic navbar, brand logo, theme toggle, and Earth-horizon cosmic hero
  - Floating astronaut with holographic `</>` interface, AI & ML focus labels, CTAs, and social links
- **About Page (`about.html`)**
  - Transparent portrait cutout blended into the cosmic galaxy backdrop
  - Connected vertical Educational Journey timeline (Class X, Class XII, and B.Tech ADS)
  - Dedicated Resume section with inline **View Resume** and **Download Resume** actions (`assets/documents/Afrin_Resume.pdf`)
  - Light/Dark theme toggle (`localStorage` persisted) and responsive mobile navigation drawer
- **Skills Page (`skills.html`)**
  - Horizontally centred cosmic orbital composition featuring a floating **MY SKILLS** laptop
  - Six orbiting glassmorphism cards covering Programming Languages, Data Analysis, Machine Learning, Frameworks, Tools & Platforms, and Database & Cloud
  - Responsive layout across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`)

## Technologies Used

- **HTML5** (semantic structure: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- **CSS3** (custom properties, Flexbox, CSS Grid, glassmorphism, keyframe animations, media queries, `prefers-reduced-motion`)
- **Vanilla JavaScript** (canvas starfields/particles, theme toggle, mobile navigation drawer, scroll reveal animations)

## Folder Structure

```text
portfolio/
├── index.html                  # Cinematic space intro (entry point)
├── home.html                   # Portfolio homepage
├── about.html                  # About Me, Educational Journey & Resume
├── skills.html                 # Centred cosmic Skills universe
├── README.md
├── .gitignore
├── css/
│   ├── intro.css
│   ├── style.css
│   ├── about.css
│   └── skills.css
├── js/
│   ├── intro.js
│   ├── script.js
│   ├── about.js
│   └── skills.js
├── assets/
│   ├── documents/
│   │   └── Afrin_Resume.pdf
│   └── images/
│       ├── afrin-about-transparent.png
│       ├── afrin-portrait.jpg
│       ├── astronaut-coding.png
│       ├── hero-space-bg.jpg
│       ├── intro-astronaut-arm.png
│       └── intro-astronaut-body.png
└── backup/
    └── index.original.html
```

## Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/Afrin-banu-A/<your-repo-name>.git
   cd <your-repo-name>
   ```
2. Start any local static server (recommended so relative paths and the PDF viewer behave cleanly):
   - **Using VS Code**: Install **Live Server** and click **Go Live** on `index.html`.
   - **Using Node.js**:
     ```bash
     npx serve .
     ```
   - **Using Python**:
     ```bash
     python -m http.server 5500
     ```
3. Open `http://localhost:5500/` in your browser.
