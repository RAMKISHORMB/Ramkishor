export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  handle: string;
  headline: string;
  rotatingRoles: string[];
  heroLead: string;
  heroSupport: string;
  aboutHeading: string;
  aboutSubheading: string;
  aboutParagraphs: string[];
  location: string;
  timezone: string;
  availableForWork: boolean;
  availabilityLabel: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  graduationYear: string;
  cgpa: string;
  achievement: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  duration: string;
  summary: string;
}

export interface CertificationItem {
  title: string;
  year: string;
  summary: string;
}

export type SkillDomainFilter = "all" | "fullstack" | "data-cloud" | "ai";

export interface TechGroup {
  id:
    | "frontend"
    | "backend"
    | "languages"
    | "databases"
    | "cloud"
    | "tools"
    | "ai-data";
  filter: Exclude<SkillDomainFilter, "all">;
  label: string;
  subtitle: string;
  featured?: boolean;
  items: string[];
}

export interface ProjectEntry {
  slug: string;
  title: string;
  fullTitle: string;
  category: string;
  summary: string;
  problem: string;
  approach: string;
  implementation: string[];
  highlights: string[];
  github: string;
  demoUrl?: string;
  demoLabel?: string;
  tags: string[];
  featured?: boolean;
}

export type ResumeLanguage = "en" | "ja";

export interface ResumeVariant {
  id: string;
  language: ResumeLanguage;
  languageLabel: string;
  languageLabelJa: string;
  filePath: string;
  fileName: string;
  externalUrl?: string;
  actionLabel?: string;
}

export interface ResumeCategory {
  id: "robotics" | "aiml" | "embedded";
  roleEn: string;
  roleJa: string;
  focus: string;
  variants: ResumeVariant[];
}

export interface ResumeVariantWithStatus extends ResumeVariant {
  available: boolean;
}

export interface ResumeCategoryWithStatus
  extends Omit<ResumeCategory, "variants"> {
  variants: ResumeVariantWithStatus[];
}
