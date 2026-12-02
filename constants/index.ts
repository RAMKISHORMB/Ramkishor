import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  ProfileInfo,
  SocialLink,
  TechGroup,
} from "@/types/portfolio";

export const navLinks: NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#domains" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#projects" },
  { label: "Resume", href: "/#resumes" },
  { label: "Contact", href: "/#contact" },
];

export const profile: ProfileInfo = {
  name: "RAMKISHOR M B",
  shortName: "RAMKISHOR M B",
  handle: "@RAMKISHORMB",
  headline: "AI, Robotics & Embedded Systems Engineer",
  morphingRoles: ["AI Systems", "Robotics", "Embedded"],
  bio: "B.Tech CSE (Medical Engineering) undergraduate at SRM Institute of Science & Technology, Trichy, building practical systems across computer vision, embedded firmware, and autonomous software.",
  aboutIntro:
    "I am an engineering undergraduate focused on bridging perception algorithms, real-time telemetry, and embedded hardware control. Across academic research prototypes and internship work, my focus spans robotics simulation, vision-based inspection, signal processing, and deterministic firmware architectures.",
  focusAreas: [
    "Robotics",
    "Computer Vision",
    "Embedded Systems",
    "Autonomous Systems",
  ],
  timezone: "Asia/Kolkata",
  availableForWork: true,
  availabilityLabel: "Open to engineering opportunities",
  email: "mbramkishor@gmail.com",
  githubUrl: "https://github.com/RAMKISHORMB",
  linkedinUrl: "https://www.linkedin.com/in/ramkishor-m-b-8832a8348/",
};

export const education: EducationItem = {
  institution: "SRM Institute of Science & Technology, Trichy",
  degree: "B.Tech CSE (Medical Engineering)",
  period: "2024–2028",
  graduationYear: "2028",
  cgpa: "9.54 / 10",
  achievement: "Department Topper for four consecutive semesters",
};

export const experience: ExperienceItem[] = [
  {
    organization: "CodeTech IT Solutions",
    role: "Embedded Systems Developer Intern",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "AWS Generative AI",
    year: "2026",
  },
];

export const techGroups: TechGroup[] = [
  {
    id: "ai-cv",
    label: "AI & Computer Vision",
    subtitle: "Perception, classification, and edge model inference",
    items: ["Python", "PyTorch", "YOLOv8", "ONNX Runtime", "LightGBM", "TF-IDF"],
  },
  {
    id: "robotics-embedded",
    label: "Robotics & Embedded Systems",
    subtitle: "Firmware control, path planning, and hardware-in-the-loop",
    items: ["ESP32", "Embedded C++", "PlatformIO", "A* Path Planning", "PWM Control"],
  },
  {
    id: "backend-fullstack",
    label: "Backend & Application Interfaces",
    subtitle: "Typed APIs, real-time streaming, and monitoring consoles",
    items: ["FastAPI", "React", "TypeScript", "Next.js", "WebSockets", "SQLAlchemy"],
  },
  {
    id: "data-cloud",
    label: "Data Storage & Cloud",
    subtitle: "Relational persistence and cloud AI foundations",
    items: ["PostgreSQL", "SQLite", "AWS Generative AI", "Tailwind CSS"],
  },
];

export const dailyTools = [
  {
    title: "VS Code",
    className: "p-2.5",
    href: "/icons/vscode.svg",
  },
  {
    title: "GitHub",
    className: "p-2",
    href: "/icons/github.svg",
  },
  {
    title: "Vercel",
    className: "p-1.5",
    href: "/icons/vercel.svg",
  },
  {
    title: "Figma",
    className: "p-2",
    href: "/icons/figma_logo.svg",
  },
];

export const socials: SocialLink[] = [
  {
    name: "Email",
    label: "Email mbramkishor@gmail.com",
    href: "mailto:mbramkishor@gmail.com",
    logo: "/icons/gmail.svg",
    invertInDark: false,
  },
  {
    name: "GitHub",
    label: "GitHub profile",
    href: "https://github.com/RAMKISHORMB",
    logo: "/icons/github.svg",
    invertInDark: true,
  },
  {
    name: "LinkedIn",
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/ramkishor-m-b-8832a8348/",
    logo: "/icons/linkdin.svg",
    invertInDark: true,
  },
];
