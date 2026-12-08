window.PORTFOLIO_DATA = {
  research: [
    {
      venue: "IEEE 14th ICECE 2026 · BUET Dhaka",
      status: "Accepted Conference Paper (#859 · eXpress ID 2026456568)",
      title: "Seasonality-Aware Explainable Electricity Demand Forecasting for Power System Operators",
      role: "Co-Author",
      date: "Dec 2026",
      summary:
        "Built a LightGBM forecasting pipeline paired with TreeSHAP attribution for operational grid load planning, delivering a 62.51% RMSE reduction and 98.90% explanation consistency.",
      tags: ["LightGBM", "TreeSHAP", "Time-Series", "Power Systems", "Explainable AI"]
    },
    {
      venue: "ICEI 2026 · Atomic Energy Centre Dhaka",
      status: "Abstract PP062-RGE047 · In-Person Presenter",
      title: "Analysis of the Prospect and Challenges of Integrating Renewable Energy System into Bangladesh's National Grid for a Sustainable Energy Future",
      role: "Presenting Author",
      date: "May 2026",
      summary:
        "Evaluated grid stability, variability, and renewable integration pathways for Bangladesh's national power infrastructure.",
      tags: ["Renewable Energy", "National Grid", "Policy & Engineering"]
    },
    {
      venue: "7th IEOM Bangladesh Conference · AIUB",
      status: "Oral Presentation · Paper ID 195",
      title: "The Impact of Family Influence on the Educational Choices of Bangladeshi Female Medical Aspirants",
      role: "1st & Corresponding Author",
      date: "Dec 2024",
      summary:
        "Conducted empirical statistical analysis on socioeconomic and familial factors shaping higher-education trajectories among female medical candidates.",
      tags: ["Statistical Analysis", "Survey Research", "IEOM"]
    },
    {
      venue: "Undergraduate Thesis · AIUB CSE",
      status: "Active Research",
      title: "FedSheafTwin: Privacy-Preserving Personalized Cellular Sheaf Digital Twins for Label-Free Biomechanical Dysfunction Detection",
      role: "Thesis Researcher",
      date: "2026 – 2027",
      summary:
        "Combines SO(d) Cayley-parameterized cellular sheaf restriction maps, Sheaf Dirichlet Energy regularization, personalized federated learning (FedRep/Ditto), and DP-SGD differential privacy.",
      tags: ["Cellular Sheaves", "Federated Learning", "DP-SGD", "Digital Twins", "PyTorch"]
    },
    {
      venue: "Faculty & Applied Research Collaborations",
      status: "Ongoing Multi-Domain Tracks",
      title: "Multi-Robot Path Planning, Climate Anomalies, Microgrid SHAP & Smart Agriculture",
      role: "Collaborator",
      date: "2024 – 2026",
      summary:
        "Includes Hybrid A*–Genetic Algorithm multi-robot navigation (Dr. Chayon), Amazon Basin rainfall anomalies (Prof. Bishwajit Banik Pathik), rural solar microgrid SHAP purification, SPAS-BD crop recommendation (Kazi Tanvir), and Smart Chash rooftop vertical farming.",
      tags: ["Hybrid A*-GA", "SHAP", "Climate Analytics", "AgriTech"]
    }
  ],

  projects: [
    {
      id: "banglabench",
      title: "BanglaBench (BanglaFactBench)",
      subtitle: "v1.0.5 · Multilingual & Bengali Factuality Evaluation Suite",
      category: "ai-research",
      categoryLabel: "AI & Research",
      summary:
        "Automated benchmark pipeline evaluating LLM factuality, hallucination resistance, and cultural reasoning in Bengali.",
      highlights: [
        "Structured benchmark harness and scoring scripts packaged for reproducible LLM evaluation.",
        "Designed for low-resource Bengali fact-checking and model comparison."
      ],
      tags: ["Python", "LLM Evaluation", "Bengali NLP", "Benchmarking"]
    },
    {
      id: "cognimesh",
      title: "Agent-Research (CogniMesh)",
      subtitle: "v1.0.0 · Multi-Agent Orchestration Architecture",
      category: "ai-research",
      categoryLabel: "AI & Research",
      summary:
        "Modular multi-agent framework exploring coordinated planning, memory sharing, and tool-using research workflows.",
      highlights: [
        "Implements role-specialized agent loops with structured inter-agent state handoffs.",
        "Supports repeatable task decomposition and verification pipelines."
      ],
      tags: ["Python", "Multi-Agent Systems", "AI Orchestration", "Tool Use"]
    },
    {
      id: "hermesag",
      title: "HermesAG",
      subtitle: "v0.1.0 · Autonomous Agent Runtime",
      category: "ai-research",
      categoryLabel: "AI & Research",
      summary:
        "Lightweight agent runtime prototype focused on deterministic tool invocation, context management, and task execution.",
      highlights: [
        "Structured Python package configuration (`pyproject.toml`) for extensible agent plugins.",
        "Built for rapid iteration on local and API-backed LLM workflows."
      ],
      tags: ["Python", "AI Agents", "Runtime", "Automation"]
    },
    {
      id: "personalbrain",
      title: "PersonalBrain",
      subtitle: "v1.0.0 · Personal Knowledge & Memory System",
      category: "ai-research",
      categoryLabel: "AI & Research",
      summary:
        "Semantic knowledge indexing and retrieval workspace built to organize technical notes, papers, and personal research context.",
      highlights: [
        "Python-based ingestion and retrieval pipeline for personal knowledge graphs.",
        "Focuses on low-latency lookup across heterogenous project notes."
      ],
      tags: ["Python", "RAG", "Knowledge Graph", "Semantic Search"]
    },
    {
      id: "thermalpvvitseg",
      title: "Fine-Grained (ThermalPVViTSeg)",
      subtitle: "Vision Transformer Segmentation for Solar PV Faults",
      category: "ai-research",
      categoryLabel: "AI & Research",
      summary:
        "Fine-grained semantic segmentation framework using Vision Transformers to detect thermal anomalies and defects in photovoltaic arrays.",
      highlights: [
        "Targets pixel-accurate hotspot and cell-level degradation masks in aerial/thermal imagery.",
        "Bridges computer vision research with renewable energy maintenance."
      ],
      tags: ["PyTorch", "Vision Transformer", "Segmentation", "Solar PV"]
    },
    {
      id: "galaxy-explorer",
      title: "Galaxy Explorer (File Explorer Lunar)",
      subtitle: "C# / .NET 9 / WinUI 3 Modern Windows File Manager",
      category: "systems",
      categoryLabel: "Systems & Desktop",
      summary:
        "High-performance native Windows 11 file explorer built with WinUI 3 and .NET 9, featuring dual-pane/tabbed workflows and responsive directory indexing.",
      highlights: [
        "Built on the modern Windows App SDK (WinUI 3) with native Fluent design.",
        "Engineered asynchronous filesystem enumeration to keep UI threads responsive."
      ],
      tags: ["C#", ".NET 9", "WinUI 3", "Windows App SDK"]
    },
    {
      id: "queuestorm",
      title: "QueueStorm Investigator",
      subtitle: "SUST CSE Carnival 2026 Codex Hackathon · Team Astra",
      category: "fullstack",
      categoryLabel: "Full-Stack & Apps",
      summary:
        "AI-assisted incident and queue-overload diagnostics platform combining FastAPI services, Gemini reasoning, and containerized deployment.",
      highlights: [
        "Built backend APIs and Gemini diagnostic pipelines under hackathon time constraints.",
        "Packaged cleanly with Docker for reproducible demo and deployment."
      ],
      tags: ["FastAPI", "Python", "Gemini API", "Docker"]
    },
    {
      id: "bachelors-meal",
      title: "Bachelors' Meal Manager",
      subtitle: "React 19 · TypeScript · Dexie.js · O(N log N) Debt Settlement",
      category: "fullstack",
      categoryLabel: "Full-Stack & Apps",
      summary:
        "Offline-first shared mess/household expense and meal tracker using IndexedDB (Dexie.js) and an O(N log N) minimum cash-flow settlement algorithm.",
      highlights: [
        "Minimizes pairwise peer transactions via greedy heap-based balance matching.",
        "Works completely offline in the browser with reactive local persistence."
      ],
      tags: ["React 19", "TypeScript", "Dexie.js", "Algorithms"]
    },
    {
      id: "mangobugs",
      title: "MangoBugs Platform",
      subtitle: "React 19 · Three.js · Express · Gemini",
      category: "fullstack",
      categoryLabel: "Full-Stack & Apps",
      summary:
        "Interactive web platform blending 3D Three.js visuals, a React 19 frontend, Express backend APIs, and Gemini-powered workflows.",
      highlights: [
        "Contributed graphics, marketing assets, and modern web interface engineering.",
        "Integrates interactive 3D scenes with AI-assisted content features."
      ],
      tags: ["React 19", "Three.js", "Express", "Gemini"]
    },
    {
      id: "genetic-hybrid",
      title: "A-Genetic-Hybrid-",
      subtitle: "Hybrid A*–Genetic Algorithm Multi-Robot Path Planning",
      category: "systems",
      categoryLabel: "Systems & Desktop",
      summary:
        "Research implementation pairing heuristic A* search with Genetic Algorithm optimization for collision-free multi-robot path planning.",
      highlights: [
        "Balances deterministic path feasibility with evolutionary trajectory smoothing.",
        "Developed alongside faculty robotics research at AIUB."
      ],
      tags: ["Python", "A* Search", "Genetic Algorithms", "Robotics"]
    },
    {
      id: "twinspace",
      title: "TwinSpace · HCI IoT Workspace",
      subtitle: "ESP32 · RFID · React",
      category: "academic",
      categoryLabel: "Academic Capstones",
      summary:
        "Hardware-software human-computer interaction prototype linking ESP32 microcontroller + RFID sensing to a live React telemetry dashboard.",
      highlights: [
        "Streams physical workspace presence and access state into a digital twin UI.",
        "Built as an end-to-end embedded + web capstone at AIUB."
      ],
      tags: ["ESP32", "RFID", "React", "IoT"]
    },
    {
      id: "polcsbd",
      title: "PolCSBD",
      subtitle: "Bengali Political & Civic Sentiment NLP",
      category: "academic",
      categoryLabel: "Academic Capstones",
      summary:
        "Natural language processing pipeline analyzing civic discourse and sentiment patterns in Bengali text corpora.",
      highlights: [
        "Covers preprocessing, tokenization, and classification across regional text datasets."
      ],
      tags: ["Python", "NLP", "Bengali", "Machine Learning"]
    },
    {
      id: "sector7",
      title: "Sector 7",
      subtitle: "C++ & OpenGL 2D/3D Graphics Simulation",
      category: "academic",
      categoryLabel: "Academic Capstones",
      summary:
        "Custom real-time Computer Graphics scene and interactive simulation rendered directly in C++ and OpenGL.",
      highlights: [
        "Implements transformation pipelines, lighting, and interactive camera/object controls."
      ],
      tags: ["C++", "OpenGL", "Computer Graphics"]
    },
    {
      id: "foodpathai",
      title: "FoodPathai",
      subtitle: "PHP & MySQL Full-Stack Web Application",
      category: "academic",
      categoryLabel: "Academic Capstones",
      summary:
        "Relational database-backed food ordering and vendor management web application built for AIUB Web Technologies.",
      highlights: [
        "Includes authentication, role workflows, menu management, and MySQL schema design."
      ],
      tags: ["PHP", "MySQL", "HTML/CSS", "JavaScript"]
    },
    {
      id: "restoman",
      title: "RestoMan & QuantumQuests",
      subtitle: "Desktop OOP Systems in C# (.NET/SQL Server) & Java Swing",
      category: "academic",
      categoryLabel: "Academic Capstones",
      summary:
        "Foundational desktop software suites covering restaurant POS/inventory (C# + SQL Server) and interactive OOP simulation (Java Swing).",
      highlights: [
        "Applied layered OOP architecture, relational persistence, and event-driven GUIs."
      ],
      tags: ["C#", "SQL Server", "Java Swing", "OOP"]
    }
  ],

  experience: [
    {
      role: "Outgoing Exchanges Member",
      org: "AIESEC in Bangladesh",
      period: "Aug 2026 – Present",
      detail: "Coordinate cross-cultural exchange pipelines, applicant readiness, and international partner communications."
    },
    {
      role: "Project Lead (Team Astrova)",
      org: "NASA Space Apps Challenge",
      period: "Sep 2026",
      detail: "Led multidisciplinary engineering, pitch narrative, and technical delivery for Team Astrova's Space Apps submission."
    },
    {
      role: "Backend & AI Engineer (Team Astra)",
      org: "SUST CSE Carnival 2026 · Codex Hackathon",
      period: "Jun 2026",
      detail: "Engineered QueueStorm Investigator using FastAPI, Gemini API, and Docker."
    },
    {
      role: "Active Member",
      org: "AIUB University Research Club",
      period: "Aug 2025 – Present",
      detail: "Collaborate on peer paper reviews, conference submissions, and undergraduate research mentorship."
    },
    {
      role: "Video Editor & Technical Member (Team QuarkX)",
      org: "NASA Space Apps Challenge",
      period: "Aug 2025",
      detail: "Produced technical storytelling and prototype visualization for Team QuarkX."
    },
    {
      role: "National 5th Place (PowerPoint)",
      org: "Microsoft Office Specialist (MOS) Competition",
      period: "Jul 2025",
      detail: "Placed 5th nationally in Bangladesh for high-precision visual presentation design under timed competition rules."
    },
    {
      role: "Founder",
      org: "Binary ICT Study Platform",
      period: "Aug 2024 – Present",
      detail: "Built and run a structured ICT learning initiative helping students master programming and foundational computing."
    },
    {
      role: "Graphics Designer & Marketing Member",
      org: "MangoBugs",
      period: "Jun 2024 – Present",
      detail: "Craft brand visuals, digital campaign assets, and product media for MangoBugs."
    },
    {
      role: "Project Video Editor",
      org: "Freelance & Academic Teams",
      period: "Sep 2023 – Present",
      detail: "Produce demo reels, competition pitches, and technical walkthrough videos."
    }
  ],

  education: [
    {
      degree: "B.Sc. in Computer Science & Engineering (CSE)",
      institution: "American International University-Bangladesh (AIUB)",
      period: "Expected June 2027",
      meta: "CGPA ~3.60 / 4.00 · 148-Credit Curriculum",
      notes:
        "Core focus across Algorithms, Operating Systems, Software Engineering, Computer Graphics (OpenGL), Computer Vision, Data Science, HCI, and Thesis."
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Rajshahi University School",
      period: "Dec 2021",
      meta: "GPA 5.00 / 5.00",
      notes: "Awarded perfect Grade Point Average (5.00) in Higher Secondary Science board examinations."
    }
  ],

  skills: [
    {
      group: "AI, ML & Data Science",
      items: ["PyTorch", "LightGBM", "TreeSHAP / SHAP", "Federated Learning (FedRep, Ditto)", "Differential Privacy (DP-SGD)", "Vision Transformers", "LLM Evaluation & RAG", "Scikit-learn"]
    },
    {
      group: "Programming Languages",
      items: ["Python", "TypeScript / JavaScript", "C# (.NET 9)", "C++", "Java", "PHP", "SQL"]
    },
    {
      group: "Web, 3D & Desktop UI",
      items: ["React 19", "Three.js", "WinUI 3 / Windows App SDK", "HTML5 / CSS3", "Java Swing", "OpenGL"]
    },
    {
      group: "Backend, Data & Tools",
      items: ["FastAPI", "Express.js", "Docker", "MySQL / SQL Server", "Dexie.js (IndexedDB)", "Git & GitHub Actions", "ESP32 & RFID (IoT)"]
    }
  ]
};
