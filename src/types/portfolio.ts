export type Language = 'en' | 'ru';
export type Theme = 'light' | 'dark';

export interface LocalizedString {
  en: string;
  ru: string;
}

export type ServiceIconKey =
  | 'globe'
  | 'smartphone'
  | 'layers'
  | 'send'
  | 'workflow'
  | 'sliders'
  | 'gitBranch'
  | 'film';

export interface ServiceItem {
  id: string;
  index: string;
  icon: ServiceIconKey;
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  deliverables: {
    en: string[];
    ru: string[];
  };
  stack: string[];
}

export type SkillFocusTier = 'core' | 'production' | 'specialized';

export interface SkillItem {
  name: LocalizedString;
  focus: SkillFocusTier;
  segments: 3 | 4 | 5;
  context: LocalizedString;
}

export interface SkillCategory {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  skills: SkillItem[];
}

export type ProjectCategoryId =
  | 'all'
  | 'websites'
  | 'web-apps'
  | 'mobile-apps'
  | 'saas'
  | 'telegram'
  | 'automation'
  | 'ai';

export type ProjectVisualVariant = 'website' | 'webapp' | 'saas' | 'mobile' | 'automation' | 'telegram' | 'ai';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategoryId, 'all'>;
  title: LocalizedString;
  summary: LocalizedString;
  description: LocalizedString;
  challenge: LocalizedString;
  solution: LocalizedString;
  technologies: string[];
  image?: string;
  visualVariant: ProjectVisualVariant;
  year: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedString;
  role: LocalizedString;
  domain: LocalizedString;
  summary: LocalizedString;
  highlights: {
    en: string[];
    ru: string[];
  };
}

export interface SocialLinkItem {
  id: 'telegram' | 'whatsapp' | 'phone' | 'email';
  label: LocalizedString;
  handle: string;
  href: string;
  description: LocalizedString;
}
