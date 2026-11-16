import type { MetadataRoute } from 'next';
import { languages } from '@/data/portfolio';
import { localizedAlternates, siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const homeRoutes: MetadataRoute.Sitemap = languages.map((language) => ({
    url: `${siteUrl}/${language}`,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages: localizedAlternates() },
  }));

  return homeRoutes;
}
