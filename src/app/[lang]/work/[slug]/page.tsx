import { notFound, permanentRedirect } from 'next/navigation';
import { isLanguage, isCaseSlug } from '@/data/portfolio';
export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
 const { lang, slug } = await params;
 if (!isLanguage(lang) || !isCaseSlug(slug)) notFound();
 permanentRedirect(`/${lang}#${slug}`);
}
