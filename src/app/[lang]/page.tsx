import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortfolioShell } from '@/components/PortfolioShell';
import { getPortfolioContent, isLanguage } from '@/data/portfolio';
import { StructuredData } from '@/components/StructuredData';
import { pageMetadata, profileStructuredData } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const { title, description } = getPortfolioContent(lang).meta;
  return pageMetadata({ language: lang, title, description });
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <><StructuredData data={profileStructuredData(lang)} /><PortfolioShell language={lang} /></>;
}
