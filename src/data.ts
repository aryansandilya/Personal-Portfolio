import { Skill, Project, Experience } from './types';

export const personalInfo = {
  name: "ARYAN SANDILYA",
  role: "Software Developer",
  tagline:
    "Full-stack developer building web applications, intelligent systems and developer tools across the frontend, backend and data layers.",
  shortBio:
    "I'm a Computer Science student at SRM IST focused on building full-stack applications, backend systems and intelligent developer tools — from ML-driven prediction engines to automated code review pipelines. I work across the stack: React and Next.js on the frontend, Node.js and Python (Flask/FastAPI) on the backend, SQL and document databases underneath, and I'm currently pushing further into applied ML and GenAI.",
  location: "India / Remote",
  email: "aryan45sandilya@gmail.com",
  github: "aryansandilya",
  linkedin: "https://www.linkedin.com/in/aryan-sandilya-",
  avatarUrl: "/avatar.png",
  availability: "Open to SWE internships",
};

export const skills: Skill[] = [
  { name: "TypeScript", category: "languages", detail: "Primary language for app + API code" },
  { name: "Python", category: "languages", detail: "Backend services, ML pipelines" },
  { name: "JavaScript", category: "languages", detail: "ES2022+, Node runtime" },
  { name: "Java", category: "languages", detail: "DSA, coursework, backend fundamentals" },
  { name: "C++", category: "languages", detail: "DSA, systems fundamentals" },

  { name: "Next.js", category: "frontend", detail: "App Router, server components" },
  { name: "React", category: "frontend", detail: "Component architecture, hooks" },
  { name: "Tailwind CSS", category: "frontend", detail: "Utility-first styling systems" },
  { name: "Motion", category: "frontend", detail: "Scroll + interaction animation" },

  { name: "Node.js", category: "backend", detail: "Express APIs, auth, queues" },
  { name: "FastAPI", category: "backend", detail: "Typed Python APIs, Pydantic" },
  { name: "Flask", category: "backend", detail: "REST services, server-rendered apps" },
  { name: "Express", category: "backend", detail: "Middleware, routing, REST" },

  { name: "PostgreSQL", category: "data", detail: "Relational schema design" },
  { name: "MongoDB", category: "data", detail: "Document modeling" },
  { name: "SQLite", category: "data", detail: "Embedded relational storage" },
  { name: "Redis", category: "data", detail: "Queues, caching, rate limits" },

  { name: "Git & GitHub", category: "tools", detail: "Version control, GitHub Apps/OAuth" },
  { name: "Docker", category: "tools", detail: "Containerized services" },
  { name: "Vercel", category: "tools", detail: "Frontend deployment" },
  { name: "Railway / Render", category: "tools", detail: "API + worker hosting" },
];

export const engineeringSnapshot = [
  {
    label: "FULL STACK",
    value: "Frontend → Backend → Database",
    detail: "Next.js / React on the client, Node.js / Python APIs, PostgreSQL / MongoDB / SQLite underneath.",
  },
  {
    label: "SYSTEMS",
    value: "REST APIs · Queues · Auth",
    detail: "FastAPI + Flask services, BullMQ/Redis job queues, JWT & OAuth-based authentication.",
  },
  {
    label: "DATA",
    value: "PostgreSQL · MongoDB · Redis",
    detail: "Relational and document storage, caching and rate-limiting layers.",
  },
  {
    label: "INTELLIGENCE",
    value: "ML · SHAP · LLM Pipelines",
    detail: "scikit-learn models with SHAP explainability, LLM-backed review pipelines via Groq.",
  },
  {
    label: "DEV TOOLS",
    value: "Git · Docker · CI/CD",
    detail: "GitHub Actions, Docker Compose, Vercel/Railway/Render deployment targets.",
  },
];

