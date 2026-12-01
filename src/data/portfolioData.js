export const portfolioData = {
  name: "Debasis Ruidas",
  firstName: "Debasis",
  monogram: "D",
  roleBadge: "SOFTWARE DEVELOPER",
  availability: "OPEN TO WORK",
  email: "debasis.8300@gmail.com", // Replace with your email
  github: "https://github.com/de6asis",
  leetcode: "https://leetcode.com/u/de6asis/",
  linkedin: "https://www.linkedin.com/in/debasis0221/", // Replace with your LinkedIn

  heroSummary:
    "Developing end-to-end web apps, AI automation pipelines, computer vision tools, and data-driven solutions.",

  about: {
    heading: "About",
    paragraphs: [
      "Final-year BCA student at ABS Academy, Durgapur, building across AI, machine learning, data analysis, and full-stack web development.",
      "Previously interned in Frontend Development and Machine Learning—shipping React interfaces, OpenCV vision pipelines, and LLM extraction tools.",
    ],
    quote: "Simple architecture, strict data schemas, and fast interfaces.",
    principles: [
      {
        title: "Clean Execution",
        description: "Debugging down to the API, query, or DOM layer without bloated abstractions.",
      },
      {
        title: "Structured AI",
        description: "Pairing LLMs with Pydantic validation and SQL for reliable outputs.",
      },
      {
        title: "Focused UI",
        description: "High-contrast, responsive interfaces built with React and Tailwind.",
      },
    ],
  },

  projects: [
    {
      rank: "01",
      category: "AI PIPELINE // PYTHON",
      title: "Agentic Data Extraction Pipeline",
      description:
        "Automated email ingestion pipeline that polls unread invoices via IMAP, extracts structured JSON via Gemini and Pydantic, and logs deduplicated records to SQLite.",
      highlights: [
        "Zero-duplicate Gmail IMAP listener with automated attachment parsing",
        "Strict Pydantic schema validation over Google Gemini structured outputs",
      ],
      stack: ["Python", "Gemini API", "Pydantic", "SQLite"],
      repoUrl: "https://github.com/de6asis/Agentic-Data-Extraction",
    },
    {
      rank: "02",
      category: "COMPUTER VISION // ML",
      title: "Real-Time Face Recognition",
      description:
        "Low-latency webcam detection and identity verification system built during ML internship work for automated attendance and access checks.",
      highlights: [
        "Real-time face localization and 128-d embedding matching via OpenCV",
        "Automated timestamp logging for recognized subjects",
      ],
      stack: ["Python", "OpenCV", "NumPy"],
      repoUrl: "https://github.com/de6asis/Face-Recognition",
    },
    {
      rank: "03",
      category: "FULL-STACK // REACT",
      title: "Learnify",
      description:
        "Responsive learning resource finder featuring topic filtering, API integration, and an AI study assistant.",
      highlights: [
        "Fast topic search and clean dark-first UI built with Tailwind CSS",
        "Deployed live on Vercel with modular React components",
      ],
      stack: ["React", "Tailwind CSS", "REST API"],
      repoUrl: "https://github.com/de6asis/Learnify",
    },
    {
      rank: "04",
      category: "UTILITY // DATA CONVERSION",
      title: "Format Converter",
      description:
        "Fast multi-format data and file conversion utility for transforming structured documents and datasets cleanly.",
      highlights: [
        "Instant client-side / script conversion across JSON, CSV, and text formats",
        "Lightweight interface built for zero-friction daily workflows",
      ],
      stack: ["JavaScript", "Python", "JSON / CSV"],
      repoUrl: "https://github.com/de6asis/File-Converter",
    },
  ],

  internships: [
    {
      role: "Frontend Developer Intern",
      company: "Code Alpha",
      period: "DEC 2025 – FEB 2026",
      summary:
        "Built responsive React and Tailwind CSS interfaces, integrated REST APIs, and optimized component rendering.",
      tags: ["React", "Tailwind CSS", "JavaScript", "REST API"],
    },
    {
      role: "Machine Learning Intern",
      company: "SRSS Solutions",
      period: "JUL 2025 – SEP 2025",
      summary:
        "Engineered a real-time Face Recognition and Gender Detection system in Python using OpenCV and Caffe models.",
      tags: ["Python", "OpenCV", "Computer Vision"],
    },
  ],

  certifications: [
    {
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte",
      year: "2026",
      detail: "Telemetry anomaly analysis in Tableau and compensation classification in Excel.",
    },
    {
      title: "Data Labeling & AI Job Simulation",
      issuer: "Forage",
      year: "2026",
      detail: "AI training data annotation, quality assurance rubrics, and edge-case dataset curation.",
    },
    {
      title: "GenAI Powered Data Analytics Job Simulation",
      issuer: "Forage",
      year: "2025",
      detail: "Exploratory data analysis, GenAI-assisted risk profiling, and automated business reporting.",
    },
  ],
};