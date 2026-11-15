import { contentEn } from '@/data/portfolio-en';
import { contentEs } from '@/data/portfolio-es';

export const languages = ['en', 'es'] as const;
export type Language = (typeof languages)[number];

export const caseSlugs = [
  'industrial-traceability',
  'engineering-factory',
  'erp-commercial-modernization',
  'financial-workflows',
  'tallynorth',
] as const;
export type CaseSlug = (typeof caseSlugs)[number];
export type DiagramType = 'traceability' | 'modernization' | 'finance' | 'cipax' | 'tallynorth' | 'factory';

export type CaseInitiative = {
  name: string;
  href?: string;
  domain: string;
  description: string;
  contributions: string[];
  technologies: string[];
};

export type CaseStudy = {
  slug: CaseSlug;
  featured: boolean;
  category: string;
  employer: string;
  status?: string;
  title: string;
  description: string;
  evidence: string[];
  technologies: string[];
  diagram: DiagramType;
  diagramCaption?: string;
  summary: string;
  context: string;
  problem: string;
  role: string;
  initiatives?: CaseInitiative[];
  constraints: string[];
  decisions: string[];
  decisionTitles?: string[];
  relatedNote?: { title: string; text: string };
  statusDate?: string;
  implementation: string[];
  quality: string[];
  results: string[];
  tradeoffs: string[];
  links: { label: string; href: string; kind: 'external' | 'document' }[];
  featuredSummary?: {
    eyebrow: string;
    title: string;
    items: { label: string; text: string; kind: 'problem' | 'decision' | 'result' }[];
  };
};

export type PortfolioData = {
  meta: { title: string; description: string; locale: string };
  languageToggle: { label: string };
  nav: { work: string; capabilities: string; experience: string; contact: string };
  hero: { name: string; eyebrow: string; headline: string; proofPoints: string[] };
  actions: { emailMe: string; resume: string; viewCase: string; backToWork: string; openExternal: string };
  projectsSection: { eyebrow: string };
  casePage: { context: string; initiatives: string; constraints: string; decisions: string; implementation: string; stack: string };
  caseStudies: CaseStudy[];
  experience: { year: string; role: string; company: string; companyUrl: string; summary: string; bullets: string[] }[];
  contact: { email: string; links: { linkedin: string; github: string } };
  footer: { phrase: string; emailLabel: string };
};

export const portfolioContent: Record<Language, PortfolioData> = { en: contentEn, es: contentEs };

export function isLanguage(value: string): value is Language {
  return languages.includes(value as Language);
}

export function isCaseSlug(value: string): value is CaseSlug {
  return caseSlugs.includes(value as CaseSlug);
}

export function getPortfolioContent(language: Language): PortfolioData {
  return portfolioContent[language];
}

export function getCaseStudy(language: Language, slug: CaseSlug): CaseStudy | undefined {
  return portfolioContent[language].caseStudies.find((item) => item.slug === slug);
}