export const projects: Project[] = [
  {
    id: "queueforge",
    number: "01",
    title: "QueueForge",
    description:
      "A self-hosted background job queue with a REST API, a worker pool and a live dashboard that shows every attempt, retry and failure.",
    longDescription:
      "QueueForge keeps PostgreSQL as the source of truth and uses Redis as the dispatch index. Workers claim jobs with leases, so work held by a crashed worker is recovered. Failed jobs retry with backoff and jitter, then move to a dead-letter view grouped by error. A scheduler handles delayed and recurring jobs, and the Next.js dashboard streams updates over SSE.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Redis", "Next.js", "TypeScript", "Docker"],
    highlights: [
      "Lease-based recovery of jobs held by crashed workers",
      "Retries with backoff and jitter, timeouts, priorities and idempotency keys",
      "Live dashboard over SSE: throughput, failure rate, latency and queue depth",
      "168 backend and 27 frontend tests",
      "Delayed and recurring jobs by cron or interval",
    ],
    githubUrl: "https://github.com/aryansandilya/QueueForge",
    screenshot: "/shot-queueforge.png",
    featured: true,
    status: "Source available",
  },
  {
    id: "uhei",
    number: "02",
    title: "Urban Heat & Energy Intelligence Engine",
    description:
      "An ML-powered intelligence platform for predicting urban heat risk, forecasting energy demand and explaining model predictions using SHAP.",
    longDescription:
      "UHEI learns the difference between a city and the land around it from 4.6 million hours of NOAA weather-station observations combined with OpenStreetMap-derived urban morphology (building density, green cover, imperviousness). A FastAPI backend serves ten trained model families over a strict chronological train/validation/test split, with SHAP TreeExplainer producing per-feature, per-degree attributions for every prediction. The Next.js frontend exposes seven surfaces: a live dashboard, a prediction studio, a what-if simulator, a hotspot map over 167 measured sites, a model comparison lab, and a methodology page documenting the pipeline end to end. Every number is computed from public, unauthenticated data sources — nothing is mocked or hard-coded.",
    tech: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "scikit-learn", "SHAP", "MapLibre GL", "Docker"],
    highlights: [
      "Urban heat island prediction across 167 measured NOAA stations",
      "NYISO-driven zonal energy demand forecasting",
      "Per-prediction SHAP explainability in degrees, not just feature scores",
      "What-if simulator re-running the fitted model on modified inputs",
      "Reproducible ML pipeline: network build → dataset → train → explain → hotspots",
      "FastAPI backend with a fully documented REST surface (/docs)",
    ],
    githubUrl: "https://github.com/aryansandilya/Urban-Heat-Energy-Intelligence-Engine",
    visual: "uhei",
    featured: true,
    status: "In development",
  },
  {
    id: "codereview-ai",
    number: "03",
    title: "CodeReview.ai",
    description:
      "An AI-powered developer tool that analyzes GitHub pull requests, identifies potential issues and provides actionable code-review feedback.",
    longDescription:
      "CodeReview.ai is a GitHub App that reviews every pull request automatically — no manual trigger, no per-repo config. On webhook receipt it fetches the diff, sends it to Llama 3.3-70B via Groq, and posts inline review comments anchored to exact diff lines alongside a severity-ranked summary (Blocker / Major / Minor / Nit across Security, Bug, Style) within roughly 30 seconds. Webhook acknowledgement and the actual review are decoupled with a BullMQ + Redis job queue, since GitHub requires an ack inside 10 seconds but a full review cycle takes 30–90s. Auth to repos goes through short-lived GitHub App installation tokens rather than a personal access token, scoped to exactly Pull Requests R/W and Contents R.",
    tech: ["Next.js", "TypeScript", "NextAuth", "BullMQ", "Redis", "Groq API", "Octokit", "Tailwind CSS"],
    highlights: [
      "Inline PR review comments anchored to exact file + line",
      "Severity ranking across Security, Bug and Style categories",
      "HTML email summary sent the moment a review completes",
      "BullMQ + Redis queue decouples webhook ack from the 30–90s review job",
      "Short-lived GitHub App installation tokens instead of a static PAT",
      "Per-installation daily cap via Redis INCR with a fail-open design",
    ],
    githubUrl: "https://github.com/aryansandilya/CodeReview.ai",
    screenshot: "/shot-codereview.gif",
    visual: "codereview",
    featured: true,
    status: "Source available",
  },
  {
    id: "eventhub",
    number: "04",
    title: "EventHub",
    description:
      "A comprehensive event management platform for organizers and attendees, with ticketing, venue management and QR check-in.",
    longDescription:
      "EventHub is a Flask application covering the full lifecycle of an event: organizers create events, assign venues and speakers, and configure ticket types and pricing; attendees browse events, book tickets across multiple payment options and receive QR-coded digital passes; admins get system-wide analytics and organizer management. The backend uses SQLAlchemy with eager loading to keep dashboard queries fast, Bcrypt for password hashing, Flask-Migrate for schema changes, and ships with production logging, health checks and global error handlers, running behind Gunicorn.",
    tech: ["Python", "Flask", "SQLAlchemy", "SQLite", "Bcrypt", "QRCode/Pillow", "Gunicorn"],
    highlights: [
      "Event, venue and speaker management for organizers",
      "Multi-method ticket booking with QR-code digital passes",
      "Organizer dashboard with real-time ticket analytics",
      "QR scanner flow for attendee check-in",
      "Eager-loaded SQLAlchemy queries for dashboard performance",
      "Role-based access across attendee, organizer and administrator accounts",
    ],
    githubUrl: "https://github.com/aryansandilya/EventHub",
    visual: "eventhub",
    featured: false,
    status: "Source available",
  },
  {
    id: "emergencylink",
    number: "05",
    title: "EmergencyLink",
    description:
      "An emergency-response coordination platform connecting volunteers with response organizations to match skills, needs and active emergency requests.",
    longDescription:
      "EmergencyLink coordinates three roles — volunteers, response organizations and admins — around live emergency requests. Organizations post requests scoped by state and district; volunteers register and verify skills, then apply to requests that match; admins approve registrations, moderate content and monitor the system. Authentication is JWT-based with Bcrypt password hashing and role-based access control on every route. The backend is a modular Flask app split into routes, models and utils, with a SQLite schema covering users, requests, skills, applications and assignments.",
    tech: ["Flask", "SQLite", "JWT", "Bcrypt", "Bootstrap"],
    highlights: [
      "Three-role system: volunteers, organizations, admins",
      "Skill-matching between volunteers and posted emergency needs",
      "State and district-scoped request coordination",
      "JWT authentication with role-based access control",
      "Admin dashboard for approvals, moderation and system reports",
    ],
    liveUrl: "https://emergencylink.onrender.com/",
    screenshot: "/shot-emergencylink.gif",
    githubUrl: "https://github.com/aryansandilya/EmergencyLink",
    visual: "emergencylink",
    featured: false,
    status: "Deployed",
  },
];

