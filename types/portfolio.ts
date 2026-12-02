export interface NavItem {
  label: string;
  href: string;
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  handle: string;
  headline: string;
  morphingRoles: string[];
  bio: string;
  aboutIntro: string;
  focusAreas: string[];
  timezone: string;
  availableForWork: boolean;
  availabilityLabel: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  graduationYear: string;
  cgpa: string;
  achievement: string;
}

export interface ExperienceItem {
  organization: string;
  role: string;
}

export interface CertificationItem {
  title: string;
  year: string;
}

export interface SocialLink {
  name: string;
  label: string;
  href: string;
  logo: string;
  invertInDark?: boolean;
}

export interface TechGroup {
  id: "ai-cv" | "robotics-embedded" | "backend-fullstack" | "data-cloud";
  label: string;
  subtitle: string;
  items: string[];
}

export interface ProjectEntry {
  slug: string;
  title: string;
  category: string;
  summary: string;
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

export interface ResumeCategoryWithStatus extends Omit<ResumeCategory, "variants"> {
  variants: ResumeVariantWithStatus[];
}
