export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  handle: string;
  portraitSrc: string;
  portraitAlt: string;
  domainsLine: string;
  heroTagline: string;
  heroDescription: string;
  brandIntro: string[];
  aboutTitle: string;
  aboutHeadline: string;
  aboutParagraphs: string[];
  location: string;
  timezone: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  portfolioUrl: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  department: string;
  specialization: string;
  period: string;
  graduationYear: string;
  cgpa: string;
  achievement: string;
  academicInterests: string[];
}

export interface ExperienceBreakdownColumn {
  title: string;
  items: string[];
}

export interface ExperienceEntry {
  indexLabel: string;
  organization: string;
  role: string;
  period: string;
  typeLabel: string;
  summary: string;
  breakdown: ExperienceBreakdownColumn[];
  tags: string[];
}

export interface SpecializationArea {
  id: "ai-cv" | "robotics" | "fullstack" | "embedded";
  code: string;
  title: string;
  description: string;
  technologies: Array<{
    name: string;
    learning?: boolean;
  }>;
  relatedItems: Array<{
    label: string;
    href: string;
  }>;
  scopeNote?: string;
}

export type EvidenceLevel =
  | "Applied Systems"
  | "Core Engineering"
  | "Advanced R&D";

export interface CapabilityTechnology {
  id: string;
  name: string;
  usedFor: string;
  howApplied: string;
  projects: string[];
  level: EvidenceLevel;
}

export interface CapabilityGroup {
  id: string;
  code: string;
  title: string;
  capabilities: string[];
  evidenceLabel: string;
  technologies: CapabilityTechnology[];
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  issuer: string;
  period: string;
  description: string;
  proofUrl?: string;
  proofLabel?: string;
}

export interface VisualArchiveItem {
  id: string;
  slug: string;
  title: string;
  project: string;
  kind: string;
  caption: string;
  imageSrc?: string;
  preferAnimated?: boolean;
  repoUrl: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  fullTitle: string;
  category: string;
  status: string;
  recognition?: string;
  summary: string;
  problem: string;
  approach: string;
  architectureFlow: string[];
  technologies: string[];
  implementation: string[];
  highlights: string[];
  evaluationNote?: string;
  scopeDisclaimer: string;
  visualSrc?: string;
  architectureSrc?: string;
  github: string;
  demoUrl?: string;
  demoLabel?: string;
  tags: string[];
  featured?: boolean;
}

export interface ResumeVariant {
  id: string;
  language: "en" | "ja";
  languageLabel: string;
  languageLabelJa: string;
  externalUrl: string;
  actionLabel: string;
}

export interface ResumeCategory {
  id: "robotics" | "aiml" | "embedded";
  roleEn: string;
  roleJa: string;
  focus: string;
  variants: ResumeVariant[];
}

export interface SignatureTechLayer {
  id: string;
  name: string;
  role: string;
  details: string[];
  accent?: string;
}

export interface SignatureTimelineStep {
  step: number;
  title: string;
  detail: string;
  status: string;
}

export interface SignatureAchievementItem {
  id:
    | "queuelab"
    | "taskops"
    | "linux-devops-lab"
    | "orcaster-pr-116"
    | "published-patent"
    | "hennge-gip";
  number: string;
  title: string;
  subtitle: string;
  category: string;
  statusBadge: string;
  summary: string;
  engineeringDetails: string[];
  verifiedHighlights: string[];
  techStack: string[];
  repoUrl?: string;
  referenceUrl?: string;
  referenceLabel?: string;
  scopeNote: string;
}

export interface QueueLabScenario {
  id: "normal" | "retry" | "dlq" | "recovery";
  label: string;
  badge: string;
  description: string;
  packetPath: string[];
  activeNodeIds: string[];
  statusLines: string[];
}

export interface TaskOpsFlowMode {
  id: "auth-jwt" | "task-crud" | "multi-user";
  label: string;
  endpoint: string;
  summary: string;
  steps: string[];
}

export interface LinuxLabCommandDemo {
  id: "sysmon" | "backup" | "docker" | "healthcheck" | "ci";
  command: string;
  category: string;
  description: string;
  outputLines: string[];
}

export interface LinuxLabModuleSummary {
  code: string;
  title: string;
  focus: string;
}
