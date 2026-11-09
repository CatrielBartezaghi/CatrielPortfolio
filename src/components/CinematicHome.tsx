import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PortfolioMotion } from '@/components/PortfolioMotion';
import { ProjectVisual } from '@/components/ProjectVisual';
import { homeContent } from '@/data/home-content';
import type { Language, PortfolioData } from '@/data/portfolio';

function SectionMeta({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className='vh-section-meta'><span>{number}</span><span>{children}</span></div>;
}

export function CinematicHome({ data, language }: { data: PortfolioData; language: Language }) {
  const copy = homeContent[language];
  const projects = data.caseStudies.filter(project => project.featured);
  const more = data.caseStudies.filter(project => !project.featured);
  return (
    <PortfolioMotion home>
      <section className='vh-hero' aria-labelledby='hero-heading'>
        <div className='vh-hero-inner'>
          <p className='vh-eyebrow'>{data.hero.name}<span>/</span>Full Stack Software Engineer</p>
          <h1 id='hero-heading'>{copy.headline.map(line => <span className='vh-line-mask' key={line}><span className='motion-line'>{line}</span></span>)}</h1>
          <p className='vh-hero-description'>{copy.subtitle}</p>
          <div className='vh-hero-actions'>
            <a href='#work' className='vh-pill'>{copy.explore}<ArrowDown size={16} aria-hidden='true' /></a>
            <Link href={`/${language}/resume`} className='vh-text-link'>{copy.resume}<ArrowUpRight size={16} aria-hidden='true' /></Link>
          </div>
          <p className='vh-hero-stack'>PHP <span>·</span> Laravel <span>·</span> SQL <span>·</span> React</p>
        </div>
        <div className='vh-hero-foot'><span>Santa Fe, Argentina</span><span>01 — 05</span><ArrowDown size={17} aria-hidden='true' /></div>
      </section>

      <section className='vh-intro vh-container' id='work' aria-labelledby='work-heading'>
        <SectionMeta number='01'>{data.projectsSection.eyebrow}</SectionMeta>
        <div className='vh-intro-grid motion-reveal'><h2 id='work-heading'>{copy.workTitle}</h2><p>{copy.workIntro}</p></div>
        <a className='vh-skip-showcase' href='#capabilities'>{copy.skip}<ArrowDown size={14} aria-hidden='true' /></a>
      </section>
      <div className='vh-story'>
        <section className='vh-showcase' aria-label={data.projectsSection.eyebrow}>
          <div className='vh-showcase-track'>
            {projects.map((project, index) => (
              <article className='vh-project' key={project.slug}>
                <div className='vh-project-top'><span>0{index + 1} / 0{projects.length}</span><span>{project.category}</span></div>
                <div className='vh-project-main'><h3>{project.title}</h3><p>{project.description}</p></div>
                <ProjectVisual type={project.diagram} language={language} />
                <div className='vh-project-bottom'><span className='vh-status'>{project.status}</span><Link href={`/${language}/work/${project.slug}`} className='vh-case-link'>{copy.projectLinks[index]}<ArrowUpRight size={18} aria-hidden='true' /></Link></div>
              </article>
            ))}
          </div>
          <div className='vh-showcase-caption'>{copy.scroll}<ArrowRight size={15} aria-hidden='true' /></div>
        </section>
        <section className='vh-statement-section' aria-label={copy.approach}>
          <div className='vh-container'><p className='vh-eyebrow'>{copy.approach}</p><p className='vh-statement'>{copy.statement.split(' ').map((word, i) => <span className='vh-text-word' key={i}>{word} </span>)}</p></div>
        </section>
      </div>

      <section className='vh-method vh-container' id='capabilities' aria-labelledby='method-heading'>
        <SectionMeta number='02'>{copy.approach}</SectionMeta>
        <div className='vh-intro-grid motion-reveal'><h2 id='method-heading'>{copy.approachTitle}</h2><p>{copy.approachIntro}</p></div>
        <div className='vh-steps'>{copy.steps.map((step, i) => <article className='motion-reveal' key={step.title}><span>0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div>
        <div className='vh-example motion-reveal'><div><p className='vh-eyebrow'>{copy.exampleLabel}</p><h3>{copy.exampleTitle}</h3></div><div><p>{copy.example}</p><p className='vh-example-status'>{copy.exampleStatus}</p><Link href={`/${language}/work/engineering-factory`} className='vh-text-link'>{copy.exampleLink}<ArrowUpRight size={16} aria-hidden='true' /></Link></div></div>
      </section>

      <section className='vh-more vh-container' aria-labelledby='more-heading'>
        <SectionMeta number='03'>{copy.more}</SectionMeta>
        <h2 className='vh-heading motion-reveal' id='more-heading'>{copy.moreTitle}</h2>
        <div className='vh-more-grid'>{more.map(project => <Link href={`/${language}/work/${project.slug}`} className='vh-more-item motion-reveal' key={project.slug}><p className='vh-eyebrow'>{project.employer}</p><h3>{project.title}<ArrowUpRight size={23} aria-hidden='true' /></h3><p>{project.description}</p><div className='vh-tags'>{project.technologies.slice(0, 3).map(tech => <span key={tech}>{tech}</span>)}</div></Link>)}</div>
      </section>

      <section className='vh-experience vh-container' id='experience' aria-labelledby='experience-heading'>
        <SectionMeta number='04'>{copy.experience}</SectionMeta>
        <h2 className='vh-heading motion-reveal' id='experience-heading'>{copy.experienceTitle}</h2>
        <div className='vh-jobs'>{data.experience.map((job, i) => <article className='vh-job motion-reveal' key={job.company}><span>{job.year}</span><div><h3><a href={job.companyUrl} target='_blank' rel='noreferrer'>{job.company}<ArrowUpRight size={21} aria-hidden='true' /><span className='sr-only'>{data.actions.openExternal}</span></a></h3><p className='vh-job-role'>{job.role}</p></div><p>{copy.jobs[i]}</p></article>)}</div>
        <div className='vh-profile motion-reveal' id='about'><p>{copy.about}</p><div><h3>{copy.education}</h3><p className='vh-education-meta'>{copy.educationMeta}</p><p>{copy.thesis}</p><a href={data.academic.link} className='vh-text-link' target='_blank' rel='noreferrer'>{copy.thesisLink}<ArrowUpRight size={15} aria-hidden='true' /><span className='sr-only'>{data.actions.openExternal}</span></a></div></div>
      </section>

      <section className='vh-contact vh-container' id='contact' aria-labelledby='contact-heading'>
        <div className='motion-reveal'><SectionMeta number='05'>{data.nav.contact}</SectionMeta><h2 id='contact-heading'>{copy.contactTitle}</h2><p>{copy.contactText}</p><a className='vh-pill' href={`mailto:${data.contact.email}`}>{data.actions.emailMe}<ArrowUpRight size={18} aria-hidden='true' /></a><a className='vh-contact-email' href={`mailto:${data.contact.email}`}>{data.contact.email}</a><div className='vh-social-links'><a href={data.contact.links.linkedin} target='_blank' rel='noreferrer'>LinkedIn<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><a href={data.contact.links.github} target='_blank' rel='noreferrer'>GitHub<span className='sr-only'>, {data.actions.openExternal}</span><ArrowUpRight size={14} aria-hidden='true' /></a><Link href={`/${language}/resume`}>{copy.resume}<ArrowUpRight size={14} aria-hidden='true' /></Link></div></div>
      </section>
    </PortfolioMotion>
  );
}
