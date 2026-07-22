export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  profileImage: string;
  resume: string;
  availability: string;
  availabilityType: "immediate" | "notice" | "unavailable";
  seo: {
    title: string;
    description: string;
    url: string;
    ogImage: string;
    twitterHandle?: string;
    keywords: string[];
  };
}

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroStat {
  label: string;
  value: number;
  suffix?: string;
}

export interface FloatingCard {
  id: string;
  type: "kpi" | "metric" | "chart" | "code";
  title: string;
  value?: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
  code?: string;
  delay: number;
  position: { x: number; y: number };
}

/* ── DOMAIN MODELS ────────────────────────── */

export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  startYear: number;
  endYear: number | "Present";
  gpa?: string;
  highlights: string[];
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  icon: string;
  category: "award" | "competition" | "recognition";
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  type: "internship" | "freelance" | "full-time" | "part-time" | "contract";
  startDate: string;
  endDate: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface Skill {
  name: string;
  proficiency: number;
  category: string;
}

export interface SkillGroup {
  category: string;
  label: string;
  icon: string;
  skills: Skill[];
}

export type ProjectCategory = 
  | "business-intelligence"
  | "machine-learning"
  | "analytics"
  | "python"
  | "sql"
  | "web-app";

export interface ProjectMetric {
  label: string;
  value: string;
  trend: "up" | "down" | "neutral";
}

export interface CaseStudy {
  overview: string;
  problem: string;
  solution: string;
  workflow: string[];
  keyFeatures: string[];
  challenges: string;
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  thumbnail: string;
  images?: string[];
  techStack: string[];
  featured: boolean;
  github: string;
  liveDemo: string;
  metrics: ProjectMetric[];
  caseStudy?: CaseStudy;
}
