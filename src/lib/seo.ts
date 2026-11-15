import type { Metadata } from 'next';
import { getPortfolioContent, type Language } from '@/data/portfolio';

export const siteUrl = 'https://catriel.dev';

export function localizedAlternates(path = '') {
  return { es: `${siteUrl}/es${path}`, en: `${siteUrl}/en${path}`, 'x-default': `${siteUrl}/en${path}` };
}

type PageDetails = {
  language: Language;
  path?: string;
  title: string;
  description: string;
};

export function pageMetadata({ language, path = '', title, description }: PageDetails): Metadata {
  const data = getPortfolioContent(language);
  const image = { url: `/${language}/opengraph-image`, width: 1200, height: 630, alt: data.meta.title };

  return {
    title,
    description,
    alternates: { canonical: `/${language}${path}`, languages: localizedAlternates(path) },
    openGraph: {
      title,
      description,
      url: `/${language}${path}`,
      siteName: data.hero.name,
      locale: data.meta.locale,
      alternateLocale: language === 'es' ? 'en_US' : 'es_AR',
      type: 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export function profileStructuredData(language: Language) {
  const data = getPortfolioContent(language);
  const url = `${siteUrl}/${language}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: data.hero.name,
        inLanguage: ['es', 'en'],
        publisher: { '@id': `${siteUrl}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#person`,
        name: data.hero.name,
        url,
        image: `${siteUrl}/me.jpg`,
        description: data.meta.description,
        jobTitle: language === 'es' ? 'Ingeniero de software · Desarrollador Full Stack' : 'Software Engineer · Full Stack Developer',
        sameAs: [data.contact.links.linkedin, data.contact.links.github],
        worksFor: { '@type': 'Organization', name: 'Serfe', url: 'https://www.serfe.com/' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Nacional del Litoral' },
        homeLocation: { '@type': 'Place', name: 'Santa Fe, Argentina' },
        knowsLanguage: ['es', 'en'],
        knowsAbout: language === 'es'
          ? ['Desarrollo full stack con foco backend', 'ERP para la industria láctea', 'Software para producción de quesos', 'Trazabilidad por lotes', 'Inventario, ventas y expedición', 'Desarrollo de software asistido por IA', 'PHP', 'Laravel', 'MySQL', 'React']
          : ['Backend-focused full stack development', 'Dairy industry ERP', 'Cheese manufacturing software', 'Batch traceability', 'Inventory, sales and dispatch', 'AI-assisted software development', 'PHP', 'Laravel', 'MySQL', 'React'],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profile`,
        url,
        name: data.meta.title,
        description: data.meta.description,
        inLanguage: language,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: { '@id': `${siteUrl}/#person` },
      },
    ],
  };
}

export function pageStructuredData({ language, path = '', title, description }: PageDetails) {
  const url = `${siteUrl}/${language}${path}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: title,
        description,
        inLanguage: language,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#person` },
        author: { '@type': 'Person', '@id': `${siteUrl}/#person`, name: 'Catriel Bartezaghi', url: `${siteUrl}/${language}` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Catriel Bartezaghi', item: `${siteUrl}/${language}` },
          { '@type': 'ListItem', position: 2, name: title, item: url },
        ],
      },
    ],
  };
}
