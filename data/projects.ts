export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  role?: string;
  tags: string[];
  github?: string;
  live?: string;
  paper?: string;
  status?: string;
  context?: string;
};

import media from "./project-media.json";

export type Shot = { src: string; caption: string };

/** Screenshots for a project or app, home page first (see data/project-media.json). */
export const shotsFor = (...slugs: string[]): Shot[] =>
  slugs.flatMap((s) => (media as Record<string, Shot[]>)[s] ?? []);

/** Projects listed on the CV, shown first. */
export const featuredProjects: Project[] = [
  {
    slug: "learnmate-ai",
    title: "LearnMate AI",
    tagline: "AI study platform for Sri Lankan legal education",
    description:
      "Turns dense Sri Lankan legal PDFs, Word, PowerPoint and LaTeX files into grounded Q&A, summaries, flashcards and MCQs. Hybrid retrieval over Qdrant grounds every answer in the student's own pages, and a second model grades each reply. I fine-tuned Qwen 2.5 with LoRA on a Sri Lankan legal corpus; the adapter failed its promotion gate, so the app runs the stock model.",
    role: "Owned the ML track: built the legal dataset pipeline, trained and evaluated a Qwen 2.5 LoRA adapter (not promoted after failing the accuracy gate) and wrote the MLOps lifecycle. Merged PRs on ingestion, retrieval and the hosted fast path.",
    tags: ["Python", "FastAPI", "React", "Qwen 2.5", "LoRA/PEFT", "Qdrant", "LangChain"],
    github: "https://github.com/LearnMateAI/project",
    context: "Semester 5 team project · ongoing",
  },
  {
    slug: "ceylonguide-ai",
    title: "CeylonGuide AI",
    tagline: "Multilingual AI travel companion for Sri Lanka",
    description:
      "Built for the SLTDA Start-Up Competition 2026. Conversational trip planning (voice or chat, multilingual), crowd-aware itineraries that steer visitors away from overcrowded sites, and a marketplace of verified local operators bookable over WhatsApp.",
    role: "Owned the full-stack MVP: itinerary and crowd engine, marketplace booking flow and admin forecast dashboard.",
    tags: ["TypeScript", "Next.js", "FastAPI", "PostgreSQL", "Redis"],
    github: "https://github.com/ThevinduFernando2003/CeylonGuide-AI",
    context: "SLTDA Start-Up Competition 2026",
  },
  {
    slug: "medbridge-ai",
    title: "MedBridge AI",
    tagline: "Multi-agent healthcare navigator — AgenTrix 2026",
    description:
      "Built in 12 hours with Team Dream4: symptom triage with emergency screening, doctor booking, medicine price comparison and OCR-based prescription review — with no diagnosis. CrewAI and Pydantic AI agents, RAG specialty grounding over ChromaDB, multilingual Streamlit UI.",
    role: "Owned booking: the Pydantic AI booking agent and panel, booking schemas, the reminder-vs-booking intent fix and UI fixes. Later added cancellation, rescheduling and staff access.",
    tags: ["Python", "Streamlit", "CrewAI", "Pydantic AI", "ChromaDB"],
    github: "https://github.com/ThevinduFernando2003/MedBridge-Dream4",
    context: "AgenTrix 2026 hackathon",
  },
  {
    slug: "agrisensenet",
    title: "AgriSenseNet (Cropwise)",
    tagline: "Precision-agriculture IoT platform",
    description:
      "A full stack spread over 25+ repositories. ESP32 sensors stream over MQTT, bridged to Kafka in Go, into a FastAPI backend with InfluxDB. Soil-moisture LSTM, crop-yield LSTM + XGBoost and FAO-56 evapotranspiration models are tracked in MLflow, with a Next.js dashboard and Flutter and Kotlin mobile apps. Keycloak handles auth; Terraform, Ansible and ArgoCD handle deployment.",
    role: "Automation & Testing: rain-aware smart irrigation scheduling, a 150+ line backend test suite and water-analytics tooling.",
    tags: ["React", "FastAPI", "Flutter", "Kafka", "Keycloak", "Pytest"],
    github: "https://github.com/AgriSenseNet/agri-dashboard",
    context: "Semester 4 group project",
  },
  {
    slug: "clinicpro",
    title: "ClinicPro",
    tagline: "Multi-branch clinic management system",
    description:
      "Full-stack clinic operations: multi-branch scheduling, patient registration, billing and insurance claims, with role-based portals for Admin, Receptionist, Doctor and Branch Manager.",
    role: "Frontend development.",
    tags: ["MySQL", "Node.js", "Express", "Bootstrap 5", "Chart.js"],
    github: "https://github.com/ThevinduFernando2003/Hospital-Management-System",
    live: "https://clinicpr0.web.app",
    context: "Semester 3 DBMS project",
  },
];

