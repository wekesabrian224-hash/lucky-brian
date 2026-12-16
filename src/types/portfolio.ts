export type ProjectCategory = 'All' | 'Full-Stack' | 'Backend & Infra' | 'Frontend & DX';

export interface SocialLink {
  label: string;
  href: string;
  platform: 'github' | 'linkedin' | 'x' | 'website';
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface ProfileSnapshotItem {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  role: string;
  location: string;
  timezone: string;
  availability: string;
  headline: string;
  bio: string;
  secondaryBio: string;
  email: string;
  avatarUrl?: string;
  avatarAlt?: string;
  avatarBadge?: string;
  resumeUrl: string;
  snapshot: ProfileSnapshotItem[];
  stats: HeroStat[];
  socials: SocialLink[];
}

export interface StrengthValueItem {
  id: string;
  tag: string;
  title: string;
  description: string;
}

export interface ValuesData {
  title: string;
  subtitle: string;
  storyTitle: string;
  storyParagraphs: string[];
  items: StrengthValueItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  myContribution: string;
  impact: string;
  stack: string[];
  architectureHighlights: string[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface SkillItem {
  name: string;
  context: string;
  primary?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ContactConfig {
  heading: string;
  subheading: string;
  responseTime: string;
  /** Optional Formspree or custom API endpoint for live form submissions. */
  formEndpoint?: string;
}

export interface PortfolioData {
  profile: ProfileData;
  values: ValuesData;
  projects: ProjectItem[];
  skillCategories: SkillCategory[];
  experience: ExperienceItem[];
  contact: ContactConfig;
}
