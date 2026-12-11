import type {
  AchievementItem,
  CapabilityGroup,
  EducationItem,
  ExperienceEntry,
  NavItem,
  ProfileInfo,
  SpecializationArea,
  VisualArchiveItem,
} from "@/types/portfolio";

export const navLinks: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  {
    id: "signature-achievements",
    label: "Highlights",
    href: "/#signature-achievements",
  },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "open-source", label: "Open Source", href: "/#open-source" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "achievements", label: "Achievements", href: "/#achievements" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const profile: ProfileInfo = {
  name: "RAMKISHOR M B",
  shortName: "RAMKISHOR M B",
  handle: "@RAMKISHORMB",
  portraitSrc: "/images/ramkishor-portrait.jpg",
  portraitAlt: "Portrait photograph of RAMKISHOR M B",
  domainsLine: "AI · Robotics · Computer Vision · Full-Stack Engineering",
  heroTagline:
    "Engineering intelligent systems that connect software with the physical world.",
  heroDescription:
    "CSE (Medical Engineering) undergraduate at SRM Institute of Science and Technology (Class of 2028) building AI, computer vision, autonomous simulation, and full-stack software systems.",
  brandIntro: [
    "Engineering at the intersection of Artificial Intelligence, Robotics Simulation, Computer Vision, and Full-Stack Architecture.",
    "Turning perception models, fast APIs, and responsive interfaces into cohesive, testable systems.",
  ],
  aboutTitle: "Engineering Story & Direction",
  aboutHeadline:
    "Turning Complex Technical Ideas Into Working Intelligent Systems",
  aboutParagraphs: [
    "I'm an engineering builder in CSE (Medical Engineering) at SRM Institute of Science and Technology (Class of 2028) working at the convergence of AI, Robotics, Computer Vision, and Full-Stack Software.",
    "Rather than stopping at standalone scripts, I architect complete software loops — training visual and signal models, wrapping them in deterministic APIs, and shipping responsive operator consoles alongside embedded and simulation bridges.",
    "My focus is pushing toward autonomous physical AI, real-time ROS 2 distributed stacks, edge-quantized vision, and dependable software infrastructure.",
  ],
  location: "Tiruchirappalli, India",
  timezone: "Asia/Kolkata",
  email: "mbramkishor@gmail.com",
  githubUrl: "https://github.com/RAMKISHORMB",
  linkedinUrl: "https://linkedin.com/in/ramkishor-m-b-8832a8348/",
  portfolioUrl: "https://ramkishor.vercel.app/",
};

export const education: EducationItem = {
  institution: "SRM Institute of Science and Technology",
  location: "Tiruchirappalli, India",
  degree: "B.Tech — Computer Science and Engineering (Medical Engineering)",
  department: "Computer Science & Engineering",
  specialization: "Medical Engineering",
  period: "2024–2028",
  graduationYear: "2028",
  cgpa: "9.54/10",
  achievement: "Department Topper for four consecutive semesters",
  academicInterests: [
    "Data Structures & Algorithms",
    "Object-Oriented Programming",
    "Database Systems",
    "Machine Learning",
    "Computer Vision",
    "Embedded Systems",
    "Biomedical Signal Processing",
  ],
};

export const experienceEntries: ExperienceEntry[] = [
  {
    indexLabel: "01",
    organization: "CodeTech IT Solutions",
    role: "Embedded Systems Developer Intern",
    period: "November 3 – December 1, 2026",
    typeLabel: "Internship Experience",
    summary:
      "Completed an embedded systems internship focused on microcontroller architecture, Embedded C, digital interfacing, and deterministic hardware-software workflows.",
    breakdown: [
      {
        title: "Embedded Firmware",
        items: [
          "Developed Embedded C modules and structured microcontroller workflows.",
          "Implemented pin-mapped GPIO control and hardware-interface exercises.",
        ],
      },
      {
        title: "System Integration",
        items: [
          "Connected software logic cleanly to digital sensor and actuator patterns.",
          "Applied systematic debugging across serial telemetry and I/O routines.",
        ],
      },
      {
        title: "Engineering Discipline",
        items: [
          "Documented module boundaries cleanly for maintainable firmware behavior.",
          "Reinforced low-level memory and hardware timing awareness.",
        ],
      },
    ],
    tags: ["Embedded C", "Microcontrollers", "GPIO", "Hardware Interfacing"],
  },
];

