export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  role?: string;
  tags: string[];
  image?: string;
  github?: string;
  live?: string;
  paper?: string;
  status?: string;
  context?: string;
};

const img = (slug: string) => `/images/projects/${slug}.jpg`;

/** Projects listed on the CV, shown first. */
export const featuredProjects: Project[] = [
  {
    slug: "learnmate-ai",
    title: "LearnMate AI",
    tagline: "AI study platform for Sri Lankan legal education",
    description:
      "Turns dense Sri Lankan legal PDFs into grounded Q&A, summaries and MCQs. Qwen 2.5 is fine-tuned with LoRA/PEFT on a legal corpus, a Qdrant RAG layer grounds every answer, and a Gemini fallback keeps the system answering when the fine-tuned model underperforms.",
    role: "Owned the ML / fine-tuning track: dataset pipeline, LoRA setup, evaluation and the offline MLOps lifecycle.",
    tags: ["Python", "FastAPI", "React", "Qwen 2.5", "LoRA/PEFT", "Qdrant", "LangChain"],
    image: img("learnmate-ai"),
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
    image: img("ceylonguide-ai"),
    github: "https://github.com/ThevinduFernando2003/CeylonGuide-AI",
    context: "SLTDA Start-Up Competition 2026",
  },
  {
    slug: "medbridge-ai",
    title: "MedBridge AI",
    tagline: "Multi-agent healthcare navigator — AgenTrix 2026",
    description:
      "Built in 12 hours with Team Dream4: symptom triage with emergency screening, doctor booking, medicine price comparison and OCR-based prescription review — with no diagnosis. CrewAI and Pydantic AI agents, RAG specialty grounding over ChromaDB, multilingual Streamlit UI.",
    role: "Implemented chat orchestration, emergency screening, RAG specialty grounding and the Streamlit UI shell.",
    tags: ["Python", "Streamlit", "CrewAI", "Pydantic AI", "ChromaDB"],
    image: img("medbridge-ai"),
    github: "https://github.com/ThevinduFernando2003/MedBridge-Dream4",
    context: "AgenTrix 2026 hackathon",
  },
  {
    slug: "agrisensenet",
    title: "AgriSenseNet (Cropwise)",
    tagline: "Precision-agriculture IoT platform",
    description:
      "ESP32 sensors stream over MQTT → Kafka into a FastAPI backend, with LSTM/XGBoost forecasting, a React dashboard and a Flutter app. Keycloak handles auth; Terraform, Ansible and ArgoCD handle deployment.",
    role: "Automation & Testing: rain-aware smart irrigation scheduling, a 150+ line backend test suite and water-analytics tooling.",
    tags: ["React", "FastAPI", "Flutter", "Kafka", "Keycloak", "Pytest"],
    image: img("agrisensenet"),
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
    context: "Semester 3 DBMS project",
  },
  {
    slug: "cyclone-ditwah",
    title: "Cyclone Ditwah × Colombo Stock Exchange",
    tagline: "Published research — MERCon 2026, Best Paper nominee",
    description:
      "Event study of 71,044 daily records across 289 CSE-listed stocks: market-model regressions for 203 stocks in 19 sectors, cumulative abnormal returns, and parametric (t-test) and non-parametric (Wilcoxon) significance testing. Joint first author.",
    tags: ["Python", "Pandas", "Statistics", "Event Study", "Research"],
    image: img("cyclone-ditwah"),
    paper: "/papers/cyclone-ditwah-cse-event-study.pdf",
    github: "https://github.com/dehanf/Disaster-Shock-Market-Response",
    context: "MERCon 2026",
  },
];