export const experiences: Experience[] = [
  {
    id: "cris-trainee",
    role: "Software Engineering Intern",
    company: "CRIS — Centre for Railway Information Systems, Ministry of Railways",
    period: "Dec 2025 – Jan 2026",
    branch: "main",
    description: [
      "Worked on \"GIS Interfaces using REST APIs and JSON\" within a large-scale government information system.",
      "Designed and integrated RESTful APIs and processed structured JSON data for GIS-based interfaces.",
      "Gained hands-on exposure to enterprise software architecture and real-world API integration under a government engineering team.",
    ],
    tech: ["REST APIs", "JSON", "GIS Interfaces", "Enterprise Architecture"],
  },
];

export const commitLog = [
  { date: "2026-10", branch: "main", type: "feat", label: "QueueForge", note: "FastAPI + PostgreSQL leases + Redis dispatch, live Next.js dashboard" },
  { date: "2026-09", branch: "main", type: "ml", label: "Urban Heat & Energy Intelligence Engine", note: "FastAPI + Next.js, SHAP explainability, 167-station model" },
  { date: "2026-09", branch: "main", type: "tool", label: "CodeReview.ai", note: "GitHub App, BullMQ review queue, Groq-backed diff analysis" },
  { date: "2026-04", branch: "main", type: "feat", label: "EventHub", note: "Flask ticketing platform with QR check-in" },
  { date: "2026-01", branch: "main", type: "feat", label: "EmergencyLink", note: "JWT-authenticated volunteer/organization coordination app" },
];