export const specializations: SpecializationArea[] = [
  {
    id: "ai-cv",
    code: "DOMAIN 01",
    title: "AI & Computer Vision",
    description:
      "Multi-class object detection, quantized CPU edge pipelines, signal classification, and deterministic inspection policies.",
    technologies: [
      { name: "Python" },
      { name: "YOLO / YOLOv8" },
      { name: "PyTorch" },
      { name: "OpenCV" },
      { name: "ONNX Runtime" },
      { name: "LightGBM" },
      { name: "Scikit-learn" },
    ],
    relatedItems: [
      { label: "Vision Prototype", href: "/#project-clave" },
      { label: "Edge Inspection", href: "/#project-forgesight" },
    ],
  },
  {
    id: "robotics",
    code: "DOMAIN 02",
    title: "Robotics & Autonomous Systems",
    description:
      "Autonomous mobile navigation logic, A* grid path planning, ROS 2 DDS middleware workflows, and virtual robot simulation.",
    technologies: [
      { name: "C++" },
      { name: "Python" },
      { name: "A* Path Planning" },
      { name: "ROS 2 DDS Architecture" },
      { name: "Nav2 & Obstacle Logic" },
      { name: "Simulation Workflows" },
    ],
    relatedItems: [{ label: "AMR Simulation", href: "/#project-clave" }],
    scopeNote:
      "Simulation-first autonomy combining custom Python A* grid navigation with ROS 2 distributed architecture workflows.",
  },
  {
    id: "fullstack",
    code: "DOMAIN 03",
    title: "Full-Stack & Backend Engineering",
    description:
      "Typed REST APIs, real-time WebSocket streaming, relational ORM persistence, RBAC security, and operator dashboards.",
    technologies: [
      { name: "FastAPI" },
      { name: "WebSockets" },
      { name: "React" },
      { name: "Next.js" },
      { name: "TypeScript" },
      { name: "Flutter" },
      { name: "PostgreSQL" },
      { name: "SQLAlchemy" },
    ],
    relatedItems: [
      { label: "Streaming Workbench", href: "/#project-rhythm-trace" },
      { label: "Clinical Data Platform", href: "/#project-biochemx" },
    ],
  },
  {
    id: "embedded",
    code: "DOMAIN 04",
    title: "Embedded & Edge Systems",
    description:
      "Microcontroller interfacing, GPIO control, ONNX CPU inference deployment, and serial/HTTP hardware-to-cloud bridges.",
    technologies: [
      { name: "Embedded C" },
      { name: "C++" },
      { name: "ESP32" },
      { name: "Arduino" },
      { name: "GPIO" },
      { name: "ONNX Runtime" },
      { name: "Serial / HTTP Bridge" },
    ],
    relatedItems: [
      { label: "Internship Experience", href: "/#experience" },
      { label: "Edge Bridge Prototype", href: "/#project-forgesight" },
    ],
  },
];

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: "robotics-sim",
    code: "A",
    title: "Robotics, Autonomy & Simulation",
    capabilities: [
      "A* path planning & Manhattan-distance grid routing",
      "Autonomous Mobile Robot (AMR) mission simulation",
      "Dynamic obstacle avoidance & state workflows",
      "ROS 2 node-topic-service graph design",
    ],
    evidenceLabel: "Autonomous Systems & Navigation",
    technologies: [
      {
        id: "astar",
        name: "A* Path Planning",
        usedFor: "Deterministic shortest-path routing across occupied grid maps.",
        howApplied:
          "Built Manhattan-distance A* planner logic driving multi-waypoint rover simulations.",
        projects: ["CLAVE"],
        level: "Applied Systems",
      },
      {
        id: "amr-sim",
        name: "AMR & Grid Simulation",
        usedFor: "End-to-end navigation, mission dispatch, and obstacle simulation.",
        howApplied:
          "Simulated virtual hospital floor maps, collection routing, and battery/compartment states in Python.",
        projects: ["CLAVE"],
        level: "Applied Systems",
      },
      {
        id: "ros2",
        name: "ROS 2 · DDS Middleware",
        usedFor: "Distributed robotics nodes, asynchronous topics, services, and Nav2 stacks.",
        howApplied:
          "Structuring modular robotics packages across perception, localization, and motion control in C++ and Python.",
        projects: ["Autonomy Stack"],
        level: "Advanced R&D",
      },
    ],
  },
  {
    id: "cv-ml",
    code: "B",
    title: "Computer Vision & Machine Learning",
    capabilities: [
      "YOLO multi-class object & defect detection",
      "ONNX export & quantized CPU edge inference",
      "Signal & tabular feature engineering workflows",
      "Deterministic model gate policies & evaluation",
    ],
    evidenceLabel: "Perception & Inference Pipelines",
    technologies: [
      {
        id: "yolo",
        name: "YOLO / YOLOv8",
        usedFor: "Real-time spatial object detection and multi-class recognition.",
        howApplied:
          "Trained/deployed 23-class biomedical waste models and 8-class industrial defect detectors.",
        projects: ["CLAVE", "ForgeSight"],
        level: "Applied Systems",
      },
      {
        id: "pytorch",
        name: "PyTorch · OpenCV",
        usedFor: "Letterbox image preprocessing, tensor transforms & checkpoint export.",
        howApplied:
          "Engineered preprocessing pipelines and PyTorch-to-ONNX opset-17 export automation.",
        projects: ["ForgeSight", "CLAVE"],
        level: "Applied Systems",
      },
      {
        id: "onnx",
        name: "ONNX Runtime",
        usedFor: "Hardware-agnostic low-latency CPU neural inference.",
        howApplied:
          "Benchmarking portable ONNX graph inference feeding deterministic QC pass/reject gates.",
        projects: ["ForgeSight"],
        level: "Applied Systems",
      },
      {
        id: "lightgbm",
        name: "LightGBM · Scikit-learn",
        usedFor: "High-speed gradient boosting, TF-IDF vectorization & Bayes risk scoring.",
        howApplied:
          "Trained 5-class ECG artefact trust classifiers and NLP/rule fraud screening pipelines.",
        projects: ["RHYTHM-TRACE", "FraudGuard"],
        level: "Applied Systems",
      },
    ],
  },
  {
    id: "backend-api",
    code: "C",
    title: "Backend & Distributed APIs",
    capabilities: [
      "FastAPI asynchronous REST services & Pydantic validation",
      "Real-time WebSocket telemetry & binary streaming",
      "JWT Role-Based Access Control (RBAC) & security headers",
      "Containerized multi-service Docker deployments",
    ],
    evidenceLabel: "APIs, Streaming & Service Architecture",
    technologies: [
      {
        id: "python-core",
        name: "Python · FastAPI",
        usedFor: "Strict schema-validated REST APIs and ML inference microservices.",
        howApplied:
          "Architected FastAPI backends with Pydantic v2 schemas, rate limiting, and audit logging.",
        projects: ["QueueLab", "TaskOps", "RHYTHM-TRACE", "CLAVE"],
        level: "Applied Systems",
      },
      {
        id: "redis-queues",
        name: "Redis · Async Queues",
        usedFor: "Asynchronous job dispatch, retry backoff scheduling, and Dead-Letter Queue isolation.",
        howApplied:
          "Decoupled API ingress from worker loops with at-least-once processing and orphan lease sweeps.",
        projects: ["QueueLab"],
        level: "Applied Systems",
      },
      {
        id: "websockets",
        name: "WebSockets",
        usedFor: "Low-latency full-duplex streaming from Python services to operator UIs.",
        howApplied:
          "Streamed 250 Hz ECG waveforms and live motion-artefact channels to browser canvases.",
        projects: ["RHYTHM-TRACE"],
        level: "Applied Systems",
      },
      {
        id: "security-auth",
        name: "JWT Auth & RBAC",
        usedFor: "Stateless session security and role-gated analytical endpoints.",
        howApplied:
          "Implemented bcrypt password hashing, JWT validation, and path-safe upload controls.",
        projects: ["BioChemX"],
        level: "Core Engineering",
      },
    ],
  },
  {
    id: "frontend-apps",
    code: "D",
    title: "Frontend & Operator Consoles",
    capabilities: [
      "Responsive React, Vite & Next.js App Router applications",
      "TypeScript state architecture & interactive visualizations",
      "Cross-platform Flutter mobile mission interfaces",
    ],
    evidenceLabel: "Web & Mobile Engineering",
    technologies: [
      {
        id: "react-nextjs",
        name: "React · Vite · Next.js",
        usedFor: "High-density operator consoles, interactive charts, and SSR web apps.",
        howApplied:
          "Built live telemetry UIs, Recharts dashboards, and interactive portfolio experiences.",
        projects: ["CLAVE", "ForgeSight", "RHYTHM-TRACE"],
        level: "Applied Systems",
      },
      {
        id: "typescript",
        name: "TypeScript",
        usedFor: "End-to-end static type safety across UI components and API clients.",
        howApplied:
          "Enforced strict typed contracts across inspection consoles and frontend hooks.",
        projects: ["ForgeSight", "RHYTHM-TRACE", "BioChemX"],
        level: "Applied Systems",
      },
      {
        id: "flutter",
        name: "Flutter",
        usedFor: "Cross-platform mobile control and diagnostic clients.",
        howApplied:
          "Created mobile mission-status interfaces communicating with FastAPI services.",
        projects: ["CLAVE"],
        level: "Applied Systems",
      },
    ],
  },
  {
    id: "databases",
    code: "E",
    title: "Databases & Data Engineering",
    capabilities: [
      "Relational schema design, indexing & Alembic migrations",
      "PostgreSQL, SQLite & MySQL persistence patterns",
      "Append-only event audit trails & analytical reporting",
    ],
    evidenceLabel: "Persistence & Schema Architecture",
    technologies: [
      {
        id: "postgresql",
        name: "PostgreSQL · Alembic",
        usedFor: "Production transactional persistence and zero-downtime schema versioning.",
        howApplied:
          "Configured containerized PostgreSQL databases, composite indexes, and Alembic revisions.",
        projects: ["BioChemX", "ForgeSight"],
        level: "Applied Systems",
      },
      {
        id: "sqlite-mysql",
        name: "SQLite & MySQL",
        usedFor: "Embedded append-only review stores and relational transaction tables.",
        howApplied:
          "Built local audit stores and structured SQL fraud schema scripts.",
        projects: ["RHYTHM-TRACE", "FraudGuard"],
        level: "Applied Systems",
      },
      {
        id: "sqlalchemy",
        name: "SQLAlchemy 2.0",
        usedFor: "Declarative ORM modeling and type-safe query composition.",
        howApplied:
          "Designed normalized entity relationships and transactional session handlers.",
        projects: ["BioChemX", "ForgeSight"],
        level: "Applied Systems",
      },
    ],
  },
  {
    id: "embedded-tools",
    code: "F",
    title: "Embedded, Java & DevOps Tooling",
    capabilities: [
      "Embedded C firmware, ESP32 & Arduino GPIO interfacing",
      "Java programming (NPTEL 2026) & OOP fundamentals",
      "Docker Compose, Nginx proxies, Git & Linux workflows",
    ],
    evidenceLabel: "Firmware, Languages & Containers",
    technologies: [
      {
        id: "embedded-c-cpp",
        name: "C · C++ · Embedded C",
        usedFor: "Deterministic microcontroller logic, memory control & robotics idioms.",
        howApplied:
          "Applied in firmware tasks during internship and hardware-software prototypes.",
        projects: ["CodeTech Internship", "ForgeSight"],
        level: "Core Engineering",
      },
      {
        id: "java-nptel",
        name: "Java (NPTEL 2026)",
        usedFor: "Object-oriented software architecture, concurrency & collections.",
        howApplied:
          "Certified in NPTEL Java Programming alongside university DSA and OOP coursework.",
        projects: ["NPTEL Certification"],
        level: "Core Engineering",
      },
      {
        id: "esp32-arduino",
        name: "ESP32 · Arduino · GPIO",
        usedFor: "Actuator bridging, digital sensor I/O & serial/HTTP triggers.",
        howApplied:
          "Developed ESP32 sorting bridge mocks and pin-mapped actuator sketches.",
        projects: ["ForgeSight", "CodeTech Internship"],
        level: "Applied Systems",
      },
      {
        id: "git-docker-linux",
        name: "Docker · Nginx · Linux · CI",
        usedFor: "Multi-container orchestration, reverse proxies, shell automation & reproducible CI checks.",
        howApplied:
          "Shipped containerized FastAPI + PostgreSQL + React/Nginx stacks alongside 18 Linux & DevOps lab modules and upstream PR checks.",
        projects: ["TaskOps", "QueueLab", "Linux Lab", "Orcaster PR #116"],
        level: "Applied Systems",
      },
    ],
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "dept-topper",
    category: "Academic Distinction",
    title: "Department Topper — Four Consecutive Semesters",
    issuer: "SRM Institute of Science and Technology (CSE — Medical Engineering)",
    period: "2024–Present",
    description:
      "Ranked top of the department across four consecutive semesters while maintaining a cumulative 9.54/10 CGPA.",
  },
  {
    id: "clave-top10",
    category: "Competition Recognition",
    title: "Top 10 — College Engineering Competition",
    issuer: "CLAVE Autonomous Medical-Waste Prototype",
    period: "Top 10 Finalist",
    description:
      "Selected in the Top 10 for building a modular autonomous medical-waste sorting and path-planning simulation prototype.",
    proofUrl: "https://github.com/RAMKISHORMB/CLAVE",
    proofLabel: "Repository",
  },
  {
    id: "trace-finalist",
    category: "Hackathon Milestone",
    title: "Hackathon Finalist — RHYTHM-TRACE",
    issuer: "ECG Signal Reliability & Artefact Routing Prototype",
    period: "Finalist",
    description:
      "Named Hackathon Finalist for real-time 250 Hz WebSocket ECG analysis pairing LightGBM artefact detection with transparent trust routing.",
    proofUrl: "https://github.com/RAMKISHORMB/Rhythm-Trace",
    proofLabel: "Repository",
  },
];

