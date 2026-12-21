export type SupportedLanguage = 'es' | 'en';
export type ExperienceCategory = 'work' | 'projects';
export type DocumentCategory = 'degree' | 'certification' | 'honor';

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface PillarItem {
  tag: string;
  title: string;
  description: string;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  initials: string;
  headline: string;
  subheadline: string;
  location: string;
  availability: string;
  photo: string;
  photoCaptionLeft: string;
  photoCaptionRight: string;
  pdfFileName: string;
  onlineCvUrl?: string;
  heroIntro: string;
  summaryTitle: string;
  summarySubtitle: string;
  summaryParagraphs: string[];
  pillars: PillarItem[];
  metrics: HighlightMetric[];
}

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  categoryLabel: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  achievements: string[];
  tags: string[];
  link?: {
    label: string;
    url: string;
  };
}

export interface ExperienceData {
  sectionNumber: string;
  sectionTitle: string;
  sectionSubtitle: string;
  items: ExperienceItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  description: string;
  highlights: string[];
  documentId?: string;
}

export interface EducationData {
  sectionNumber: string;
  sectionTitle: string;
  sectionSubtitle: string;
  items: EducationItem[];
}

export interface DocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  categoryLabel: string;
  issuer: string;
  date: string;
  credentialId: string;
  fileName: string;
  filePath: string;
  description: string;
  verifyUrl?: string;
}

export interface DocumentsData {
  sectionTitle: string;
  sectionSubtitle: string;
  items: DocumentItem[];
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  level: number;
}

export interface SkillsData {
  sectionNumber: string;
  sectionTitle: string;
  sectionSubtitle: string;
  primaryTitle: string;
  primary: SkillGroup[];
  secondaryTitle: string;
  secondary: SkillGroup[];
  languagesTitle: string;
  languages: LanguageItem[];
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
  type: 'linkedin' | 'github' | 'web';
}

export interface ContactData {
  sectionNumber: string;
  sectionTitle: string;
  sectionSubtitle: string;
  email: string;
  phone: string;
  location: string;
  availabilityNote: string;
  ctaTitle: string;
  ctaDescription: string;
  socialLinks: SocialLink[];
}

export interface PdfLabels {
  profileSection: string;
  workSection: string;
  projectsSection: string;
  educationSection: string;
  documentsSection: string;
  skillsSection: string;
  focusPrefix: string;
  repositoryPrefix: string;
  onlineCvHeading: string;
  onlineCvDescription: string;
  footerSuffix: string;
  pageOf: string;
  keywords: string;
}

export interface FullCvData {
  profile: ProfileData;
  experience: ExperienceData;
  education: EducationData;
  documents: DocumentsData;
  skills: SkillsData;
  contact: ContactData;
  pdf: PdfLabels;
}
