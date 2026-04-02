export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface ProfessionalProfile {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  domains: string[];
  email?: string;
  socialLinks: SocialLink[];
}

export interface ExpertiseArea {
  title: string;
  description: string;
  icon?: string;
}

export interface ProjectEntry {
  title: string;
  description: string;
  tags: string[];
  url?: string;
  image?: string;
  featured?: boolean;
}

export interface StudyMilestone {
  title: string;
  description?: string;
  institution?: string;
  period: string;
}

export interface ProfessionalMetric {
  label: string;
  value: string;
  context?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  isExternal?: boolean;
}
