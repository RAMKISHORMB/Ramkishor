import type { ProjectEntry } from "@/types/portfolio";

export const projects: ProjectEntry[] = [
  {
    slug: "forgesight",
    title: "ForgeSight",
    category: "Computer Vision & Robotics",
    summary:
      "End-to-end industrial visual inspection and autonomous robotic sorting platform connecting YOLOv8n defect detection, ONNX Runtime edge inference, deterministic QC rules, ESP32 actuation, and a React console.",
    github: "https://github.com/RAMKISHORMB/ForgeSight",
    tags: ["Python", "FastAPI", "YOLOv8", "ONNX Runtime", "React", "TypeScript", "ESP32"],
    featured: true,
  },
  {
    slug: "clave",
    title: "CLAVE",
    category: "Healthcare Robotics & AI",
    summary:
      "Autonomous Mobile Robot (AMR) prototype for medical-waste classification and collection workflows combining YOLO vision, a FastAPI inference service, React and Flutter clients, and an A* hospital grid simulation.",
    github: "https://github.com/RAMKISHORMB/CLAVE",
    demoUrl:
      "https://drive.google.com/file/d/1lhuhYEUiaK52BX_Kc51Fe8D8kVBwJ_UC/view?usp=drive_link",
    demoLabel: "Project Demo",
    tags: ["YOLO", "FastAPI", "React", "Flutter", "Python", "A* Simulation"],
  },
  {
    slug: "rhythm-trace",
    title: "RHYTHM — TRACE",
    category: "Biomedical Signal Processing",
    summary:
      "Trust-routed ECG analysis prototype pairing 250 Hz MIT-BIH WebSocket replay with experimental LightGBM artefact classification, transparent signal-trust states, and SQLite audit traceability.",
    github: "https://github.com/RAMKISHORMB/Rhythm-Trace",
    tags: ["Python", "FastAPI", "WebSocket", "LightGBM", "React", "TypeScript", "SQLite"],
  },
  {
    slug: "fraudguard",
    title: "FraudGuard",
    category: "FinTech & Machine Learning",
    summary:
      "Financial fraud detection and risk analysis system combining TF-IDF feature extraction, Naive Bayes classification, and a rule-based detection engine behind a FastAPI service.",
    github:
      "https://github.com/RAMKISHORMB/FraudShield-Intelligent-Financial-Fraud-Detection-and-Risk-Analysis-System",
    tags: ["Python", "FastAPI", "Naive Bayes", "TF-IDF", "Rule Engine"],
  },
  {
    slug: "biochemx",
    title: "BioChemX",
    category: "Clinical Informatics & ML",
    summary:
      "Local-first clinical biochemistry analysis and decision-support platform featuring SQLAlchemy relational storage, traceable reference intervals, local Ollama support, ReportLab PDF reports, and explainable ML workflows.",
    github:
      "https://github.com/RAMKISHORMB/BioChemX-Clinical-Biochemistry-Analysis-and-Exploration-Platform",
    tags: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "React", "TypeScript"],
  },
  {
    slug: "robotraverse",
    title: "RoboTraverse",
    category: "Embedded Systems & Robotics",
    summary:
      "Software-in-the-loop autonomous obstacle-avoiding robot platform integrating differential-drive 2D physics simulation, ultrasonic raycasting, a 14-state navigation FSM, FastAPI telemetry, and ESP32 Embedded C++ firmware.",
    github:
      "https://github.com/RAMKISHORMB/OBSTACLE-AVOIDING-ROBOTT",
    tags: ["ESP32", "Embedded C++", "PlatformIO", "Python", "FastAPI", "React"],
  },
];
