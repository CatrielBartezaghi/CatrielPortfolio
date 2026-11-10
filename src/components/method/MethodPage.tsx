import Link from 'next/link';
import { ArrowDown, ArrowUpRight, GitBranch } from 'lucide-react';
import { MethodMap } from '@/components/method/MethodMap';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import { EditorialArtwork } from '@/components/EditorialArtwork';
import { methodContent, methodResources, type MethodStage } from '@/data/method-content';
import { getPortfolioContent, type Language } from '@/data/portfolio';
import './method.css';

function Sample({ sample, label }: { sample: NonNullable<MethodStage['sample']>; label: string }) {
  return (
    <details className='method-sample'>
      <summary><span><small>{label}</small>{sample.title}</span><span className='method-sample-toggle' aria-hidden='true'>+</span></summary>
      <dl>{sample.lines.map(line => <div key={line.label}><dt>{line.label}</dt><dd>{line.text}</dd></div>)}</dl>
    </details>
  );
}

function Diagram({ diagram, kind, label }: { diagram: MethodStage['diagram']; kind?: MethodStage['id']; label: string }) {
  return (
    <figure className={`method-diagram method-diagram--${kind ?? 'context'}`}>
      <div className='method-diagram-label'><GitBranch size={14} aria-hidden='true' />{label}</div>
      <ol>{diagram.nodes.map((node, index) => <li key={node}><span className='method-node-index' aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span><span>{node}</span></li>)}</ol>
      {diagram.returnLabel ? <p className='method-return'>{diagram.returnLabel}</p> : null}
      <figcaption>{diagram.caption}</figcaption>
    </figure>
  );
}

export function MethodPage({ language }: { language: Language }) {
  const content = methodContent[language];
  const portfolio = getPortfolioContent(language);
  const mapStages = content.stages.map(({ id, label }) => ({ id, label }));
  return (
    <article className='method-page editorial-method'>
      <header className='method-hero method-container'>
        <EditorialArtwork className='method-hero-art' />
        <p className='method-eyebrow'><span>Catriel Bartezaghi / Software Engineer</span><span>01 — {content.nav}</span></p>
        <h1>{content.title}</h1>
        <p className='method-subtitle'>{content.subtitle}</p>
        <div className='method-hero-bottom'><p>{content.introduction}</p><div className='method-actions'><a className='method-button' href='#context'>{content.start}<ArrowDown size={17} aria-hidden='true' /></a><a className='method-link' href='#evidence'>{content.evidence}<ArrowUpRight size={16} aria-hidden='true' /></a></div></div>
        <AnimatedContent className='method-overview' aria-label={content.overview} distance={18} duration={0.45} animateOpacity={false}>
          <p className='method-eyebrow'>{content.overview}</p>
          <ol>{content.stages.map((stage, index) => <li key={stage.id}><a href={`#${stage.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{stage.label}<span aria-hidden='true'>↘</span></a></li>)}</ol>
          <p className='method-loop'>{content.loop}</p>
        </AnimatedContent>
      </header>

      <div className='method-body method-container'>
        <MethodMap title={content.map} stages={mapStages} />
        <div className='method-stages'>
          {content.stages.map((stage, index) => (
            <section id={stage.id} key={stage.id} className='method-stage' aria-labelledby={`${stage.id}-title`} tabIndex={-1}>
              <p className='method-eyebrow'><span className='method-stage-number'>{String(index + 1).padStart(2, '0')}</span>{stage.label}</p>
              <h2 id={`${stage.id}-title`}>{stage.title}</h2>
              <div className='method-stage-grid'>
                <div className='method-stage-copy'><h3>{content.labels.question}</h3><p>{stage.question}</p><h3>{content.labels.work}</h3><p>{stage.work}</p><h3>{content.labels.agents}</h3><p>{stage.agents}</p></div>
                <div><Diagram diagram={stage.diagram} kind={stage.id} label={content.labels.diagram} /><div className='method-output'><h3>{content.labels.output}</h3><p>{stage.output}</p></div></div>
              </div>
              <p className='method-context-note'><GitBranch size={16} aria-hidden='true' /><span><strong>{content.labels.context}</strong>{stage.context}</span></p>
              {stage.sample ? <Sample sample={stage.sample} label={content.labels.recreated} /> : null}
            </section>
          ))}
        </div>
      </div>

      <section className='method-architecture method-container' aria-labelledby='architecture-title'>
        <p className='method-eyebrow'><GitBranch size={16} aria-hidden='true' />{content.labels.context}</p>
        <div className='method-section-intro'><h2 id='architecture-title'>{content.architecture.title}</h2><p>{content.architecture.text}</p></div>
        <Diagram diagram={{ nodes: content.architecture.nodes, caption: content.architecture.caption }} label={content.labels.diagram} />
        <Sample sample={content.architecture.sample} label={content.labels.recreated} />
      </section>

      <section id='resources' className='method-resources method-container' aria-labelledby='resources-title'>
        <p className='method-eyebrow'>{language === 'es' ? 'Para consultar' : 'For reference'}</p>
        <div className='method-section-intro'><h2 id='resources-title'>{content.resources.title}</h2><p>{content.resources.intro}</p></div>
        <div className='method-resource-groups'>
          {[{ title: content.resources.workflow, start: 0, end: 6 }, { title: content.resources.engineering, start: 6, end: 11 }].map(group => (
            <div key={group.title}><h3>{group.title}</h3>{group.start ? <p className='method-resource-note'>{content.resources.engineeringNote}</p> : null}<ul>{methodResources.slice(group.start, group.end).map(resource => <li key={resource}><a href={`https://www.aihero.dev/skills-${resource}`} target='_blank' rel='noreferrer'><span>/{resource}</span><ArrowUpRight size={16} aria-hidden='true' /><span className='sr-only'>, {portfolio.actions.openExternal}</span></a><p>{content.resources.descriptions[resource]}</p></li>)}</ul></div>
          ))}
        </div>
      </section>

      <section id='evidence' className='method-evidence method-container' aria-labelledby='evidence-title'>
        <p className='method-eyebrow'>{language === 'es' ? 'Trabajo y evidencia' : 'Work and evidence'}</p>
        <div className='method-section-intro'><h2 id='evidence-title'>{content.closing.title}</h2><p>{content.closing.intro}</p></div>
        <div className='method-case-links'><div><span className='method-eyebrow'>ERP / {language === 'es' ? 'Trazabilidad' : 'Traceability'}</span><h3><Link href={`/${language}/work/industrial-traceability`}>{content.closing.erp}<ArrowUpRight size={22} aria-hidden='true' /></Link></h3><p>{content.closing.erpText}</p></div><div><span className='method-eyebrow'>Factory / Beta</span><h3><Link href={`/${language}/work/engineering-factory`}>{content.closing.factory}<ArrowUpRight size={22} aria-hidden='true' /></Link></h3><p>{content.closing.factoryText}</p></div></div>
        <div className='method-closing'><a className='method-button' href={`mailto:${portfolio.contact.email}`}>{content.closing.contact}<ArrowUpRight size={17} aria-hidden='true' /></a><Link className='method-link' href={`/${language}/resume`}>{content.closing.resume}<ArrowUpRight size={17} aria-hidden='true' /></Link></div>
      </section>
    </article>
  );
}