/** Deployed web apps with public URLs. */
export const liveProjects: Project[] = [
  {
    slug: "one-in-a-million",
    title: "One in a Million",
    tagline: "Take a number — until all 1,000,000 are gone",
    description:
      "Every visitor gets a unique number, in order. Lock-free atomic allocation with a Redis Lua script on Upstash, prime-based themes, milestone fireworks and a flingable number.",
    tags: ["Next.js", "TypeScript", "Upstash Redis", "Lua"],
    image: img("one-in-a-million"),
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
    image: img("swim-scoring"),
    live: "https://swim-scoring-app.vercel.app",
    github: "https://github.com/ThevinduFernando2003/Swim-scoring-App",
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
    image: img("sports-tracker"),
    status: "Private repository",
  },
  {
    slug: "medihealthmanager",
    title: "MediHealthmanager",
    tagline: "Production-style patient management system",
    description: "Admin console for patient records with role-based access for administrators, doctors and receptionists behind gateway-secured APIs.",
    tags: ["Java", "Spring", "React", "Vite", "RBAC"],
    image: img("medihealthmanager"),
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
    image: img("side-game"),
    github: "https://github.com/ThevinduFernando2003/Side_game",
  },
  {
    slug: "custom-chrome-tab",
    title: "Custom Chrome Tab",
    tagline: "Personal new-tab page extension",
    description: "Greeting, motto, themes, shortcuts, a to-do list and a pomodoro timer in a Chrome new tab.",
    tags: ["JavaScript", "Chrome Extension"],
    image: img("custom-chrome-tab"),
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
  cover?: string;
  screenshots: { src: string; caption: string }[];
  repo?: string;
};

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
    myRole: "Team member — full-stack and ML.",
    stack: ["Next.js", "FastAPI", "YOLOv8", "OpenCV", "PostGIS", "Redis", "Terraform"],
    cover: img("park-ceylon"),
    screenshots: [
      { src: img("park-ceylon"), caption: "Driver app" },
      { src: img("park-ceylon-operator"), caption: "Operator console" },
    ],
  },
  {
    name: "Team Dream4",
    github: "https://github.com/TeamDream4",
    event: "Hemas AITHON 2026 (Top 30) · AgenTrix 2026",
    summary:
      "Hackathon team. HemasSCRG is an AI supply-chain risk platform for Atlas Axillia that uses Relational Graph Convolutional Networks to predict how disruptions cascade. MedBridge AI is our AgenTrix healthcare navigator.",
    built: [
      "R-GCN model predicting disruption cascades across the supplier graph",
      "Live risk topology, 'What-If' simulation and 28-day forecasting",
      "MedBridge AI: multi-agent triage, booking and prescription review",
    ],
    myRole: "Team member — ML pipeline, agent orchestration and UI.",
    stack: ["Python", "PyTorch Geometric", "R-GCN", "Streamlit", "CrewAI"],
    cover: img("hemas-scrg"),
    screenshots: [
      { src: img("hemas-scrg"), caption: "HemasSCRG" },
      { src: img("medbridge-ai"), caption: "MedBridge AI" },
    ],
    repo: "https://github.com/TeamDream4/Hemas_Project",
  },
  {
    name: "AgriSenseNet",
    github: "https://github.com/AgriSenseNet",
    event: "Semester 4 group project · University of Moratuwa",
    summary:
      "A full precision-agriculture stack spread over 25+ repositories: firmware, streaming, ML, dashboards, mobile and infrastructure.",
    built: [
      "ESP32 sensor firmware publishing over MQTT, bridged to Kafka in Go",
      "Soil-moisture LSTM, crop-yield LSTM + XGBoost and FAO-56 evapotranspiration models with MLflow",
      "Next.js dashboard, Flutter and Kotlin mobile apps",
      "Terraform, Ansible and ArgoCD GitOps deployment",
    ],
    myRole: "Automation & Testing — irrigation logic and backend test suite.",
    stack: ["ESP32", "MQTT", "Kafka", "FastAPI", "InfluxDB", "MLflow", "Flutter"],
    cover: img("agrisensenet"),
    screenshots: [{ src: img("agrisensenet"), caption: "Farm dashboard" }],
    repo: "https://github.com/AgriSenseNet/agri-dashboard",
  },
  {
    name: "LearnMateAI",
    github: "https://github.com/LearnMateAI",
    event: "Semester 5 · Software engineering project",
    summary:
      "AI study platform for Sri Lankan legal education — upload lecture notes and get summaries, flashcards, quizzes and a chat assistant grounded in your own content.",
    built: [
      "Ingest path for PDF, Word, PowerPoint and LaTeX",
      "Qwen 2.5 LoRA fine-tune with Gemini fallback and a hosted fast path",
      "Qdrant retrieval for grounded answers",
    ],
    myRole: "ML / fine-tuning lead; merged PRs on ingestion and the hosted fast path.",
    stack: ["FastAPI", "React", "MongoDB", "Qdrant", "Qwen 2.5"],
    cover: img("learnmate-ai"),
    screenshots: [
      { src: img("learnmate-ai"), caption: "Document library" },
      { src: img("learnmate-ai-chat"), caption: "Grounded chat with page citations" },
    ],
    repo: "https://github.com/LearnMateAI/project",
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
      { title: "Sri Lanka: add 2027 holidays", url: "https://github.com/vacanza/holidays/pull/4286", state: "open" },
    ],
  },
  {
    repo: "azukds/tubular",
    repoUrl: "https://github.com/azukds/tubular",
    about: "ML feature-engineering and pre-processing transformers for polars and pandas.",
    prs: [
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
    repo: "geojupyter/jupytergis",
    repoUrl: "https://github.com/geojupyter/jupytergis",
    about: "Collaborative GIS editor in Jupyter.",
    prs: [
      { title: "Show the layer name first in add-layer dialogs and focus it", url: "https://github.com/geojupyter/jupytergis/pull/2031", state: "open" },
    ],
  },
  {
    repo: "prod-forge/frontend",
    repoUrl: "https://github.com/prod-forge/frontend",
    about: "React web client, Expo mobile client and design system.",
    prs: [
      { title: "fix(ui-web): hide decorative icons from screen readers", url: "https://github.com/prod-forge/frontend/pull/51", state: "open" },
      { title: "refactor(core): remove the duplicated selectItems selector", url: "https://github.com/prod-forge/frontend/pull/50", state: "open" },
      { title: "refactor(ui-web): reuse the Button classes for Home sign-in links", url: "https://github.com/prod-forge/frontend/pull/52", state: "open" },
    ],
  },
  {
    repo: "th30d4y/OpenLearnX",
    repoUrl: "https://github.com/th30d4y/OpenLearnX",
    about: "Decentralised learning platform with adaptive AI quizzes and NFT certificates.",
    prs: [
      { title: "fix(frontend): keep the exam code when redirecting after joining a coding exam", url: "https://github.com/th30d4y/OpenLearnX/pull/794", state: "open" },
      { title: "ci: fix Greetings workflow failing on every PR", url: "https://github.com/th30d4y/OpenLearnX/pull/792", state: "open" },
      { title: "fix(frontend): configurable API base URL across quiz, coding, course and admin pages", url: "https://github.com/th30d4y/OpenLearnX/pull/789", state: "open" },
      { title: "docs: use the env var names the frontend and backend read", url: "https://github.com/th30d4y/OpenLearnX/pull/793", state: "open" },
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
};

export const experience: Experience[] = [
  {
    role: "Software Engineer Intern",
    org: "Axienta (Pvt) Ltd · Vendix AI (Pvt) Ltd",
    period: "2026 – Present",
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
    points: ["Executive committee: chapter strategy, events and member engagement for the 2026/27 term."],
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
