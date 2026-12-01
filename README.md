<div align="center">

  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='32' fill='%23E61919'/%3E%3Ctext x='32' y='44' text-anchor='middle' fill='%23FFFFFF' font-family='monospace' font-size='34' font-weight='700'%3ED%3C/text%3E%3C/svg%3E" width="56" height="56" alt="Debasis Ruidas Monogram" />

  <h1>Debasis Ruidas — Developer Portfolio</h1>

  <p>
    <strong>Minimalist obsidian-and-crimson developer portfolio featuring a custom Figma-inspired multiplayer cursor assembly engine.</strong>
  </p>

  <p>
    <a href="https://your-portfolio.vercel.app">
      <img src="https://img.shields.io/badge/LIVE_DEMO-E61919?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
    </a>
    <a href="https://github.com/de6asis">
      <img src="https://img.shields.io/badge/GITHUB-111111?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React_19-0A0A0A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite_8-0A0A0A?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS_v4-0A0A0A?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Framer_Motion-0A0A0A?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
    <img src="https://img.shields.io/badge/HTML5_Canvas-0A0A0A?style=flat-square&logo=html5&logoColor=E34F26" alt="HTML5 Canvas" />
  </p>

</div>

---

## Overview

A high-contrast, editorial portfolio built to showcase end-to-end web applications, AI automation pipelines, computer vision tools, and data-driven engineering projects. Instead of standard fade-in transitions, the interface simulates a live design canvas where a swarm of multiplayer cursors physically drafts each section's wireframe before snapping into the finished UI.

---

## Signature Motion & UI Architecture

| System | Implementation Details |
| :--- | :--- |
| **Multiplayer Cursor Swarm (`CursorField.jsx`)** | Single high-DPI HTML5 `<canvas>` overlay running a 4-phase state machine: radial monogram preloader orbit, corner travel, crosshair drag-to-draw, and organic mouse-pointer flocking. |
| **Cursor-Driven Wireframes (`WireframeBox.jsx`)** | `IntersectionObserver`-backed container wrapper that scales directly from cursor drag progress (`0 → 1`) with live `W × H` dimension pills, corner resize handles, and crimson corner ticks. |
| **Obsidian & Crimson Theme** | Pitch-black canvas (`#0A0A0A`), elevated card surfaces (`#111111`), crisp typography (`Space Grotesk` + `JetBrains Mono`), and `#E61919` accents. |
| **Floating Pill Navigation (`Navbar.jsx`)** | Fixed glassmorphic pill header with smooth section scrolling and responsive mobile drawer. |

---

## Featured Systems Showcased

1. **Agentic Data Extraction Pipeline** — Automated Gmail IMAP invoice listener with Google Gemini structured outputs, Pydantic schema validation, and deduplicated SQLite storage.
2. **Real-Time Face Recognition** — Low-latency webcam localization and 128-d embedding verification system built with Python and OpenCV.
3. **Learnify** — Responsive learning resource finder with topic filtering, REST API integration, and an AI study assistant.
4. **Format Converter** — Lightweight multi-format conversion utility for transforming JSON, CSV, and structured text files.

---

## Project Structure

```text
├── index.html                   # Inline SVG monogram favicon & document entry
├── vite.config.js               # Vite + React + Tailwind v4 configuration
└── src/
    ├── App.jsx                  # Root layout & persistent Canvas cursor overlay
    ├── index.css                # Base typography (Space Grotesk & JetBrains Mono)
    ├── data/
    │   └── portfolioData.js     # Centralized bio, projects, internships & certifications
    ├── components/
    │   ├── CursorField.jsx      # 60fps Canvas multiplayer cursor & preloader engine
    │   ├── WireframeBox.jsx     # Figma bounding-box reveal wrapper
    │   └── Navbar.jsx           # Floating pill navigation bar
    └── sections/
        ├── Hero.jsx             # Outlined backdrop typography + 3-column editorial grid
        ├── About.jsx            # Narrative bio, core axiom & engineering principles
        ├── Projects.jsx         # Ordered 2×2 project showcase
        ├── Experience.jsx       # Internships & Forage/academic certifications
        └── Contact.jsx          # Direct email, one-click copy & developer profiles