import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyView } from '@/components/CaseStudyView';
import { StructuredData } from '@/components/StructuredData';
import { caseSlugs, getCaseStudy, getPortfolioContent, isCaseSlug, isLanguage, languages } from '@/data/portfolio';
import { pageMetadata, pageStructuredData } from '@/lib/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.flatMap((lang) => caseSlugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLanguage(lang) || !isCaseSlug(slug)) return {};
  const project = getCaseStudy(lang, slug);
  if (!project) return {};
  return pageMetadata({
    language: lang,
    path: `/work/${slug}`,
    title: `${project.title} | Catriel Bartezaghi`,
    description: project.description,
  });
}

export default async function CasePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLanguage(lang) || !isCaseSlug(slug)) notFound();
  const project = getCaseStudy(lang, slug);
  if (!project) notFound();
  const structuredData = pageStructuredData({ language: lang, path: `/work/${slug}`, title: project.title, description: project.description });
  return (
    <>
      <StructuredData data={structuredData} />
      <CaseStudyView project={project} data={getPortfolioContent(lang)} language={lang} />
    </>
  );
}
