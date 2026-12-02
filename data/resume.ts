/**
 * Complete resume, shown at /resume and exported to PDF with `npm run resume`.
 * Projects, team builds and merged pull requests come from data/projects.ts.
 */
export const resume = {
  title: "Software Engineer Intern · CSE Undergraduate",
  summary:
    "Third-year Computer Science & Engineering undergraduate and software engineering intern. Builds full-stack and applied machine-learning systems with Python/FastAPI and TypeScript/React, contributes to open source, and is joint first author of a MERCon 2026 paper nominated for Best Paper. Vice Chairman of the university's IEEE CIS chapter and a national-level swimmer.",
  experience: [
    {
      role: "Software Engineer Intern",
      org: "Axienta (Pvt) Ltd · Vendix AI (Pvt) Ltd",
      period: "Nov 2026 – Present",
      points: [
        "Built a Playwright + pytest automation framework for data-migration validation and a generator for QA test-case workbooks.",
        "Design and run tests for Vendix SFA, a sales-force automation platform, across tenant, AI chat assistant and ERP/SAP integration modules.",
        "Validate Vantage → Vendix data migrations for live clients with evidence workbooks and defect reports.",
      ],
    },
  ],
  education: [
    {
      name: "BSc Eng (Hons) Computer Science & Engineering, University of Moratuwa",
      period: "May 2024 – Present",
      detail: "Third-year undergraduate. CGPA 3.36 (Semesters 1–4).",
    },
    { name: "CIMA Level 1, Certificate in Business Accounting", period: "2025 – Present", detail: "Currently reading." },
    {
      name: "Ananda College, Colombo",
      period: "Until 2022",
      detail:
        "G.C.E. A/L 2022, Physical Science: A passes in Combined Mathematics, Physics and Chemistry, plus General English; Z-score +2.5049. G.C.E. O/L 2019: 9 distinctions.",
    },
  ],
  skills: [
    ["Languages", "Python, C++, C, Java, TypeScript, JavaScript, SQL"],
    ["Web & mobile", "React, Next.js, Tailwind CSS, Bootstrap 5, Node.js, Express, FastAPI, Flutter"],
    ["AI / ML", "Hugging Face Transformers, LoRA/PEFT, Qwen 2.5, LangChain, CrewAI, Pydantic AI, RAG, scikit-learn, Pandas"],
    ["Data", "PostgreSQL, MySQL, MongoDB, Redis, SQLite, Qdrant, ChromaDB"],
    ["Testing & DevOps", "Playwright, pytest, Docker, Kubernetes, Terraform, CI/CD"],
    ["Integration", "REST API design, OAuth/JWT authentication"],
  ],
  research: {
    title: "Impact of Cyclone Ditwah on the Colombo Stock Exchange: An Event Study on Market Reactions to Natural Disasters",
    url: "/papers/cyclone-ditwah-cse-event-study.pdf",
    code: "https://github.com/dehanf/Disaster-Shock-Market-Response",
    points: [
      "Joint first author. Accepted at MERCon 2026 (Moratuwa Engineering Research Conference) and nominated for the Best Paper Award.",
      "Event study of 71,044 daily records across 289 listed stocks, with market-model CARs and significance testing (t-test, Wilcoxon) across 19 sectors.",
    ],
  },
  leadership: [
    {
      role: "Vice Chairman (2026/27)",
      org: "IEEE CIS Student Branch Chapter, University of Moratuwa",
      period: "Mar 2026 – Present",
      points: [
        "Executive committee: chapter strategy, events and member engagement.",
        "Directed CIS Talks Episode 01, the first episode of the chapter's video series.",
        "MindModels: IEEE CIS project introducing AI and machine learning to school students.",
      ],
    },
    {
      role: "Director of School Affairs",
      org: "Old Anandians' Engineers' Guild",
      period: "Mar 2026 – Present",
      points: ["Coordinate engagement between the Guild and the school community."],
    },
    {
      role: "Committee Member, Professional Development & Events",
      org: "CSE Student Society, University of Moratuwa",
      period: "2025/26",
      points: ["Support the planning and running of professional development and society events."],
    },
    {
      role: "Compere & Promoter, Media Committee",
      org: "IESL RoboGames (May 2026) · CSE Hit The Grounds (Jan 2026)",
      period: "2026",
      points: ["Hosted both events and contributed to publicity."],
    },
    {
      role: "School leadership",
      org: "Ananda College and Thurstan College",
      period: "2013 – 2021",
      points: [
        "Swimming Captain, Ananda College (2021); Swimming House Captain, Vijaya House (2019); Maths Subject Monitor (2018/19).",
        "Head Prefect, Primary Prefect Guild, and under-9 Chess Captain, Thurstan College (2013).",
      ],
    },
  ],
  awards: [
    ["Technology and research", [
      "Best Paper Award nominee, MERCon 2026",
      "Top 30, Hemas AITHON 2026",
      "Rank 71, HackerRank Orchestrate, August 2026 (Message Notification Router challenge)",
      "Participant, MoraXtreme 10.0",
    ]],
    ["Academic", [
      "Fritz Kunz Award for academic excellence, Ananda College (2022)",
      "Excellence at the G.C.E. O/L Examination, and 1st and 3rd Term Merits for all subjects, Ananda College (2019)",
      "Zonal Merit, Colombo Educational Zone Mathematics Quiz (2019)",
      "Mathematics Subject Prize, Ananda College Annual Prize Giving (2018); Olympiad Mathematics competitor (2018, 2019)",
      "Winning team, Mind Probe inter-class quiz (2017)",
      "Gold Award, UK Maths Trust Junior Challenge, and Gold Medal, Roald Dahl's Reading Challenge (2016)",
      "Grade 5 Scholarship Examination: 182 marks; Arunalu and NSB scholarships (school first) and BOC scholarship (2013)",
    ]],
    ["Arts", ["3rd Place, All Island Drama Competition, and 2nd Place, Western Province Drama Competition (2019)"]],
  ] as [string, string[]][],
  swimming: [
    "University Colours, University of Moratuwa (2024, 2025)",
    "Ananda Padma Award and School Colours for Swimming (2020–2021); School Colours Merit (2017, 2018, 2019)",
    "Western Province School Games Colours Award (2017) and Colours Merit (2018, 2019)",
    "Competed at the 54th Milo/Pram Malaysia Invitational Age Group Championship (2019) and the 84th Two Miles Sea Swim (2023)",
    "National Short Course: 1st 4×200m and 3rd 4×100m Freestyle Relay (2019)",
    "National Aquatic Championship: 2nd 4×200m and 3rd 4×100m Freestyle Relay (2018)",
    "National Sports Festival: 1st 200m Freestyle (2018); 3rd 200m Freestyle (2017). Inter District: 2nd 400m Freestyle (2020), 3rd 200m Freestyle (2018), 2nd 200m Freestyle and 4×50m Medley Relay (2017). Inter Divisional: 1st 400m and 3rd 200m Freestyle (2020)",
    "All Island School Games: 2nd 200m and 400m Freestyle (U18, 2019); 2nd 200m and 3rd 100m Freestyle (U16, 2018); 1st 4×50m Freestyle and Medley Relays (U16, 2017)",
    "Sri Lanka Schools' Aquatic Championship: 1st 4×100m Freestyle Relay, 2nd 200m Butterfly (U18, 2019); 2nd 200m and 400m Freestyle (U15, 2018); 1st 4×100m Freestyle Relay (U15, 2017)",
    "National Age Group Championship: 2nd 200m Freestyle (U17, 2018 and 2019); 3rd 400m Freestyle and 200m Butterfly (U17, 2018); 3rd in four events (U15, 2017)",
    "Sub Junior National Aquatic: 2nd 200m, 400m, 800m and 1500m Freestyle; Sub Junior National Short Course: 1st 200m Backstroke (2017)",
    "Junior National Aquatic: 1st 4×50m and 4×100m Freestyle Relays; Scottish Schools Swimming Trialist: 1st 100m Butterfly and Freestyle (2016)",
  ],
  certificates: [
    "Supervised Machine Learning: Regression and Classification, DeepLearning.AI (Coursera)",
    "Data Science Methodology, and Tools for Data Science, IBM (Coursera)",
    "Kaggle: Intro to Machine Learning, Intro to Deep Learning, Feature Engineering, Data Cleaning, Data Visualization, Pandas",
  ],
};
