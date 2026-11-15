import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MethodPage } from '@/components/method/MethodPage';
import { methodContent } from '@/data/method-content';
import { isLanguage } from '@/data/portfolio';
import { StructuredData } from '@/components/StructuredData';
import { pageMetadata, pageStructuredData } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const content = methodContent[lang];
  const title = `${content.title} | Catriel Bartezaghi`;
  return pageMetadata({
    language: lang,
    path: '/how-i-work',
    title,
    description: content.subtitle,
  });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const content = methodContent[lang];
  const structuredData = pageStructuredData({ language: lang, path: '/how-i-work', title: content.title, description: content.subtitle });
  return <><StructuredData data={structuredData} /><MethodPage language={lang} /></>;
}
