import type { ProjectEntry } from "@/types/portfolio";

export const projects: ProjectEntry[] = [
  {
    slug: "clave",
    title: "CLAVE",
    fullTitle: "CLAVE — Autonomous Mobile Robot (AMR)",
    category: "Autonomous Simulation · Computer Vision · Full-Stack Engineering",
    status: "Software & Simulation Prototype",
    recognition: "Top 10 in a college engineering competition",
    summary:
      "CLAVE is a medical-waste classification and autonomous collection prototype designed to explore how computer vision, backend services, operator interfaces, and navigation simulation can work together in a healthcare environment.",
    problem:
      "Manual biomedical waste segregation can expose healthcare workers to contamination risks. Automating classification and collection workflows requires reliable connections between perception, decision-making, operator interfaces, and navigation logic.",
    approach:
      "Designed a modular software-first architecture separating visual classification, API services, operator interfaces, and virtual navigation.",
    architectureFlow: [
      "Camera / Image Input",
      "YOLO Classification",
      "FastAPI Backend",
      "Mission and Operator Interfaces",
      "Hospital-Grid Navigation Simulation",
    ],
    technologies: [
      "Python",
      "Ultralytics YOLO (best.pt)",
      "FastAPI",
      "React / Vite",
      "Flutter",
      "A* Path Planning",
    ],
    implementation: [
      "Ultralytics YOLO classification using `best.pt` across 23 declared medical-waste classes.",
      "FastAPI classification and health endpoints connecting model predictions to waste-compartment logic.",
      "React/Vite status and diagnostic web interface alongside a Flutter mission-state mobile client.",
      "Python hospital-grid simulation (`hospital_map.py`, `astar.py`) modeling A* path planning, obstacle handling, and compartment decisions.",
    ],
    highlights: [
      "23 medical-waste classes",
      "Computer vision classification",
      "Modular FastAPI backend",
      "React/Vite web & Flutter mobile UIs",
      "Simulated A* autonomous navigation",
      "Top 10 college competition recognition",
    ],
    scopeDisclaimer:
      "Software-focused prototype and hospital-grid simulation. Not a completed physical robot or clinical deployment.",
    visualSrc: "/projects/clave-banner.svg",
    architectureSrc: "/projects/clave-architecture.svg",
    github: "https://github.com/RAMKISHORMB/CLAVE",
    demoUrl:
      "https://drive.google.com/file/d/1lhuhYEUiaK52BX_Kc51Fe8D8kVBwJ_UC/view?usp=drive_link",
    demoLabel: "Project Demo",
    tags: ["YOLO", "FastAPI", "React/Vite", "Flutter", "A* Simulation", "Python"],
    featured: true,
  },
  {
    slug: "forgesight",
    title: "ForgeSight",
    fullTitle: "ForgeSight — Industrial Vision & Edge Inspection",
    category: "Industrial AI · Computer Vision · Edge Inference · Embedded Integration",
    status: "Software & Simulation Prototype",
    summary:
      "An industrial visual inspection platform integrating a YOLOv8n defect-detection baseline, ONNX Runtime export and inference, deterministic PASS/REJECT/REVIEW policy gates, an ESP32/conveyor bridge mock, and a React + TypeScript console.",
    problem:
      "Manual manufacturing inspection suffers from operator fatigue and subjective drift, while isolated vision scripts lack ONNX CPU edge portability and deterministic pass/reject safety boundaries.",
    approach:
      "Separated YOLOv8n / ONNX Runtime perception from deterministic inspection policy gates, SQLite/PostgreSQL audit logging, and a simulation-or-ESP32 sorting bridge.",
    architectureFlow: [
      "Image Capture",
      "OpenCV Preprocess",
      "YOLOv8n / ONNX Runtime",
      "Deterministic QC Policy Gate",
      "React Console & ESP32 Mock Bridge",
    ],
    technologies: [
      "Python",
      "YOLOv8n",
      "PyTorch",
      "ONNX Runtime",
      "OpenCV",
      "FastAPI",
      "React + TypeScript",
      "ESP32 Mock",
    ],
    implementation: [
      "YOLOv8n defect-detection baseline across an 8-class industrial defect taxonomy.",
      "ONNX model export (opset-17) and ONNX Runtime CPU inference pipeline.",
      "Image-processing and visual inspection pipeline with deterministic PASS/REJECT/REVIEW decision policy.",
      "ESP32/conveyor integration mock paired with a React + TypeScript operator interface and FastAPI backend.",
    ],
    highlights: [
      "YOLOv8n baseline + ONNX model export",
      "ONNX Runtime CPU edge inference",
      "Deterministic inspection policy engine",
      "ESP32/conveyor integration mock",
    ],
    scopeDisclaimer:
      "Engineering prototype verified in software simulation and mock hardware modes; not deployed in a real production factory.",
    visualSrc: "/projects/forgesight-banner.svg",
    github: "https://github.com/RAMKISHORMB/ForgeSight",
    tags: ["YOLOv8n", "ONNX Runtime", "FastAPI", "React", "TypeScript", "ESP32 Mock"],
  },
  {
    slug: "rhythm-trace",
    title: "RHYTHM-TRACE",
    fullTitle: "RHYTHM-TRACE — ECG Signal Reliability Workbench",
    category: "Biomedical Signals · Machine Learning · Real-Time Software",
    status: "Non-Clinical Research Prototype",
    recognition: "Hackathon Finalist",
    summary:
      "A Hackathon Finalist signal reliability analysis prototype combining prerecorded ECG replay, simulated motion signals, experimental machine-learning artefact classification, and trust-routing logic.",
    problem:
      "Motion artefacts and electrode pop corrupt ECG waveforms and can mislead downstream detectors if noisy windows are processed blindly without explicit signal-trust gating.",
    approach:
      "Separated prerecorded 250 Hz MIT-BIH Record 100 ECG replay (`/ws/ecg`) from simulated IMU motion context (`/ws/artifact-demo`) and conservative trust-routing rules backed by SQLite audit traceability.",
    architectureFlow: [
      "MIT-BIH 250 Hz Replay",
      "Simulated IMU Path",
      "LightGBM Artefact Classifier",
      "HIGH / REVIEW / UNRELIABLE Routing",
      "WebSocket UI & SQLite Audit",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "WebSockets",
      "LightGBM",
      "MIT-BIH",
      "React + TypeScript",
      "SQLite",
    ],
    implementation: [
      "MIT-BIH Record 100 prerecorded ECG replay resampled to 250 Hz.",
      "Simulated 1D IMU motion path paired with experimental LightGBM artefact classification.",
      "Conservative HIGH / REVIEW / UNRELIABLE signal-trust routing behind a FastAPI backend.",
      "WebSocket streaming to a React interface with append-only SQLite event-review storage.",
    ],
    highlights: [
      "Hackathon Finalist prototype",
      "MIT-BIH Record 100 250 Hz replay",
      "LightGBM artefact classification",
      "HIGH / REVIEW / UNRELIABLE trust routing",
    ],
    scopeDisclaimer:
      "Research prototype using prerecorded MIT-BIH data and simulated IMU signals. Not a clinical medical device.",
    visualSrc: "/projects/trace-banner.png",
    architectureSrc: "/projects/trace-architecture.svg",
    github: "https://github.com/RAMKISHORMB/Rhythm-Trace",
    tags: ["LightGBM", "FastAPI", "WebSockets", "MIT-BIH", "React", "SQLite"],
  },
  {
    slug: "biochemx",
    title: "BioChemX",
    fullTitle: "BioChemX — Clinical Biochemistry & ML Explorer",
    category: "Biomedical Informatics · Tabular Machine Learning · Data Engineering",
    status: "Educational & Analytical Platform",
    summary:
      "A clinical biochemistry and diabetic nephropathy data exploration platform combining deterministic biochemical calculators, tabular machine-learning workflows, relational storage, access-control features, and reporting.",
    problem:
      "Exploring clinical biochemistry indicators and renal-risk datasets in ad-hoc scripts lacks input/unit boundary guarantees, leak-free ML splits, and auditable storage.",
    approach:
      "United deterministic clinical calculators, leak-free tabular ML pipelines, SQLAlchemy relational persistence, JWT role-based access control, and Recharts reporting inside a FastAPI + React/TypeScript platform.",
    architectureFlow: [
      "Analyte / Dataset Input",
      "Biochemical Calculators",
      "Tabular ML Pipeline",
      "SQLAlchemy + PostgreSQL + JWT RBAC",
      "React + Recharts Reporting",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "JWT RBAC",
      "React + TypeScript",
      "Recharts",
    ],
    implementation: [
      "Deterministic biochemical calculators with explicit unit and invalid-input validation.",
      "Data preprocessing, analysis, and tabular ML pipelines designed around leak-free validation.",
      "SQLAlchemy relational persistence backed by PostgreSQL (plus SQLite support) and JWT role access control.",
      "React and TypeScript interface with Recharts analyte reporting.",
    ],
    highlights: [
      "Biochemical calculators & diabetic nephropathy exploration",
      "Tabular ML pipelines",
      "SQLAlchemy + PostgreSQL + JWT RBAC",
      "React + TypeScript & Recharts reporting",
    ],
    scopeDisclaimer:
      "Educational and research workbench only. Not clinically validated or intended for patient care.",
    github:
      "https://github.com/RAMKISHORMB/BioChemX-Clinical-Biochemistry-Analysis-and-Exploration-Platform",
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "Recharts"],
  },
  {
    slug: "fraudguard",
    title: "FraudGuard",
    fullTitle: "FraudGuard — NLP & Rule-Based Fraud Detection Prototype",
    category: "Applied NLP · Classification · Risk Analysis",
    status: "Experimental ML Prototype",
    summary:
      "An NLP-based financial fraud detection prototype combining TF-IDF feature extraction, Naive Bayes classification, rule-based risk checks, MySQL storage, and FastAPI endpoints.",
    problem:
      "Screening suspicious financial transactions requires combining lightweight textual pattern modeling with explicit rule checks behind structured API endpoints.",
    approach:
      "Combined TF-IDF vectorization and Naive Bayes classification with a deterministic rule engine backed by MySQL storage and FastAPI integration.",
    architectureFlow: [
      "Transaction Input",
      "TF-IDF Feature Extraction",
      "Naive Bayes + Rule Engine",
      "MySQL Persistence",
      "FastAPI Risk Summary",
    ],
    technologies: [
      "Python",
      "TF-IDF",
      "Naive Bayes",
      "Rule Engine",
      "MySQL",
      "FastAPI",
    ],
    implementation: [
      "Evaluated on approximately 10,000 transaction records from Kaggle.",
      "TF-IDF feature extraction paired with Naive Bayes classification in Python.",
      "Rule-based risk analysis layered alongside ML classification.",
      "MySQL persistence (`schema.sql`) and FastAPI transaction analysis integration.",
    ],
    highlights: [
      "~10,000 transaction records analyzed",
      "TF-IDF + Naive Bayes classification",
      "Rule-based risk checks + MySQL",
      "~82% prototype-reported precision",
    ],
    evaluationNote:
      "Reported evaluation: approximately 82% precision in prototype testing. This metric depends on the dataset, train/test split methodology, and evaluation conditions, and is not a universal production guarantee.",
    scopeDisclaimer:
      "Experimental ML prototype; evaluation figures depend on dataset and split methodology.",
    github:
      "https://github.com/RAMKISHORMB/FraudShield-Intelligent-Financial-Fraud-Detection-and-Risk-Analysis-System",
    tags: ["TF-IDF", "Naive Bayes", "Rule Engine", "MySQL", "FastAPI", "Python"],
  },
];
