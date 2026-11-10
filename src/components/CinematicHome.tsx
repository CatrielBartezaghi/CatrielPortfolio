import Link from 'next/link';
import { ArrowDown, ArrowLeftRight, ArrowUpRight } from 'lucide-react';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import { homePositioning } from '@/data/home-positioning';
import '@/app/home-positioning.css';
import { homeContent } from '@/data/home-content';
import type { Language, PortfolioData } from '@/data/portfolio';

function SectionMeta({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className='vh-section-meta'><span>{number}</span><span>{children}</span></div>;
}

export function CinematicHome({ data, language }: { data: PortfolioData; language: Language }) {
  const copy = homeContent[language];
  const positioning = homePositioning[language];
  return (
    <div className='velox-home positioned-home'>
      <section className='vh-hero' aria-labelledby='hero-heading'>
        <div className='vh-hero-inner'>
          <p className='vh-eyebrow'>{data.hero.name}<span aria-hidden='true'>/</span>Software Engineer</p>
          <h1 id='hero-heading'>{positioning.headline.map(line => <span key={line}>{line}</span>)}</h1>
          <p className='vh-hero-description'>{positioning.subtitle}</p>
          <div className='vh-hero-actions'>
            <a href='#work' className='vh-pill'>{copy.explore}<ArrowDown size={17} aria-hidden='true' /></a>
            <Link href={`/${language}/resume`} className='vh-text-link'>{copy.resume}<ArrowUpRight size={17} aria-hidden='true' /></Link>
          </div>
          <ul className='vh-profile-facts' aria-label={language === 'es' ? 'Perfil' : 'Profile'}>{positioning.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
        </div>
      </section>

      <section className='hp-method vh-container' id='capabilities' aria-labelledby='method-heading'>
        <SectionMeta number='01'>{positioning.methodLabel}</SectionMeta>
        <div className='hp-method-grid'>
          <div>
            <h2 className='vh-heading' id='method-heading'>{positioning.methodTitle}</h2>
            <p>{positioning.methodIntro}</p>
            <Link href={`/${language}/how-i-work`} className='vh-text-link'>{positioning.methodLink}<ArrowUpRight size={17} aria-hidden='true' /></Link>
          </div>
          <AnimatedContent distance={18} duration={0.45} animateOpacity={false} className='hp-method-visual'>
            <ol>{positioning.methodSteps.map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong>{index < positioning.methodSteps.length - 1 && <ArrowDown size={17} aria-hidden='true' />}</li>)}</ol>
          </AnimatedContent>
        </div>
      </section>

      <section className='hp-erp vh-container' id='work' aria-labelledby='work-heading'>
        <SectionMeta number='02'>{positioning.erpLabel}</SectionMeta>
        <div className='vh-intro-grid'>
          <h2 id='work-heading'>{positioning.erpTitle}</h2>
          <div className='hp-erp-context'><p>{positioning.erpIntro}</p><p>{positioning.erpRole}</p></div>
        </div>
        <figure className='hp-erp-flow'>
          <ol>{positioning.erpFlow.map((item, index) => <li key={item}><span>{item}</span>{index < positioning.erpFlow.length - 1 && <ArrowLeftRight className='hp-flow-connector' size={20} aria-hidden='true' />}</li>)}</ol>
          <figcaption>{positioning.erpCaption}</figcaption>
        </figure>
        <div className='hp-evidence'>{positioning.evidence.map(item => <article key={item.slug}>
          <p className='vh-eyebrow'>{item.label}</p>
          <h3>{item.title}</h3><p>{item.text}</p>
          <p className='vh-status'>{item.status}</p>
          <Link className='vh-text-link' href={`/${language}/work/${item.slug}`}>{item.link}<ArrowUpRight size={17} aria-hidden='true' /></Link>
        </article>)}</div>
      </section>

      <section className='vh-experience vh-container' id='experience' aria-labelledby='experience-heading'>
        <SectionMeta number='03'>{copy.experience}</SectionMeta>
        <h2 className='vh-heading' id='experience-heading'>{positioning.experienceTitle}</h2>
        <div className='vh-jobs'>{data.experience.map((job) => <article className='vh-job' key={job.company}>
          <span>{job.year}</span>
          <div><h3><a href={job.companyUrl} target='_blank' rel='noreferrer'>{job.company}<ArrowUpRight size={21} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a></h3><p className='vh-job-role'>{job.role}</p><p className='vh-job-description'>{job.summary}</p><ul className='vh-job-highlights'>{job.bullets.map(text => <li key={text}>{text}</li>)}</ul></div>
        </article>)}</div>
        <div className='vh-stack' aria-label={positioning.stackLabel}>{positioning.stack.map(group => <div key={group.label}><h3>{group.label}</h3><p>{group.value}</p></div>)}</div>
        <div className='vh-background' id='about'>
          <div><p className='vh-eyebrow'>{positioning.educationLabel}</p><h3>{copy.education}</h3><p>{copy.educationMeta}</p></div>
        </div>
        <div className='hp-other-work'><h3 className='vh-eyebrow'>{positioning.otherLabel}</h3><ul>{positioning.otherWork.map(item => <li key={item.slug}><Link href={`/${language}/work/${item.slug}`}><span>{item.title}<ArrowUpRight size={17} aria-hidden='true' /></span><p>{item.text}</p></Link></li>)}</ul></div>
      </section>

      <section className='vh-contact vh-container' id='contact' aria-labelledby='contact-heading'>
        <div className='hp-contact-content'><SectionMeta number='04'>{data.nav.contact}</SectionMeta><h2 id='contact-heading'>{copy.contactTitle}</h2><p>{positioning.contactText}</p><a className='vh-pill' href={`mailto:${data.contact.email}`}>{data.actions.emailMe}<ArrowUpRight size={18} aria-hidden='true' /></a><div className='vh-social-links'><a href={data.contact.links.linkedin} target='_blank' rel='noreferrer'>LinkedIn<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><a href={data.contact.links.github} target='_blank' rel='noreferrer'>GitHub<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><Link href={`/${language}/resume`}>{copy.resume}<ArrowUpRight size={14} aria-hidden='true' /></Link></div></div>
      </section>
    </div>
  );
}