/** Deployed web apps with public URLs. */
export const liveProjects: Project[] = [
  {
    slug: "visualcs",
    title: "VisualCS",
    tagline: "Interactive visual textbook for computer science — open to contributors",
    description:
      "A free, open-source library of 120+ topics across computer science, data science, mathematics and engineering. Every topic has an animated simulation of the real mechanism, worked examples computed in code, exam-style questions with model answers and a quiz. Zero dependencies, works offline. Contributions are welcome: fork the repo, add or improve a topic and open a pull request.",
    tags: ["JavaScript", "HTML/CSS", "Canvas", "Education", "Open source"],
    live: "https://thevindufernando2003.github.io/visualcs/",
    github: "https://github.com/ThevinduFernando2003/visualcs",
    context: "Open source · PRs welcome",
  },
  {
    slug: "one-in-a-million",
    title: "One in a Million",
    tagline: "Take a number — until all 1,000,000 are gone",
    description:
      "Every visitor gets a unique number, in order. Lock-free atomic allocation with a Redis Lua script on Upstash, prime-based themes, milestone fireworks and a flingable number.",
    tags: ["Next.js", "TypeScript", "Upstash Redis", "Lua"],
    live: "https://one-in-a-million-nine.vercel.app",
    github: "https://github.com/ThevinduFernando2003/one-in-a-million",
  },
  {
    slug: "swim-scoring",
    title: "Swim Scoring",
    tagline: "Live multi-meet scoring for swimming championships",
    description:
      "Officials upload result PDFs, verify the extracted table and publish to auto-updating leaderboards. Built from experience running university swim meets.",
    tags: ["Next.js", "TypeScript", "PDF parsing", "Realtime"],
    live: "https://swim-scoring-app.vercel.app",
    github: "https://github.com/ThevinduFernando2003/Swim-scoring-App",
  },
  {
    slug: "games-hub",
    title: "Games Hub",
    tagline: "50 survival-style mind games in the browser",
    description:
      "An unofficial fan collection of 50 game-show style mind games plus a canvas arcade game. Every game has five levels and plays solo against bots or pass-the-phone with friends; installable as an offline PWA or Android app.",
    tags: ["JavaScript", "PWA", "Canvas", "Game AI"],
    live: "https://games-hub-blue.vercel.app/#/",
    status: "Private repository",
  },
];