export const certifications: AchievementItem[] = [
  {
    id: "java-nptel",
    category: "Certification",
    title: "Java Programming — NPTEL",
    issuer: "NPTEL (IIT SWAYAM)",
    period: "2026",
    description:
      "Completed NPTEL Java Programming certification covering object-oriented design, data structures, exception handling, and concurrency.",
  },
  {
    id: "aws-genai",
    category: "Certification",
    title: "AWS Generative AI Training",
    issuer: "Amazon Web Services",
    period: "2026",
    description:
      "Completed AWS Generative AI training spanning foundation model workflows, prompt engineering, and cloud AI architecture.",
  },
];

export const currentlyExploringTopics = [
  {
    title: "ROS 2 DDS & Distributed Autonomy",
    detail: "Quality-of-Service profiles, multi-node lifecycle graphs, and zero-copy intra-process IPC.",
  },
  {
    title: "Nav2, SLAM & Sensor Fusion",
    detail: "LiDAR-inertial odometry, Extended Kalman Filtering, dynamic costmaps, and trajectory planners.",
  },
  {
    title: "Vision-Language-Action (VLA) Systems",
    detail: "Multimodal physical AI connecting vision transformers directly to spatial policy reasoning.",
  },
  {
    title: "INT8 / FP16 Edge Quantization",
    detail: "ONNX Runtime graph optimizations, TensorRT calibration, and deterministic CPU/edge latency budgets.",
  },
  {
    title: "Sim-to-Real Digital Twins",
    detail: "Physics-accurate virtual environments (Gazebo / Isaac Sim) for autonomous policy stress-testing.",
  },
  {
    title: "High-Throughput Control Planes",
    detail: "Backpressure-aware WebSocket telemetry streams, async workers, and idempotent state machines.",
  },
  {
    title: "Deterministic Safety Guardrails",
    detail: "Conservative trust gating around ML inference before hardware or clinical escalation.",
  },
  {
    title: "Hardware-in-the-Loop Validation",
    detail: "Closing simulation-to-firmware loops across serial, GPIO, and microcontroller actuators.",
  },
];

