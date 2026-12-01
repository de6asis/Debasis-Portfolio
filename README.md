# DEBASIS PORTFOLIO

> Obsidian (`#0A0A0A`) & crimson (`#E61919`) developer portfolio powered by a custom Figma-inspired multiplayer cursor assembly engine.

`React 19` · `Vite 8` · `Tailwind CSS v4` · `Framer Motion` · `HTML5 Canvas`

---

## Live & Source

| Destination | Link |
| :--- | :--- |
| **Live Deployment** | `https://debasis-portfolio-nine.vercel.app` *(update with your exact Vercel URL)* |
| **GitHub Repository** | `https://github.com/de6asis/Debasis-Portfolio` |

---

## Motion & UI Architecture

| Module | Behavior & Implementation |
| :--- | :--- |
| `src/components/CursorField.jsx` | High-DPI `<canvas>` overlay running a 4-phase state machine: monogram preloader orbit, corner travel, crosshair drag-to-draw, and organic pointer flocking. |
| `src/components/WireframeBox.jsx` | Layout-preserving wrapper that scales elements directly from cursor drag progress (`0 → 1`) with live `W × H` badges, corner handles, and crimson corner ticks. |
| `src/components/Navbar.jsx` | Fixed glassmorphic pill navigation bar with smooth section anchors and mobile drawer support. |
| `src/sections/*` | Modular sections (`Hero`, `About`, `Projects`, `Experience`, `Contact`) using shared `portfolioData.js` state. |

---

## Featured Projects

1. **Agentic Data Extraction Pipeline** — Automated Gmail IMAP invoice listener using Google Gemini structured outputs, Pydantic validation, and deduplicated SQLite storage.
2. **Real-Time Face Recognition** — Low-latency webcam localization and facial verification built with Python and OpenCV.
3. **Learnify** — Resource discovery app with topic filtering, external API integration, and AI study assistance.
4. **Format Converter** — Fast utility for converting between structured data formats.

---

## Directory Tree

```text
Debasis-Portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── portfolioData.js
    ├── components/
    │   ├── CursorField.jsx
    │   ├── WireframeBox.jsx
    │   └── Navbar.jsx
    └── sections/
        ├── Hero.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── Experience.jsx
        └── Contact.jsx