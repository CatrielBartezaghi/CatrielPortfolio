import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { MethodJourney } from '@/components/method/MethodJourney';
import { methodContent } from '@/data/method-content';
import { getPortfolioContent, type Language } from '@/data/portfolio';
import './method.css';

export function MethodPage({ language }: { language: Language }) {
  const content = methodContent[language];
  const portfolio = getPortfolioContent(language);

  return (
    <article className='method-page editorial-method method-page--focused'>
      <header className='method-hero method-container'>
        <p className='method-eyebrow'><span>Catriel Bartezaghi / Software Engineer</span><span>{content.nav}</span></p>
        <h1>{content.title}</h1>
        <p className='method-subtitle'>{content.subtitle}</p>
        <div className='method-hero-bottom'>
          <p>{content.introduction}</p>
          <div className='method-actions'>
            <a className='method-button' href='#process'>{content.start}<ArrowDown size={17} aria-hidden='true' /></a>
            <a className='method-link' href='#evidence'>{content.evidence}<ArrowUpRight size={16} aria-hidden='true' /></a>
          </div>
        </div>
      </header>

      <section className='method-conviction method-container' aria-labelledby='method-conviction-title'>
        <p className='method-eyebrow'>{content.philosophy.label}</p>
        <h2 id='method-conviction-title'>{content.philosophy.title} <em>{content.philosophy.emphasis}</em></h2>
        <div className='method-conviction-copy'><p>{content.philosophy.text}</p><p>{content.philosophy.principle}</p></div>
      </section>

      <MethodJourney language={language} stages={content.stages} content={content.journey} />

      <section className='method-continuity method-container' aria-labelledby='method-continuity-title'>
        <div className='method-continuity-heading'>
          <p className='method-eyebrow'>{content.context.label}</p>
          <h2 id='method-continuity-title'>{content.context.title}</h2>
        </div>
        <div className='method-continuity-copy'>
          <p>{content.context.text}</p>
          <details className='method-disclosure'>
            <summary>{content.context.samplesLabel}<Plus size={18} aria-hidden='true' /></summary>
            <p className='method-samples-caption'>{content.context.recreated}</p>
            <div className='method-samples'>
              {content.context.samples.map(sample => <section key={sample.title}><h3>{sample.title}</h3><dl>{sample.lines.map(line => <div key={line.label}><dt>{line.label}</dt><dd>{line.text}</dd></div>)}</dl></section>)}
            </div>
          </details>
        </div>
      </section>

      <section id='evidence' className='method-evidence method-container' aria-labelledby='evidence-title'>
        <p className='method-eyebrow'>{content.closing.label}</p>
        <div className='method-section-intro'><h2 id='evidence-title'>{content.closing.title}</h2><p>{content.closing.intro}</p></div>
        <div className='method-case-links'>
          <Link className='method-case-link' href={`/${language}/work/industrial-traceability`}><span className='method-eyebrow'>ERP / {language === 'es' ? 'Trazabilidad' : 'Traceability'}</span><h3>{content.closing.erp}<ArrowUpRight size={25} aria-hidden='true' /></h3><p>{content.closing.erpText}</p></Link>
          <Link className='method-case-link' href={`/${language}/work/engineering-factory`}><span className='method-eyebrow'>Factory / Beta</span><h3>{content.closing.factory}<ArrowUpRight size={25} aria-hidden='true' /></h3><p>{content.closing.factoryText}</p></Link>
        </div>
        <details id='resources' className='method-disclosure method-references'>
          <summary>{content.resources.title}<Plus size={18} aria-hidden='true' /></summary>
          <p>{content.resources.intro}</p>
          <div className='method-reference-groups'>
            {content.resources.groups.map(group => <div key={group.title}><h3>{group.title}</h3><ul>{group.items.map(resource => <li key={resource.slug}><a href={`https://www.aihero.dev/skills-${resource.slug}`} target='_blank' rel='noreferrer'><span>/{resource.slug}</span><ArrowUpRight size={14} aria-hidden='true' /><span className='sr-only'>, {portfolio.actions.openExternal}</span></a><span>{resource.text}</span></li>)}</ul></div>)}
          </div>
        </details>
        <div className='method-closing'><a className='method-button' href={`mailto:${portfolio.contact.email}`}>{content.closing.contact}<ArrowUpRight size={17} aria-hidden='true' /></a><Link className='method-link' href={`/${language}/resume`}>{content.closing.resume}<ArrowUpRight size={17} aria-hidden='true' /></Link></div>
      </section>
    </article>
  );
}
