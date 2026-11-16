import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import SplitText from '@/components/react-bits/SplitText';
import { ContactLinks } from '@/components/ContactLinks';
import ScrollFloat from '@/components/react-bits/ScrollFloat';
import { MethodJourney } from '@/components/method/MethodJourney';
import { FactoryFlow } from '@/components/method/FactoryFlow';
import { methodContent } from '@/data/method-content';
import { factoryContent } from '@/data/factory-content';
import '@/components/method/method.css';
import '@/app/single-page.css';
import StarBorder from '@/components/react-bits/StarBorder';
import { HomeMethodVisual } from '@/components/HomeMethodVisual';
import { ScrollStatement } from '@/components/react-bits/ScrollStatement';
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
  const method = methodContent[language];
  const factory = factoryContent[language];
  const es = language === 'es';
  const personalProject = positioning.cases.find(item => item.slug === 'tallynorth');
  return (
    <div className='velox-home positioned-home editorial-home'>
      <section className='vh-hero' aria-labelledby='hero-heading'>
        <div className='vh-hero-inner'>
          <div className='editorial-hero-copy'>
          <p className='vh-eyebrow'>{data.hero.name}<span aria-hidden='true'>/</span>{data.hero.eyebrow}</p>
          <SplitText id='hero-heading'><span>{positioning.headline[0]}</span><em>{positioning.headline[1]}</em></SplitText>
          <div className='editorial-hero-bottom'>
            <div>
              <p className='vh-hero-description'>{positioning.subtitle}</p>
              <div className='vh-hero-actions'>
                <a href='#work' className='vh-pill'>{copy.explore}<ArrowDown size={17} aria-hidden='true' /></a>
                <a href={es ? "/catriel-bartezaghi-resume-es.html" : "/catriel-bartezaghi-resume.html"} className='vh-text-link'>{copy.resume}<ArrowUpRight size={17} aria-hidden='true' /></a>
              </div>
            </div>
          </div>
          </div>
          <aside className='editorial-hero-profile' aria-label={language === 'es' ? 'Perfil' : 'Profile'}>
            <div className='editorial-portrait-frame'>
              <Image className='editorial-hero-portrait' src='/me.jpg' alt={language === 'es' ? `Retrato de ${data.hero.name}` : `Portrait of ${data.hero.name}`} fill sizes='(max-width: 700px) 160px, (max-width: 1100px) 24vw, 280px' loading='eager' />
            </div>
            <ul className='vh-profile-facts'>{positioning.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
          </aside>
        </div>
      </section>

      <ScrollStatement language={language} />

      <section className='hp-method vh-container' id='capabilities' aria-labelledby='method-heading'>
        <SectionMeta number='01'>{positioning.methodLabel}</SectionMeta>
        <div className='hp-method-grid'>
          <div>
            <ScrollFloat id='method-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.methodTitle}</ScrollFloat>
            <p>{positioning.methodIntro}</p>
            <a href="#process" className='vh-text-link'>{positioning.methodLink}<ArrowDown size={17} aria-hidden='true' /></a>
          </div>
          <HomeMethodVisual language={language} />
        </div>
      </section>

      <div className='home-process'>
        <MethodJourney language={language} stages={method.stages} content={{ ...method.journey, label: method.nav }}>
          <div className='method-container method-journey-follow-up'>
            <p>{method.context.text}</p>
          </div>
        </MethodJourney>
        <section id='factory' className='vh-container home-factory' aria-labelledby='factory-heading'>
          <p className='vh-eyebrow'>{positioning.factory.label}</p>
          <div className='home-factory-intro'><h2 id='factory-heading'>{positioning.factory.title}</h2><p>{positioning.factory.text}</p></div>
          <FactoryFlow language={language} />
          <details className='home-details'><summary>{es ? 'Cómo coordina el trabajo' : 'How it coordinates the work'}</summary>
            <div className='home-detail-grid'>{factory.decisions.map((text, index) => <div key={text}><h3>{factory.decisionTitles[index]}</h3><p>{text}</p></div>)}</div>
          </details>
        </section>
      </div>

      <section className='hp-erp vh-experience vh-container' id='work' aria-labelledby='experience-heading'>
        <span id='evidence' /><span id='experience' />
        <SectionMeta number='02'>{copy.experience}</SectionMeta>
        <ScrollFloat id='experience-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.experienceTitle}</ScrollFloat>
        <div className='vh-jobs'>
          {data.experience.map(job => (
            <article className='vh-job' key={job.company}>
              <header className='job-header'>
                <div>
                  <h3><a href={job.companyUrl} target='_blank' rel='noreferrer'>{job.company}<ArrowUpRight size={21} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a></h3>
                  <p className='vh-job-role'>{job.role}</p>
                </div>
                <span className='job-period'>{job.year}</span>
              </header>
              <div className='job-body'>
                <p className='vh-job-description'>{job.summary}</p>
                <ul className='vh-job-highlights'>{job.bullets.map(text => <li key={text}>{text}</li>)}</ul>
                <div className='home-job-projects'>
                  {positioning.cases.filter(item => item.company === job.company).map(item => (
                    <details className='home-details' id={item.slug} key={item.slug}>
                      <summary>{item.label}</summary>
                      <p>{item.text}</p>
                      <p>{item.proof}</p>
                      <p className='home-project-status'>{item.status}</p>
                      {data.caseStudies.filter(project => project.slug === item.slug).map(project => (
                        <div key={project.slug}>
                          <div className='home-detail-grid'>
                            {project.decisions.map((decision, index) => <div key={decision}><h4>{project.decisionTitles?.[index] ?? (es ? `Decisión ${index + 1}` : `Decision ${index + 1}`)}</h4><p>{decision}</p></div>)}
                          </div>
                          <h4>{es ? 'Validación' : 'Validation'}</h4>
                          <ul>{project.quality.map(text => <li key={text}>{text}</li>)}</ul>
                          {project.links.map(link => <a className='vh-text-link' key={link.href} href={link.href}>{link.label}<ArrowUpRight size={16} aria-hidden='true' /></a>)}
                        </div>
                      ))}
                    </details>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        {personalProject && (
          <article className='home-personal-project' id={personalProject.slug} aria-labelledby='personal-project-heading'>
            <div>
              <p className='vh-eyebrow'>{es ? 'Producto propio' : 'Personal product'}</p>
              <h3 id='personal-project-heading'>TallyNorth</h3>
              <p className='home-project-status'>{personalProject.status}</p>
            </div>
            <div>
              <p>{personalProject.text}</p>
              <p>{personalProject.proof}</p>
              {personalProject.repository && <a className='vh-text-link' href={personalProject.repository} target='_blank' rel='noreferrer'>{positioning.repositoryLabel}<ArrowUpRight size={17} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a>}
            </div>
          </article>
        )}
        <section className='hp-toolkit' aria-labelledby='toolkit-heading'>
          <h3 id='toolkit-heading' className='vh-eyebrow'>{positioning.stackLabel}</h3>
          <AnimatedContent className='hp-toolkit-grid' distance={18} duration={0.6} stagger={0.09} animateOpacity={false}>
            {positioning.stack.map(group => <article key={group.label}>
              <h4>{group.label}</h4><p>{group.text}</p>
              <ul>{group.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </article>)}
          </AnimatedContent>
        </section>
        <div className='vh-background' id='about'>
          <div><p className='vh-eyebrow'>{positioning.educationLabel}</p><h3>{copy.education}</h3><p>{copy.educationMeta}</p></div>
        </div>
      </section>

      <section className='vh-contact vh-container' id='contact' aria-labelledby='contact-heading'>
        <div className='hp-contact-content'>
          <SectionMeta number='03'>{data.nav.contact}</SectionMeta>
          <ScrollFloat id='contact-heading' containerClassName='editorial-contact-title' splitBy='words' distance={18} stretch={1} ease='power2.out' scrollStart='top 95%' scrollEnd='top 70%'>{copy.contactTitle}</ScrollFloat>
          <p>{positioning.contactText}</p>
          <div className='contact-email-action'>
            <StarBorder as='a' href={`mailto:${data.contact.email}`} className='contact-email-button' color='var(--ed-accent)' trailColor='var(--ed-accent)' backgroundColor='var(--ed-bg)' textColor='var(--ed-paper)' borderColor='var(--ed-accent)' radius={3} duration={8} glow={0.25} trailLength={0.18} hover='brighten' sparkle={false} clickPulse={false}>
              <Mail size={20} strokeWidth={1.6} aria-hidden='true' />
              {language === 'es' ? 'Contactame' : 'Contact me'}
              <ArrowUpRight size={19} aria-hidden='true' />
            </StarBorder>
            <a className='editorial-email' href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
          </div>
          <ContactLinks data={data} language={language} />
        </div>
      </section>
    </div>
  );
}
