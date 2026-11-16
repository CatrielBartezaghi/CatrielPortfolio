import { notFound, permanentRedirect } from 'next/navigation';
import { isLanguage } from '@/data/portfolio';
export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
 const { lang } = await params;
 if (!isLanguage(lang)) notFound();
 permanentRedirect(lang === 'es' ? '/catriel-bartezaghi-resume-es.html' : '/catriel-bartezaghi-resume.html');
}
