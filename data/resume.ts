/** One-page resume content, shown at /resume and exported to PDF with `npm run resume`. */
export const resume = {
  title: "Software Engineer Intern · CSE Undergraduate",
  summary:
    "Third-year Computer Science & Engineering undergraduate and software engineering intern. Builds full-stack and applied machine-learning systems with Python/FastAPI and TypeScript/React, contributes to open source, and is joint first author of a MERCon 2026 paper nominated for Best Paper.",
  experience: [
    {
      role: "Software Engineer Intern",
      org: "Axienta (Pvt) Ltd · Vendix AI (Pvt) Ltd",
      period: "Nov 2026 – Present",
      points: [
        "Built a Playwright + pytest framework for data-migration validation and a generator for QA test-case workbooks.",
        "Design and run tests for a sales-force automation platform across tenant, AI chat assistant and ERP/SAP modules.",
        "Validate client data migrations with evidence workbooks and defect reports.",
      ],
    },
  ],
  projects: [
    {
      name: "LearnMate AI",
      about: "AI study platform for Sri Lankan legal education",
      stack: "Python, FastAPI, React, Qwen 2.5, LoRA/PEFT, Qdrant",
      url: "https://github.com/LearnMateAI/project",
      points: [
        "Own the ML track: dataset pipeline, LoRA fine-tuning of Qwen 2.5, evaluation and the offline MLOps lifecycle.",
        "The platform grounds answers with Qdrant retrieval and falls back to Gemini when the fine-tuned model underperforms.",
      ],
    },
    {
      name: "CeylonGuide AI",
      about: "multilingual travel companion, SLTDA Start-Up Competition 2026",
      stack: "TypeScript, Next.js, FastAPI, PostgreSQL, Redis",
      url: "https://github.com/ThevinduFernando2003/CeylonGuide-AI",
      points: ["Owned the full-stack MVP: itinerary and crowd engine, marketplace booking flow and admin forecast dashboard."],
    },
    {
      name: "MedBridge AI",
      about: "healthcare navigator built in 12 hours at AgenTrix 2026",
      stack: "Python, Streamlit, CrewAI, Pydantic AI, ChromaDB",
      url: "https://github.com/ThevinduFernando2003/MedBridge-Dream4",
      points: ["Implemented chat orchestration, emergency screening, RAG specialty grounding and the Streamlit UI shell."],
    },
    {
      name: "AgriSenseNet",
      about: "precision-agriculture IoT platform, group project",
      stack: "React, FastAPI, Flutter, Kafka, Keycloak, Pytest",
      url: "https://github.com/AgriSenseNet/agri-dashboard",
      points: ["Owned automation and testing: rain-aware irrigation scheduling, the backend test suite and water analytics."],
    },
  ],
  research: {
    title: "Impact of Cyclone Ditwah on the Colombo Stock Exchange",
    url: "/papers/cyclone-ditwah-cse-event-study.pdf",
    detail:
      "Joint first author. Accepted at MERCon 2026 and nominated for the Best Paper Award. Event study of 71,044 daily records across 289 listed stocks.",
  },
  openSource:
    "9 merged pull requests across vacanza/holidays, azukds/tubular and Nano-Collective/nanocoder: holiday data, benchmarks, fixes and refactoring.",
  education: [
    {
      name: "BSc Eng (Hons) Computer Science & Engineering, University of Moratuwa",
      period: "May 2024 – Present",
      detail: "CGPA 3.36 (Semesters 1–4)",
    },
    { name: "Ananda College, Colombo", period: "Until 2022", detail: "G.C.E. A/L Physical Science: 3 A passes, Z-score +2.5049" },
  ],
  skills: [
    ["Languages", "Python, C++, TypeScript, JavaScript, SQL"],
    ["Web & mobile", "React, Next.js, Tailwind CSS, Node.js, Express, FastAPI, Flutter"],
    ["AI / ML", "Hugging Face Transformers, LoRA/PEFT, LangChain, CrewAI, Pydantic AI, scikit-learn, Pandas"],
    ["Data & testing", "PostgreSQL, MySQL, MongoDB, Redis, Qdrant, ChromaDB, Playwright, pytest"],
  ],
  leadership: [
    "Vice Chairman, IEEE CIS Student Branch Chapter, University of Moratuwa (2026/27); directed CIS Talks Episode 01",
    "Director of School Affairs, Old Anandians' Engineers' Guild (2026 – Present)",
    "Top 30, Hemas AITHON 2026 · Rank 71, HackerRank Orchestrate (August 2026)",
    "University Colours for Swimming, University of Moratuwa (2024, 2025)",
  ],
};
