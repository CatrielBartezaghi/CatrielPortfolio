import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ResumeDocument } from '@/components/resume/ResumeDocument';
import { getPortfolioContent, isLanguage, type Language } from '@/data/portfolio';
import { getResumeContent } from '@/data/resume';
import { StructuredData } from '@/components/StructuredData';
import { pageMetadata, pageStructuredData } from '@/lib/seo';

function resumePageDetails(language: Language) {
  const data = getResumeContent(language);
  return {
    language,
    path: '/resume',
    title: language === 'es' ? `${data.name} | CV · ERP, industria láctea e IA` : `${data.name} | Resume · Dairy ERP & AI`,
    description: `${language === 'es' ? 'CV' : 'Resume'}: ${getPortfolioContent(language).meta.description}`,
  };
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  return pageMetadata(resumePageDetails(lang));
}
export default async function ResumePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <><StructuredData data={pageStructuredData(resumePageDetails(lang))} /><ResumeDocument data={getResumeContent(lang)} /></>;
}