export const visualArchiveItems: VisualArchiveItem[] = [
  {
    id: "clave-sim",
    slug: "clave",
    title: "CLAVE AMR & A* Simulation",
    project: "CLAVE",
    kind: "Simulation",
    caption:
      "Autonomous medical-waste rover navigating grid obstacles alongside 23-class YOLO sorting.",
    preferAnimated: true,
    repoUrl: "https://github.com/RAMKISHORMB/CLAVE",
  },
  {
    id: "clave-arch",
    slug: "clave",
    title: "CLAVE Architecture",
    project: "CLAVE",
    kind: "Architecture",
    caption:
      "System diagram connecting FastAPI classification, React/Flutter UIs, and A* routing.",
    imageSrc: "/projects/clave-architecture.svg",
    repoUrl: "https://github.com/RAMKISHORMB/CLAVE",
  },
  {
    id: "forgesight-sim",
    slug: "forgesight",
    title: "ForgeSight Defect Sorter",
    project: "ForgeSight",
    kind: "Edge Vision",
    caption:
      "YOLOv8n defect detection feeding ONNX Runtime CPU inference and deterministic sorting logic.",
    preferAnimated: true,
    repoUrl: "https://github.com/RAMKISHORMB/ForgeSight",
  },
  {
    id: "forgesight-banner",
    slug: "forgesight",
    title: "ForgeSight Pipeline",
    project: "ForgeSight",
    kind: "Visual",
    caption:
      "Industrial computer vision inspection workflow and edge ONNX execution overview.",
    imageSrc: "/projects/forgesight-banner.svg",
    repoUrl: "https://github.com/RAMKISHORMB/ForgeSight",
  },
  {
    id: "trace-sim",
    slug: "rhythm-trace",
    title: "RHYTHM-TRACE 250 Hz ECG",
    project: "RHYTHM-TRACE",
    kind: "Hackathon Finalist",
    caption:
      "MIT-BIH Record 100 ECG trace paired with LightGBM artefact detection and trust routing.",
    preferAnimated: true,
    repoUrl: "https://github.com/RAMKISHORMB/Rhythm-Trace",
  },
  {
    id: "trace-banner",
    slug: "rhythm-trace",
    title: "RHYTHM-TRACE Architecture",
    project: "RHYTHM-TRACE",
    kind: "Visual",
    caption:
      "Motion-aware ECG signal reliability streaming architecture.",
    imageSrc: "/projects/trace-banner.png",
    repoUrl: "https://github.com/RAMKISHORMB/Rhythm-Trace",
  },
  {
    id: "biochem-sim",
    slug: "biochemx",
    title: "BioChemX Analytics",
    project: "BioChemX",
    kind: "Data Platform",
    caption:
      "Biochemistry calculator and tabular ML explorer backed by SQLAlchemy & PostgreSQL.",
    preferAnimated: true,
    repoUrl:
      "https://github.com/RAMKISHORMB/BioChemX-Clinical-Biochemistry-Analysis-and-Exploration-Platform",
  },
  {
    id: "fraud-sim",
    slug: "fraudguard",
    title: "FraudGuard Risk Engine",
    project: "FraudGuard",
    kind: "NLP Classifier",
    caption:
      "TF-IDF + Naive Bayes NLP pipeline combined with deterministic rule-based screening.",
    preferAnimated: true,
    repoUrl:
      "https://github.com/RAMKISHORMB/FraudShield-Intelligent-Financial-Fraud-Detection-and-Risk-Analysis-System",
  },
];
