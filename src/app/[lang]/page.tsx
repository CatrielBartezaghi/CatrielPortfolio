import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PortfolioShell } from '@/components/PortfolioShell';
import { isLanguage } from '@/data/portfolio';
import { homePositioning } from '@/data/home-positioning';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const title = 'Catriel Bartezaghi | Software Engineer';
  const description = homePositioning[lang].subtitle;
  return {
    title,
    description,
    alternates: { canonical: `/${lang}`, languages: { es: '/es', en: '/en' } },
    openGraph: { title, description, url: `/${lang}`, siteName: 'Catriel Bartezaghi', locale: lang === 'es' ? 'es_AR' : 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <PortfolioShell language={lang} />;
}
