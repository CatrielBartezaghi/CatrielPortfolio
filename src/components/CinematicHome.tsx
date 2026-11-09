import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PortfolioMotion } from '@/components/PortfolioMotion';
import { homeContent } from '@/data/home-content';
import type { Language, PortfolioData } from '@/data/portfolio';

function SectionMeta({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className='vh-section-meta'><span>{number}</span><span>{children}</span></div>;
}

export function CinematicHome({ data, language }: { data: PortfolioData; language: Language }) {
  const copy = homeContent[language];
  const projects = data.caseStudies;
  return (
    <PortfolioMotion home>
      <section className='vh-hero' aria-labelledby='hero-heading'>
        <div className='vh-hero-inner'>
          <p className='vh-eyebrow'>{data.hero.name}<span aria-hidden='true'>/</span>Full Stack Software Engineer</p>
          <h1 id='hero-heading'>{copy.headline.map(line => <span className='vh-line-mask' key={line}><span className='motion-line'>{line}</span></span>)}</h1>
          <p className='vh-hero-description'>{copy.subtitle}</p>
          <a href='#work' className='vh-scroll-cue'>{copy.explore}<ArrowDown size={17} aria-hidden='true' /></a>
        </div>
      </section>

      <section className='vh-ai vh-container' id='capabilities' aria-labelledby='ai-heading'>
        <p className='vh-eyebrow'>{copy.ai.label}</p>
        <h2 className='vh-ai-title motion-reveal' id='ai-heading'>{copy.ai.title}</h2>
        <p className='vh-ai-intro motion-reveal'>{copy.ai.intro}</p>
        <ol className='vh-ai-sequence'>
          {copy.ai.steps.map((step, index) => (
            <li className='motion-reveal' key={step.title}>
              <span className='vh-ai-number'>0{index + 1}</span>
              <h3>{step.title}</h3><p>{step.text}</p>
            </li>
          ))}
        </ol>
        <p className='vh-ai-note motion-reveal'>{copy.ai.principle}</p>
        <Link href={`/${language}/work/engineering-factory`} className='vh-text-link'>{copy.ai.link}<ArrowUpRight size={16} aria-hidden='true' /></Link>
      </section>

      <section className='vh-intro vh-container' id='work' aria-labelledby='work-heading'>
        <SectionMeta number='02'>{data.projectsSection.eyebrow}</SectionMeta>
        <div className='vh-intro-grid motion-reveal'><h2 id='work-heading'>{copy.workTitle}</h2><p>{copy.workIntro}</p></div>
        <a className='vh-skip-showcase' href='#experience'>{copy.skip}<ArrowDown size={14} aria-hidden='true' /></a>
      </section>
      <div className='vh-story'>
        <section className='vh-showcase' aria-label={data.projectsSection.eyebrow}>
          <div className='vh-showcase-track'>
            {projects.map((project, index) => (
              <article className='vh-project' key={project.slug}>
                <div className='vh-project-top'><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><span>{project.category}</span></div>
                <div className='vh-project-main'>
                  <p className='vh-project-employer'>{project.employer}</p>
                  <h3>{project.title}</h3><p>{project.description}</p>
                </div>
                <div className='vh-project-bottom'>
                  <div className='vh-tags'>{project.technologies.slice(0, 3).map(tech => <span key={tech}>{tech}</span>)}</div>
                  <Link href={`/${language}/work/${project.slug}`} className='vh-case-link'>{data.actions.viewCase}<ArrowUpRight size={18} aria-hidden='true' /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className='vh-statement-section' aria-label={copy.approach}>
          <div className='vh-container'><p className='vh-eyebrow'>{copy.approach}</p><p className='vh-statement'>{copy.statement.split(' ').map((word, i) => <span className='vh-text-word' key={i}>{word} </span>)}</p></div>
        </section>
      </div>

      <section className='vh-experience vh-container' id='experience' aria-labelledby='experience-heading'>
        <SectionMeta number='03'>{copy.experience}</SectionMeta>
        <h2 className='vh-heading motion-reveal' id='experience-heading'>{copy.experienceTitle}</h2>
        <div className='vh-jobs'>{data.experience.map((job, i) => <article className='vh-job motion-reveal' key={job.company}>
          <span>{job.year}</span>
          <div><h3><a href={job.companyUrl} target='_blank' rel='noreferrer'>{job.company}<ArrowUpRight size={21} aria-hidden='true' /><span className='sr-only'>{data.actions.openExternal}</span></a></h3><p className='vh-job-role'>{job.role}</p><p className='vh-job-description'>{copy.jobs[i]}</p></div>
        </article>)}</div>
      </section>

      <section className='vh-about vh-container' id='about' aria-labelledby='about-heading'>
        <SectionMeta number='04'>{data.nav.about}</SectionMeta>
        <div className='vh-about-grid motion-reveal'>
          <h2 id='about-heading'>{copy.education}</h2>
          <div><p>{copy.about}</p><a className='vh-text-link' href={data.academic.link} target='_blank' rel='noreferrer'>{copy.thesisLink}<ArrowUpRight size={15} aria-hidden='true' /><span className='sr-only'>{data.actions.openExternal}</span></a></div>
        </div>
      </section>

      <section className='vh-contact vh-container' id='contact' aria-labelledby='contact-heading'>
        <div className='motion-reveal'><SectionMeta number='05'>{data.nav.contact}</SectionMeta><h2 id='contact-heading'>{copy.contactTitle}</h2><p>{copy.contactText}</p><a className='vh-pill' href={`mailto:${data.contact.email}`}>{data.actions.emailMe}<ArrowUpRight size={18} aria-hidden='true' /></a><div className='vh-social-links'><a href={data.contact.links.linkedin} target='_blank' rel='noreferrer'>LinkedIn<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><a href={data.contact.links.github} target='_blank' rel='noreferrer'>GitHub<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><Link href={`/${language}/resume`}>{copy.resume}<ArrowUpRight size={14} aria-hidden='true' /></Link></div></div>
      </section>
    </PortfolioMotion>
  );
}
