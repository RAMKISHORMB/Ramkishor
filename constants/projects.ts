import type { ProjectEntry } from "@/types/portfolio";

export const projects: ProjectEntry[] = [
  {
    slug: "clave",
    title: "CLAVE",
    fullTitle:
      "CLAVE — Medical Waste Classification and Management Software Prototype",
    category: "Full-Stack AI & Simulation Prototype",
    summary:
      "A software-focused medical waste management prototype combining computer vision, a FastAPI inference backend, React and Flutter interfaces, and a Python-based hospital grid simulation.",
    problem:
      "Manual biomedical waste sorting introduces contamination risk and operational bottlenecks. Designing a digital prototype requires connecting model predictions cleanly to user-facing monitoring tools and route planning.",
    approach:
      "Built a modular multi-client software prototype separating FastAPI inference, web/mobile interfaces, and a virtual hospital navigation simulator rather than claiming clinical hardware deployment.",
    implementation: [
      "Exposed FastAPI image-prediction and health routes backed by Ultralytics YOLO weights across 23 declared medical-waste categories.",
      "Created a React + Vite web dashboard alongside a Flutter mobile client to inspect backend health and track mission workflows.",
      "Implemented a Python grid simulation (`hospital_map.py`, `astar.py`) modeling A* path planning, obstacle handling, and segregation compartments.",
    ],
    highlights: [
      "23 medical-waste classification categories",
      "FastAPI inference service",
      "React status & Flutter mission interfaces",
      "Python hospital grid simulation & A* routing",
      "Top 10 in a college competition",
    ],
    github: "https://github.com/RAMKISHORMB/CLAVE",
    demoUrl:
      "https://drive.google.com/file/d/1lhuhYEUiaK52BX_Kc51Fe8D8kVBwJ_UC/view?usp=drive_link",
    demoLabel: "Project Demo",
    tags: [
      "FastAPI",
      "Python",
      "React",
      "Flutter",
      "YOLO",
      "A* Simulation",
    ],
    featured: true,
  },
  {
    slug: "forgesight",
    title: "ForgeSight",
    fullTitle: "ForgeSight — Industrial Visual Inspection Platform",
    category: "Full-Stack Vision & QC Backend",
    summary:
      "A computer vision and industrial inspection prototype integrating YOLOv8n defect detection, ONNX Runtime inference, deterministic quality-control rules, relational persistence, and a React + TypeScript monitoring console.",
    problem:
      "Standalone vision notebooks lack latency optimization, deterministic pass/reject gates, inspection history, and operator review workflows needed in software-driven quality inspection.",
    approach:
      "Architected a decoupled backend/frontend platform pairing ONNX Runtime inference with deterministic policy rules, SQLite/PostgreSQL persistence, Docker Compose services, and an interactive dashboard.",
    implementation: [
      "Built a FastAPI service (`/api/v1`) running YOLOv8n inference via ONNX Runtime (`CPUExecutionProvider` / PyTorch) across an 8-class defect taxonomy.",
      "Added deterministic PASS / REJECT / REVIEW policy evaluation and relational audit logging in SQLite/PostgreSQL.",
      "Developed an 8-page React + TypeScript monitoring console with upload inspection, history search, benchmark views, and containerized Docker setup.",
    ],
    highlights: [
      "YOLOv8n + ONNX Runtime inference pipeline",
      "Deterministic QC policy engine",
      "React + TypeScript 8-page monitoring console",
      "Docker & GitHub Actions CI setup",
    ],
    github: "https://github.com/RAMKISHORMB/ForgeSight",
    tags: [
      "Python",
      "FastAPI",
      "YOLOv8",
      "ONNX Runtime",
      "React",
      "TypeScript",
      "Docker",
    ],
  },
  {
    slug: "rhythm-trace",
    title: "RHYTHM — TRACE",
    fullTitle: "RHYTHM — TRACE — ECG Signal Reliability Analysis",
    category: "Real-Time Signal Backend & Audit UI",
    summary:
      "A biomedical signal-processing prototype combining 250 Hz MIT-BIH WebSocket ECG replay, experimental LightGBM artefact classification, transparent signal-trust states, and SQLite audit traceability.",
    problem:
      "ECG waveforms corrupted by motion artefacts or lead dropout can trigger misleading alerts if automated pipelines process noisy segments blindly without signal-trust gating.",
    approach:
      "Separated prerecorded 250 Hz MIT-BIH replay over WebSockets from an experimental LightGBM classification and conservative policy workflow with full SQLite audit history.",
    implementation: [
      "Streamed prerecorded MIT-BIH Record 100 ECG frames at 250 Hz over FastAPI WebSockets for interactive frontend visualization.",
      "Implemented experimental LightGBM artefact feature classification and categorical HIGH / REVIEW / UNRELIABLE trust routing.",
      "Persisted structured event-review audit trails in SQLite with JSON/CSV evidence export inside a React + TypeScript interface.",
    ],
    highlights: [
      "250 Hz WebSocket ECG replay stream",
      "Transparent HIGH / REVIEW / UNRELIABLE trust policy",
      "SQLite review history & JSON/CSV export",
    ],
    github: "https://github.com/RAMKISHORMB/Rhythm-Trace",
    tags: [
      "Python",
      "FastAPI",
      "WebSockets",
      "LightGBM",
      "React",
      "TypeScript",
      "SQLite",
    ],
  },
  {
    slug: "fraudguard",
    title: "FraudGuard",
    fullTitle: "FraudGuard — Financial Fraud Detection System",
    category: "Backend Risk Engine & ML Pipeline",
    summary:
      "A fraud detection prototype combining TF-IDF feature extraction, Naive Bayes classification, Java/Python risk rule evaluation, and SQL storage behind a FastAPI service.",
    problem:
      "Analyzing suspicious transaction patterns requires combining fast probabilistic text/feature classification with transparent rule checks behind structured API endpoints.",
    approach:
      "Paired a TF-IDF + Naive Bayes ML pipeline with a deterministic rule-based risk engine and FastAPI REST endpoints backed by relational transaction storage.",
    implementation: [
      "Built TF-IDF vectorization and Naive Bayes classification workflows alongside Java and Python rule evaluation modules.",
      "Exposed transaction analysis endpoints via a structured FastAPI backend for risk classification summaries.",
      "Integrated SQL/MySQL schema management (`schema.sql`) and RAG explainability support for analytical context.",
    ],
    highlights: [
      "TF-IDF + Naive Bayes classification",
      "Deterministic rule-based risk engine",
      "FastAPI transaction analysis endpoints",
    ],
    github:
      "https://github.com/RAMKISHORMB/FraudShield-Intelligent-Financial-Fraud-Detection-and-Risk-Analysis-System",
    tags: [
      "Python",
      "FastAPI",
      "Naive Bayes",
      "TF-IDF",
      "Rule Engine",
      "SQL",
    ],
  },
  {
    slug: "biochemx",
    title: "BioChemX",
    fullTitle: "BioChemX — Clinical Biochemistry Analysis Platform",
    category: "Full-Stack Database & Clinical Informatics",
    summary:
      "A local-first clinical biochemistry analysis and decision-support platform featuring SQLAlchemy relational storage, JWT RBAC, traceable reference intervals, explainable ML workflows, local Ollama support, and PDF reporting.",
    problem:
      "Clinical informatics prototypes often scatter reference tables, ML scripts, and patient history without relational integrity, audit logging, or traceable clinical thresholds.",
    approach:
      "Engineered a 16-module local-first FastAPI + React/TypeScript web platform uniting PostgreSQL/SQLite persistence, role-based access control, biochemical delta checks, and ReportLab PDF synthesis.",
    implementation: [
      "Designed FastAPI + Pydantic v2 APIs with SQLAlchemy 2.0 supporting PostgreSQL and persistent SQLite storage plus audit mutation logs.",
      "Implemented bcrypt password hashing, JWT role-based access control, biochemical formula evaluators, and CLSI delta-check alerts.",
      "Built a Tailwind + Recharts React/TypeScript frontend, ReportLab PDF report generation, and optional local Ollama RAG assistance.",
    ],
    highlights: [
      "SQLAlchemy 2.0 + PostgreSQL / SQLite schema",
      "JWT + bcrypt RBAC & audit logs",
      "React + TypeScript clinical charts & PDF reports",
    ],
    github:
      "https://github.com/RAMKISHORMB/BioChemX-Clinical-Biochemistry-Analysis-and-Exploration-Platform",
    tags: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "React",
      "TypeScript",
    ],
  },
];
