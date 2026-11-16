import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ProjectVisual } from '@/components/ProjectVisual';
import { factoryContent } from '@/data/factory-content';
import { homeContent } from '@/data/home-content';
import { getPortfolioContent, type Language } from '@/data/portfolio';

function ReadingList({ title, items }: { title: string; items: string[] }) {
  return <section><h2>{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>;
}

export function FactoryPage({ language }: { language: Language }) {
  const content = factoryContent[language];
  const copy = homeContent[language];
  const portfolio = getPortfolioContent(language);
  const es = language === 'es';

  return (
    <div className='velox-case editorial-case'>
      <article className='vc-container'>
        <header className='vc-hero'>
          <Link href={`/${language}/how-i-work`} className='vc-back'><ArrowLeft size={16} aria-hidden='true' />{es ? 'Volver a cómo trabajo' : 'Back to how I work'}</Link>
          <div className='vc-meta'><span>{content.category}</span><span>{content.employer}</span></div>
          <h1>{content.title}</h1>
          <p className='vc-deck'>{content.summary}</p>
          <div className='vc-status'><span className='vh-status'>{content.status}</span><p>{content.statusDate}</p></div>
        </header>
        <div className='factory-overview'>
          <div className='vc-reading'><section><h2>{es ? 'Del ticket a una entrega revisable' : 'From ticket to reviewable delivery'}</h2><p>{content.context}</p></section></div>
          <figure className='vc-visual'><ProjectVisual type='factory' language={language} /><figcaption>{content.diagramCaption}</figcaption></figure>
        </div>
        <div className='vc-body'>
          <aside className='vc-aside'>
            <h2>{copy.caseRole}</h2><p>{content.role}</p>
            <h3>{portfolio.casePage.stack}</h3><ul className='vh-tags'>{content.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
          </aside>
          <div className='vc-reading'>
            <ReadingList title={es ? 'Qué coordina la factory' : 'What the factory coordinates'} items={content.implementation} />
            <section><h2>{copy.caseContext}</h2><p>{content.problem}</p></section>
            <details className='vc-disclosure'>
              <summary>{copy.caseMore}</summary>
              <div>
                <section><h2>{es ? 'Decisiones de diseño' : 'Design decisions'}</h2>{content.decisions.map((decision, index) => <div className='vc-decision' key={decision}><h3>{content.decisionTitles[index]}</h3><p>{decision}</p></div>)}</section>
                <ReadingList title={copy.caseQuality} items={content.quality} />
                <ReadingList title={es ? 'Evidencia de los pilotos' : 'Pilot evidence'} items={content.results} />
                <ReadingList title={portfolio.casePage.constraints} items={content.constraints} />
                <ReadingList title={copy.caseLimits} items={content.tradeoffs} />
              </div>
            </details>
            <Link className='vh-text-link' href={`/${language}/how-i-work`}>{es ? 'Ver el proceso completo de desarrollo' : 'Explore the full development process'}<ArrowUpRight size={17} aria-hidden='true' /></Link>
          </div>
        </div>
      </article>
    </div>
  );
}
