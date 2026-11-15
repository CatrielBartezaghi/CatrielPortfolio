import { getPortfolioContent, languages } from '@/data/portfolio';
import { homePositioning } from '@/data/home-positioning';
import { methodContent } from '@/data/method-content';
import { factoryContent } from '@/data/factory-content';
import { siteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export function GET() {
  const profile = getPortfolioContent('en');
  const sections = languages.map(language => {
    const data = getPortfolioContent(language);
    const copy = homePositioning[language];
    const method = methodContent[language];
    const factory = factoryContent[language];
    return [
      `## ${language === 'es' ? 'Perfil y experiencia en español' : 'Profile and experience in English'}`,
      '',
      copy.subtitle,
      '',
      copy.erpIntro,
      '',
      copy.methodIntro,
      '',
      copy.contactText,
      '',
      `- [${data.meta.title}](${siteUrl}/${language}): ${data.meta.description}`,
      `- [${method.title}](${siteUrl}/${language}/how-i-work): ${method.subtitle}`,
      `- [${factory.title}](${siteUrl}/${language}/how-i-work/factory): ${factory.description}`,
      `- [${language === 'es' ? 'CV' : 'Resume'}](${siteUrl}/${language}/resume)`,
      '',
      ...data.caseStudies.map(project => `- [${project.title}](${siteUrl}/${language}/work/${project.slug}): ${project.description} ${project.status ?? ''}`),
    ].join('\n');
  });

  const content = [
    `# ${profile.hero.name}`,
    '',
    `> ${profile.meta.description}`,
    '',
    'Bilingual personal portfolio (Spanish / English). Public profile, professional case studies, software development approach and resume.',
    '',
    ...sections,
    '',
    '## Contact and public profiles',
    '',
    `- [Email](mailto:${profile.contact.email})`,
    `- [LinkedIn](${profile.contact.links.linkedin})`,
    `- [GitHub](${profile.contact.links.github})`,
    '',
  ].join('\n');

  return new Response(content, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
