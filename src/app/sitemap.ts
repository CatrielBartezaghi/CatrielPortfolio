import type { MetadataRoute } from 'next';
import { caseSlugs, languages } from '@/data/portfolio';
import { localizedAlternates, siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const homeRoutes: MetadataRoute.Sitemap = languages.map((language) => ({
    url: `${siteUrl}/${language}`,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages: localizedAlternates() },
  }));

  const caseRoutes: MetadataRoute.Sitemap = languages.flatMap((language) =>
    caseSlugs.map((slug) => ({
      url: `${siteUrl}/${language}/work/${slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: localizedAlternates(`/work/${slug}`) },
    })),
  );

  const methodRoutes: MetadataRoute.Sitemap = languages.flatMap(language => ['', '/factory'].map(path => ({
    url: `${siteUrl}/${language}/how-i-work${path}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
    alternates: { languages: localizedAlternates(`/how-i-work${path}`) },
  })));

  const resumeRoutes: MetadataRoute.Sitemap = languages.map(language => ({
    url: `${siteUrl}/${language}/resume`,
    changeFrequency: 'monthly',
    priority: 0.7,
    alternates: { languages: localizedAlternates('/resume') },
  }));

  return [...homeRoutes, ...methodRoutes, ...caseRoutes, ...resumeRoutes];
}
