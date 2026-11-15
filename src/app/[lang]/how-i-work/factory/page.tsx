import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FactoryPage } from '@/components/method/FactoryPage';
import { StructuredData } from '@/components/StructuredData';
import { factoryContent } from '@/data/factory-content';
import { isLanguage } from '@/data/portfolio';
import { pageMetadata, pageStructuredData } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const content = factoryContent[lang];
  return pageMetadata({ language: lang, path: '/how-i-work/factory', title: `${content.title} | Catriel Bartezaghi`, description: content.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const content = factoryContent[lang];
  const structuredData = pageStructuredData({ language: lang, path: '/how-i-work/factory', title: content.title, description: content.description });
  return <><StructuredData data={structuredData} /><FactoryPage language={lang} /></>;
}
