import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MethodPage } from '@/components/method/MethodPage';
import { methodContent } from '@/data/method-content';
import { isLanguage } from '@/data/portfolio';

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const content = methodContent[lang];
  const title = `${content.title} | Catriel Bartezaghi`;
  return {
    title,
    description: content.subtitle,
    alternates: { canonical: `/${lang}/how-i-work`, languages: { es: '/es/how-i-work', en: '/en/how-i-work' } },
    openGraph: { title, description: content.subtitle, url: `/${lang}/how-i-work`, type: 'article' },
    twitter: { card: 'summary_large_image', title, description: content.subtitle },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <MethodPage language={lang} />;
}
