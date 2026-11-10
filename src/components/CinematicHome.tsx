import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import ScrollFloat from '@/components/react-bits/ScrollFloat';
import FlowingMenu from '@/components/react-bits/FlowingMenu';
import { EditorialArtwork } from '@/components/EditorialArtwork';
import { HomeMethodVisual } from '@/components/HomeMethodVisual';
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
    <div className='velox-home positioned-home editorial-home'>
      <section className='vh-hero' aria-labelledby='hero-heading'>
        <div className='editorial-hero-art'><EditorialArtwork /><span className='editorial-art-caption' aria-hidden='true'>FIG. 01 / {language === 'es' ? 'IDEAS EN MOVIMIENTO' : 'IDEAS IN MOTION'}</span></div>
        <div className='vh-hero-inner'>
          <p className='vh-eyebrow'>{data.hero.name}<span aria-hidden='true'>/</span>Software Engineer</p>
          <h1 id='hero-heading'><span>{positioning.headline[0]}</span><em>{positioning.headline[1]}</em></h1>
          <div className='editorial-hero-bottom'>
            <div>
              <p className='vh-hero-description'>{positioning.subtitle}</p>
              <div className='vh-hero-actions'>
                <a href='#work' className='vh-pill'>{copy.explore}<ArrowDown size={17} aria-hidden='true' /></a>
                <Link href={`/${language}/resume`} className='vh-text-link'>{copy.resume}<ArrowUpRight size={17} aria-hidden='true' /></Link>
              </div>
            </div>
            <ul className='vh-profile-facts' aria-label={language === 'es' ? 'Perfil' : 'Profile'}>{positioning.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className='hp-method vh-container' id='capabilities' aria-labelledby='method-heading'>
        <SectionMeta number='01'>{positioning.methodLabel}</SectionMeta>
        <div className='hp-method-grid'>
          <div>
            <ScrollFloat id='method-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.methodTitle}</ScrollFloat>
            <p>{positioning.methodIntro}</p>
            <Link href={`/${language}/how-i-work`} className='vh-text-link'>{positioning.methodLink}<ArrowUpRight size={17} aria-hidden='true' /></Link>
          </div>
          <HomeMethodVisual language={language} />
        </div>
      </section>

      <section className='hp-erp vh-container' id='work' aria-labelledby='work-heading'>
        <SectionMeta number='02'>{positioning.erpLabel}</SectionMeta>
        <div className='vh-intro-grid'>
          <ScrollFloat id='work-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.erpTitle}</ScrollFloat>
          <div className='hp-erp-context'><p>{positioning.erpIntro}</p><p>{positioning.erpRole}</p></div>
        </div>
        <figure className='hp-erp-flow'>
          <svg className='editorial-erp-line' viewBox='0 0 1200 220' preserveAspectRatio='none' fill='none' aria-hidden='true'><path d='M10 110H1190M195 110C350 5 450 5 600 110S850 215 1005 110' /><circle cx='195' cy='110' r='5' /><circle cx='600' cy='110' r='5' /><circle cx='1005' cy='110' r='5' /></svg>
          <ol>{positioning.erpFlow.map((item, index) => <li key={item}><small>0{index + 1}</small><span>{item}</span></li>)}</ol>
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
        <ScrollFloat id='experience-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.experienceTitle}</ScrollFloat>
        <div className='vh-jobs'>{data.experience.map((job) => <article className='vh-job' key={job.company}>
          <span>{job.year}</span>
          <div><h3><a href={job.companyUrl} target='_blank' rel='noreferrer'>{job.company}<ArrowUpRight size={21} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a></h3><p className='vh-job-role'>{job.role}</p><p className='vh-job-description'>{job.summary}</p><ul className='vh-job-highlights'>{job.bullets.map(text => <li key={text}>{text}</li>)}</ul></div>
        </article>)}</div>
        <div className='vh-stack' aria-label={positioning.stackLabel}>{positioning.stack.map(group => <div key={group.label}><h3>{group.label}</h3><p>{group.value}</p></div>)}</div>
        <div className='vh-background' id='about'>
          <div><p className='vh-eyebrow'>{positioning.educationLabel}</p><h3>{copy.education}</h3><p>{copy.educationMeta}</p></div>
        </div>
        <div className='hp-other-work'><h3 className='vh-eyebrow'>{positioning.otherLabel}</h3><FlowingMenu className='editorial-project-menu' items={positioning.otherWork.map(item => ({ text: item.title, link: `/${language}/work/${item.slug}`, description: item.text, marquee: `${item.title} ↗` }))} ariaLabel={positioning.otherLabel} bgColor='transparent' textColor='#e9e7e1' marqueeBgColor='#a6bcf5' marqueeTextColor='#101215' borderColor='#34373d' align='left' showIndex showArrow intro={false} speed={35} followCursor={0.15} stretch={0.2} magnet={0} duration={0.5} /></div>
      </section>

      <section className='vh-contact vh-container' id='contact' aria-labelledby='contact-heading'>
        <div className='hp-contact-content'><SectionMeta number='04'>{data.nav.contact}</SectionMeta><ScrollFloat id='contact-heading' containerClassName='editorial-contact-title' splitBy='words' distance={30} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{copy.contactTitle}</ScrollFloat><p>{positioning.contactText}</p><a className='editorial-email' href={`mailto:${data.contact.email}`}>{data.contact.email}<ArrowUpRight size={28} aria-hidden='true' /></a><div className='vh-social-links'><a href={data.contact.links.linkedin} target='_blank' rel='noreferrer'>LinkedIn<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><a href={data.contact.links.github} target='_blank' rel='noreferrer'>GitHub<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><Link href={`/${language}/resume`}>{copy.resume}<ArrowUpRight size={14} aria-hidden='true' /></Link></div></div>
      </section>
    </div>
  );
}