/** Small everyday tools, public and open to contributors. */
export const toolProjects: Project[] = [
  {
    slug: "pocket-ledger",
    title: "Pocket Ledger",
    tagline: "Private money tracker in your browser",
    description:
      "A Chrome extension: type an amount and a reason, and it decides income or expense and picks the category, learning from your corrections. Weekly, monthly and yearly reports show where the money went. Everything stays in the browser, with optional AES-256 passcode lock, and the extension cannot reach the network.",
    tags: ["JavaScript", "Chrome Extension", "WebCrypto", "Privacy"],
    github: "https://github.com/ThevinduFernando2003/pocket-ledger",
    context: "Open source · first contributors merged",
  },
  {
    slug: "tabscope",
    title: "TabScope",
    tagline: "Which tab is eating your memory?",
    description:
      "A Chrome extension that ranks every open tab by memory and CPU, explains what is heavy in plain words, and puts background tabs to sleep or closes duplicates in one click.",
    tags: ["JavaScript", "Chrome Extension", "DevTools Protocol"],
    github: "https://github.com/ThevinduFernando2003/tabscope",
    context: "Open source · PRs welcome",
  },
  {
    slug: "focus-timer",
    title: "Focus Timer",
    tagline: "Pomodoro timer that tells study from distraction",
    description:
      "An always-on-top desktop timer and a Chrome extension. A trained classifier sorts each site into educational, research, work, news, social, entertainment, shopping or not suitable, then nudges or blocks off-task sites during a focus block and shows where your time went.",
    tags: ["Python", "JavaScript", "Chrome Extension", "scikit-learn"],
    github: "https://github.com/ThevinduFernando2003/Always-on-Top-Timer",
    context: "Open source · PRs welcome",
  },
  {
    slug: "inbox-to-calendar",
    title: "Inbox to Calendar",
    tagline: "Meeting emails become calendar events with reminders",
    description:
      "A Google Apps Script that reads meeting emails and invites across two addresses, adds them to Google Calendar, and sets reminders one day and one hour before. Understands relative dates and Spanish emails thanks to contributors.",
    tags: ["Google Apps Script", "Gmail", "Google Calendar"],
    github: "https://github.com/ThevinduFernando2003/inbox-to-calendar",
    context: "Open source · first contributors merged",
  },
];

/** Other builds. */
export const moreProjects: Project[] = [
  {
    slug: "sports-tracker",
    title: "Arena Tracker",
    tagline: "Live sports scores, news and fantasy rosters",
    description: "Real-time multi-sport tracker with live match tickers, aggregated stories, a followed-teams feed and a fantasy pitch builder.",
    tags: ["Next.js", "TypeScript", "Realtime", "Tailwind CSS"],
    status: "Private repository",
  },
  {
    slug: "medihealthmanager",
    title: "MediHealthmanager",
    tagline: "Production-style patient management system",
    description: "Admin console for patient records with role-based access for administrators, doctors and receptionists behind gateway-secured APIs.",
    tags: ["Java", "Spring", "React", "Vite", "RBAC"],
    status: "Private repository",
  },
  {
    slug: "roleforge-ai",
    title: "RoleForge AI",
    tagline: "Role-calibrated interview prep & AI mock interviews",
    description: "Self-hosted, open-source technical-interview knowledge bank and AI mock-interview platform.",
    tags: ["Next.js", "Python", "LLMs"],
    github: "https://github.com/ThevinduFernando2003/roleforge-ai",
  },
  {
    slug: "ask-my-docs",
    title: "Ask My Docs RAG",
    tagline: "Production RAG with citation enforcement",
    description: "Hybrid dense + BM25 retrieval, RRF fusion, cross-encoder re-ranking, enforced citations and a Ragas CI gate.",
    tags: ["Python", "RAG", "BM25", "Ragas"],
    github: "https://github.com/ThevinduFernando2003/Ask-My-Docs-RAG",
  },
  {
    slug: "bookmyhotel",
    title: "BookMyHotel",
    tagline: "Full-stack MERN hotel booking",
    description: "Search and book with Stripe, owner listings with Cloudinary images, reviews, refunds on cancellation and an admin role.",
    tags: ["MongoDB", "Express", "React", "Node.js", "Stripe"],
    github: "https://github.com/ThevinduFernando2003/BookMyHotel-Hotel-Booking-System",
  },
  {
    slug: "foodorder",
    title: "FoodOrder",
    tagline: "MERN food ordering platform",
    description: "Express + MongoDB API and a React (Vite) SPA with Auth0 login, Cloudinary images and Stripe checkout.",
    tags: ["React", "Vite", "Express", "MongoDB", "Auth0", "Stripe"],
    github: "https://github.com/ThevinduFernando2003/FoodOrder-Food-ordering-Platform",
  },
  {
    slug: "fitness-coach",
    title: "Fitness Coach",
    tagline: "AI personal trainer",
    description: "Full-stack AI personal-trainer app with workout planning and analytics.",
    tags: ["TypeScript", "React", "Node.js"],
    github: "https://github.com/ThevinduFernando2003/Fitness-Coach",
  },
  {
    slug: "netflix-ml-suite",
    title: "Netflix ML Suite",
    tagline: "Five ML projects from the Auspify internship tasks",
    description:
      "Content-based recommender, movie-vs-show prediction, audience-rating classification, spherical k-means segmentation and a Streamlit analytics engine over the Netflix catalogue.",
    tags: ["Python", "scikit-learn", "Streamlit", "NLP"],
    github: "https://github.com/ThevinduFernando2003/Netflix-Content-Analytics-Engine",
  },
  {
    slug: "side-game",
    title: "Side Game Arcade",
    tagline: "10 mini-games in the browser",
    description: "Pong, Snake, Flappy Bird, Minesweeper, 2048, Tetris and more — local high scores, no install.",
    tags: ["JavaScript", "Canvas", "Game Dev"],
    github: "https://github.com/ThevinduFernando2003/Side_game",
  },
  {
    slug: "custom-chrome-tab",
    title: "Custom Chrome Tab",
    tagline: "Personal new-tab page extension",
    description: "Greeting, motto, themes, shortcuts, a to-do list and a pomodoro timer in a Chrome new tab.",
    tags: ["JavaScript", "Chrome Extension"],
    github: "https://github.com/ThevinduFernando2003/custom-chrome-tab",
  },
  {
    slug: "devops",
    title: "DevOps Projects",
    tagline: "Ten hands-on DevOps builds",
    description: "Docker, CI/CD, Kubernetes, Terraform and monitoring — each with source code.",
    tags: ["Docker", "Kubernetes", "Terraform", "CI/CD"],
    github: "https://github.com/ThevinduFernando2003/DevOps",
  },
  {
    slug: "pintos",
    title: "Pintos — User Programs",
    tagline: "Operating systems coursework",
    description: "User-program support on the Pintos teaching OS: process loading, system calls and kernel work in C.",
    tags: ["C", "Operating Systems"],
    github: "https://github.com/ThevinduFernando2003/pintos-project",
  },
  {
    slug: "code-problems",
    title: "Code Problems",
    tagline: "Competitive programming practice",
    description: "Solutions for CSES, LeetCode 75, Project Euler, HackerRank, Coderbyte, DSA and SQL in C++, Python and Java.",
    tags: ["C++", "Python", "Java", "Algorithms"],
    github: "https://github.com/ThevinduFernando2003/Code-Problems",
  },
  {
    slug: "kaggle-track",
    title: "ML & Data Science Track",
    tagline: "Kaggle coursework notebooks",
    description: "Intro to ML, Feature Engineering, Deep Learning, Data Cleaning, Visualization and Pandas.",
    tags: ["Python", "Kaggle", "Pandas"],
    github: "https://github.com/ThevinduFernando2003/python-machine-learning",
  },
];

