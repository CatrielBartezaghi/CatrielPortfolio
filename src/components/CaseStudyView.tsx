import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react';
import { EditorialArtwork } from '@/components/EditorialArtwork';
import ScrollFloat from '@/components/react-bits/ScrollFloat';
import { ProjectVisual } from '@/components/ProjectVisual';
import { homeContent } from '@/data/home-content';
import type { CaseStudy, Language, PortfolioData } from '@/data/portfolio';

function ReadingList({ title, items, className = '' }: { title: string; items: string[]; className?: string }) {
  return <section className={className}><h2>{title}</h2><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></section>;
}

export function CaseStudyView({ project, data, language }: { project: CaseStudy; data: PortfolioData; language: Language }) {
  const copy = homeContent[language];
  const index = data.caseStudies.findIndex(item => item.slug === project.slug);
  const next = data.caseStudies[(index + 1) % data.caseStudies.length];
  return (
    <div className='velox-case editorial-case'>
      <article className='vc-container'>
        <div className='vc-hero'>
          <EditorialArtwork className='case-hero-art' />
          <Link href={`/${language}#work`} className='vc-back'><ArrowLeft size={16} aria-hidden='true' />{data.actions.backToWork}</Link>
          <div className='vc-meta'><span>{project.category}</span><span>{project.employer}</span></div>
          <h1>{project.title}</h1>
          <p className='vc-deck'>{project.summary}</p>
          <div className='vc-status'>{project.status ? <span className='vh-status'>{project.status}</span> : null}{project.statusDate ? <p>{project.statusDate}</p> : null}</div>
        </div>
        <figure className='vc-visual motion-reveal'>
          <ProjectVisual type={project.diagram} language={language} />
          <figcaption>{project.diagramCaption ?? copy.conceptual}</figcaption>
        </figure>
        <div className='vc-body'>
          <aside className='vc-aside'>
            <h2>{copy.caseRole}</h2><p>{project.role}</p>
            <h3>{data.casePage.stack}</h3><ul className='vh-tags'>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
            {project.links.length ? <div className='vc-external'>{project.links.map(link => <a href={link.href} key={link.href} className='vh-text-link' target='_blank' rel='noreferrer'>{link.label}<ArrowUpRight size={15} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a>)}</div> : null}
          </aside>
          <div className='vc-reading'>
            <section><h2>{copy.caseContext}</h2><p>{project.context}</p><p>{project.problem}</p></section>
            <section aria-labelledby='case-decisions'><h2 id='case-decisions'>{copy.caseDecisions}</h2>{project.decisions.map((decision, i) => <div className='vc-decision' key={decision}><div className='vc-index'>0{i + 1}</div>{project.decisionTitles?.[i] ? <h3>{project.decisionTitles[i]}</h3> : null}<p>{decision}</p></div>)}</section>
            {project.initiatives?.length ? <section><h2>{data.casePage.initiatives}</h2>{project.initiatives.map(item => <div className='vc-decision' key={item.name}><p className='vc-index'>{item.domain}</p><h3>{item.name}</h3><p>{item.description}</p><ul>{item.contributions.map(text => <li key={text}>{text}</li>)}</ul></div>)}</section> : null}
            <ReadingList title={copy.caseQuality} items={project.quality} />
            <ReadingList title={copy.caseResults} items={project.results} className='vc-result' />
            {project.relatedNote ? <div className='vc-related'><h3>{project.relatedNote.title}</h3><p>{project.relatedNote.text}</p></div> : null}
            <ReadingList title={copy.caseLimits} items={project.tradeoffs} />
            <details className='vc-disclosure'><summary>{copy.caseMore}</summary><div><h3>{data.casePage.implementation}</h3><ul>{project.implementation.map(item => <li key={item}>{item}</li>)}</ul><h3>{data.casePage.constraints}</h3><ul>{project.constraints.map(item => <li key={item}>{item}</li>)}</ul></div></details>
          </div>
        </div>
        <div className='editorial-next-case'><span>{copy.nextCase} / {next.category}</span><ScrollFloat containerClassName='editorial-next-title' splitBy='words' distance={20} stretch={1} ease='power2.out' scrollStart='top 95%' scrollEnd='top 70%'><Link className='vc-next' href={`/${language}/work/${next.slug}`}>{next.title}<ArrowRight size={32} aria-hidden='true' /></Link></ScrollFloat></div>
      </article>
    </div>
  );
}
