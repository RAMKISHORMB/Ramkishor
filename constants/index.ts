import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  NavItem,
  ProfileInfo,
  TechGroup,
} from "@/types/portfolio";

export const navLinks: NavItem[] = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "resumes", label: "Resume", href: "/#resumes" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export const profile: ProfileInfo = {
  name: "RAMKISHOR M B",
  shortName: "RAMKISHOR M B",
  handle: "@RAMKISHORMB",
  headline: "Full-Stack Developer & Software Engineer",
  rotatingRoles: [
    "Full-Stack Developer",
    "Backend Developer",
    "Software Engineer",
    "AI & Software Enthusiast",
  ],
  heroLead:
    "I build modern web applications, robust backend systems, and intelligent software experiences.",
  heroSupport:
    "I'm a Computer Science undergraduate at SRM Institute of Science and Technology, graduating in 2028. I enjoy developing complete software products — from intuitive frontend experiences and reliable backend APIs to database-driven applications and cloud deployment workflows.",
  aboutHeading: "About Me",
  aboutSubheading: "Curious Engineer. Continuous Learner. Software Builder.",
  aboutParagraphs: [
    "I am a Computer Science undergraduate at SRM Institute of Science and Technology with a strong interest in full-stack development, backend engineering, and modern software systems.",
    "I enjoy turning ideas into functional applications by working across frontend interfaces, backend services, APIs, databases, and software integrations.",
    "Through my academic and independent projects, I have explored application development, computer vision, machine learning, real-time communication, and database-backed systems.",
    "I believe in learning by building, understanding problems deeply, and continuously improving the quality of the software I develop. My broader engineering interests include AI, healthcare technology, computer vision, and intelligent automation.",
  ],
  location: "Tiruchirappalli, India",
  timezone: "Asia/Kolkata",
  availableForWork: true,
  availabilityLabel: "OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES",
  email: "mbramkishor@gmail.com",
  githubUrl: "https://github.com/RAMKISHORMB",
  linkedinUrl: "https://linkedin.com/in/ramkishor-m-b-8832a8348/",
};

export const education: EducationItem = {
  institution: "SRM Institute of Science & Technology, Tiruchirappalli",
  location: "Tiruchirappalli, India",
  degree: "B.Tech CSE (Medical Engineering)",
  period: "2024–2028",
  graduationYear: "2028",
  cgpa: "9.54/10",
  achievement: "Department Topper for four consecutive semesters",
};

export const experience: ExperienceItem[] = [
  {
    organization: "CodeTech IT Solutions",
    role: "Embedded Systems Developer Intern",
    duration: "November 3 – December 1, 2026",
    summary:
      "Worked on practical engineering development and embedded systems-related implementation, strengthening technical problem-solving and hands-on development experience.",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "AWS Generative AI",
    year: "2026",
    summary:
      "Cloud generative AI concepts, model workflows, and cloud deployment foundations.",
  },
];

export const techGroups: TechGroup[] = [
  {
    id: "frontend",
    filter: "fullstack",
    label: "Frontend Development",
    subtitle: "Interactive UI architecture, state flow, and responsive interfaces",
    featured: true,
    items: [
      "HTML5",
      "CSS3",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    id: "backend",
    filter: "fullstack",
    label: "Backend Development",
    subtitle: "REST services, real-time streaming, ORM persistence, and RBAC auth",
    featured: true,
    items: [
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "SQLAlchemy",
      "JWT & RBAC Auth",
    ],
  },
  {
    id: "languages",
    filter: "fullstack",
    label: "Programming Languages",
    subtitle: "Multi-paradigm implementation across web, backend, and systems code",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C", "C++", "SQL"],
  },
  {
    id: "databases",
    filter: "data-cloud",
    label: "Databases",
    subtitle: "Relational schema design, audit trails, and transactional storage",
    items: [
      "PostgreSQL",
      "SQLite",
      "MySQL",
      "Relational Database Concepts",
    ],
  },
  {
    id: "cloud",
    filter: "data-cloud",
    label: "Cloud & Deployment",
    subtitle: "Containerized builds, CI pipelines, and managed production hosting",
    items: [
      "AWS",
      "Vercel",
      "Cloud Deployment",
      "Environment Configuration",
    ],
  },
  {
    id: "tools",
    filter: "data-cloud",
    label: "Development Tools",
    subtitle: "Version control, containers, API verification, and OS workflows",
    items: ["Git", "GitHub", "Docker", "Linux", "Ubuntu", "VS Code", "Postman"],
  },
  {
    id: "ai-data",
    filter: "ai",
    label: "AI & Data Technologies",
    subtitle: "Practical model inference, signal processing, and feature pipelines",
    items: [
      "PyTorch",
      "YOLO",
      "ONNX Runtime",
      "LightGBM",
      "Machine Learning",
      "Computer Vision",
      "Data Processing",
    ],
  },
];