export type Organization = {
  name: string;
  github: string;
  event: string;
  summary: string;
  built: string[];
  myRole: string;
  stack: string[];
  /** Screenshot sets (by slug) shown for this organization, in order. */
  apps: string[];
  repo?: string;
  /** Another team project described in full in the Projects section. */
  seeAlso?: { slug: string; title: string };
};

/** Organizations whose one project is described in full in the Projects section. */
export const linkedOrganizations = [
  { name: "AgriSenseNet", github: "https://github.com/AgriSenseNet", slug: "agrisensenet" },
  { name: "LearnMateAI", github: "https://github.com/LearnMateAI", slug: "learnmate-ai" },
];

/** Team organisations on GitHub. */
export const organizations: Organization[] = [
  {
    name: "Park Ceylon",
    github: "https://github.com/Park-Ceylon-Idealize-2026",
    event: "Idealize 2026 · AI-Driven Urban Mobility",
    summary:
      "AI-driven smart parking for Sri Lankan cities. Colombo drivers spend 15–25 minutes circling for a space; Park Ceylon gives live slot counts and forecasts availability before you leave.",
    built: [
      "Driver PWA (Next.js 14): map, booking, availability forecasts and a carbon tracker",
      "Operator SaaS: occupancy, revenue, camera calibration and plate review",
      "Edge agent: YOLOv8 + OpenCV tripwires and ALPR on ~LKR 6,000 Smart Gate-Cams",
      "FastAPI services for REST, WebSockets, PayHere payments and an occupancy forecaster",
    ],
    apps: ["park-ceylon-driver", "park-ceylon-operator"],
    myRole: "Team member — full-stack and ML.",
    stack: ["Next.js", "FastAPI", "YOLOv8", "OpenCV", "PostGIS", "Redis", "Terraform"],
  },
  {
    name: "Team Dream4",
    github: "https://github.com/TeamDream4",
    event: "Hemas AITHON 2026 (Top 30) · AgenTrix 2026",
    summary:
      "Hackathon team. HemasSCRG is an AI supply-chain risk platform for Atlas Axillia that uses Relational Graph Convolutional Networks to predict how disruptions cascade.",
    built: [
      "R-GCN model predicting disruption cascades across the supplier graph",
      "Live risk topology, 'What-If' simulation and 28-day forecasting",
    ],
    apps: ["hemas-scrg"],
    seeAlso: { slug: "medbridge-ai", title: "MedBridge AI" },
    myRole: "Team member — ML pipeline, agent orchestration and UI.",
    stack: ["Python", "PyTorch Geometric", "R-GCN", "Streamlit", "CrewAI"],
    repo: "https://github.com/TeamDream4/Hemas_Project",
  },
];

