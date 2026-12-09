import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Geist, Geist_Mono } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { PortfolioBackground } from '@/components/PortfolioBackground';
import { getPortfolioContent, isLanguage, languages } from '@/data/portfolio';
import { siteUrl } from '@/lib/seo';
import '../globals.css';
import '../cinematic-home.css';
import '../editorial.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};

  return {
    metadataBase: new URL(siteUrl),
    applicationName: 'Catriel Bartezaghi Portfolio',
    authors: [{ name: 'Catriel Bartezaghi', url: siteUrl }],
    creator: 'Catriel Bartezaghi',
    robots: { index: true, follow: true },
  };
}

export default async function LanguageLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const data = getPortfolioContent(lang);

  return (
    <html lang={lang} className={`${geistSans.variable} ${geistMono.variable} dark antialiased scroll-smooth`}>
      <body className='editorial-site min-h-full bg-background text-text-primary selection:bg-primary-soft selection:text-primary'>
        <PortfolioBackground />
        <a className='skip-link' href='#main-content'>{lang === 'es' ? 'Saltar al contenido' : 'Skip to content'}</a>
        <Navbar
          data={{ hero: { name: data.hero.name }, actions: data.actions, languageToggle: data.languageToggle, nav: data.nav }}
          language={lang}
        />
        <main id='main-content'>{children}</main>
        <Footer data={data} language={lang} />
      </body>
    </html>
  );
}