export type Contribution = {
  repo: string;
  repoUrl: string;
  about: string;
  prs: { title: string; url: string; state: "merged" | "open" }[];
};

/** Open-source pull requests to projects maintained by others. */
export const contributions: Contribution[] = [
  {
    repo: "vacanza/holidays",
    repoUrl: "https://github.com/vacanza/holidays",
    about: "Open World Holidays Framework — the widely used Python holidays library.",
    prs: [
      { title: "Northern Mariana Islands: add 2022 Runoff Election Day", url: "https://github.com/vacanza/holidays/pull/4321", state: "merged" },
      { title: "Bangladesh: add National Revolution and Solidarity Day, confirm 2027 dates", url: "https://github.com/vacanza/holidays/pull/4310", state: "merged" },
      { title: "Sri Lanka: add 2027 holidays", url: "https://github.com/vacanza/holidays/pull/4286", state: "merged" },
    ],
  },
  {
    repo: "azukds/tubular",
    repoUrl: "https://github.com/azukds/tubular",
    about: "ML feature-engineering and pre-processing transformers for polars and pandas.",
    prs: [
      { title: "Use logging instead of a verbose flag for BaseTransformer debug output", url: "https://github.com/azukds/tubular/pull/844", state: "merged" },
      { title: "Enable the E501 line-length lint for mapping.py", url: "https://github.com/azukds/tubular/pull/842", state: "merged" },
      { title: "Replace get_all_classes in conftest with CLASS_REGISTRY", url: "https://github.com/azukds/tubular/pull/850", state: "open" },
      { title: "Fix the assert ~any(...) warning checks in mapping function tests", url: "https://github.com/azukds/tubular/pull/849", state: "open" },
      { title: "Return a list from get_transform_exprs for single-expression transformers", url: "https://github.com/azukds/tubular/pull/809", state: "merged" },
      { title: "Single-row benchmarks for the numeric file", url: "https://github.com/azukds/tubular/pull/811", state: "merged" },
      { title: "Single-row benchmarks for the comparison file", url: "https://github.com/azukds/tubular/pull/810", state: "merged" },
      { title: "Single-row benchmarks for the capping file", url: "https://github.com/azukds/tubular/pull/807", state: "merged" },
      { title: "Single-row benchmarks for the aggregations file", url: "https://github.com/azukds/tubular/pull/806", state: "merged" },
    ],
  },
  {
    repo: "Nano-Collective/nanocoder",
    repoUrl: "https://github.com/Nano-Collective/nanocoder",
    about: "Community-built open coding agent for the terminal.",
    prs: [
      { title: "fix(tools): keep git_log count between 1 and 50", url: "https://github.com/Nano-Collective/nanocoder/pull/2454", state: "merged" },
      { title: "refactor(tools): use normalizeMaxResults for git_log count", url: "https://github.com/Nano-Collective/nanocoder/pull/2475", state: "merged" },
    ],
  },
  {
    repo: "prod-forge/frontend",
    repoUrl: "https://github.com/prod-forge/frontend",
    about: "React web client, Expo mobile client and design system.",
    prs: [
      { title: "fix(ui-web): hide decorative icons from screen readers", url: "https://github.com/prod-forge/frontend/pull/51", state: "merged" },
      { title: "refactor(core): remove the duplicated selectItems selector", url: "https://github.com/prod-forge/frontend/pull/50", state: "merged" },
      { title: "refactor(ui-web): reuse the Button classes for Home sign-in links", url: "https://github.com/prod-forge/frontend/pull/52", state: "merged" },
    ],
  },
  {
    repo: "th30d4y/OpenLearnX",
    repoUrl: "https://github.com/th30d4y/OpenLearnX",
    about: "Decentralised learning platform with adaptive AI quizzes and NFT certificates.",
    prs: [
      { title: "fix(frontend): keep the exam code when redirecting after joining a coding exam", url: "https://github.com/th30d4y/OpenLearnX/pull/794", state: "merged" },
      { title: "ci: fix Greetings workflow failing on every PR", url: "https://github.com/th30d4y/OpenLearnX/pull/792", state: "merged" },
      { title: "docs: use the env var names the frontend and backend read", url: "https://github.com/th30d4y/OpenLearnX/pull/793", state: "merged" },
      { title: "fix(frontend): make admin and join-test pages API base URL configurable", url: "https://github.com/th30d4y/OpenLearnX/pull/791", state: "merged" },
      { title: "fix(frontend): make coding and course pages API base URL configurable", url: "https://github.com/th30d4y/OpenLearnX/pull/790", state: "merged" },
      { title: "fix(frontend): make quiz pages API base URL configurable", url: "https://github.com/th30d4y/OpenLearnX/pull/789", state: "merged" },
    ],
  },
  {
    repo: "firstcontributions/first-contributions",
    repoUrl: "https://github.com/firstcontributions/first-contributions",
    about: "Where it started — the beginner open-source on-ramp.",
    prs: [
      { title: "Add Thevindu Fernando to Contributors list", url: "https://github.com/firstcontributions/first-contributions/pull/124263", state: "merged" },
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  orgUrl?: string;
  period: string;
  location?: string;
  points: string[];
  links?: { label: string; url: string }[];
};

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    org: "Axienta (Pvt) Ltd · Vendix AI (Pvt) Ltd",
    period: "Nov 2026 – Present",
    location: "Nawala, Koswatta",
    points: [
      "Quality engineering on Vendix SFA, a sales-force automation platform: test design and execution across tenant, AI chat assistant and ERP/SAP integration modules.",
      "Validating Vantage → Vendix data migrations for live clients, with evidence workbooks and defect reports.",
      "Built a Playwright + pytest automation framework for migration validation and a generator for QA test-case workbooks.",
    ],
  },
  {
    role: "Vice Chairman",
    org: "IEEE Computational Intelligence Society — UoM Student Branch",
    period: "Mar 2026 – Present",
    points: [
      "Executive committee: chapter strategy, events and member engagement for the 2026/27 term.",
      "Directed Episode 01 of CIS Talks, the chapter's video series.",
      "MindModels: IEEE CIS project introducing AI and machine learning to school students.",
    ],
    links: [{ label: "Watch CIS Talks — Episode 01", url: "https://www.youtube.com/watch?v=PYVfyaUeCYg" }],
  },
  {
    role: "Director of School Affairs",
    org: "Old Anandians' Engineers' Guild",
    period: "Mar 2026 – Present",
    points: ["Coordinating engagement between the Guild and the Ananda College community."],
  },
  {
    role: "Committee Member",
    org: "CSE Student Society, University of Moratuwa",
    period: "2025/26",
    points: ["Professional Development & Events Committee."],
  },
  {
    role: "Compere & Promoter",
    org: "IESL RoboGames · CSE Hit The Grounds",
    period: "Jan – May 2026",
    points: ["Hosted the events and led publicity for the media committees."],
  },
];
