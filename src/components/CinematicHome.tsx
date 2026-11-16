import Link from 'next/link';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react';
import AnimatedContent from '@/components/react-bits/AnimatedContent';
import SplitText from '@/components/react-bits/SplitText';
import { ContactLinks } from '@/components/ContactLinks';
import ScrollFloat from '@/components/react-bits/ScrollFloat';
import ScrollStack, { ScrollStackItem } from '@/components/react-bits/ScrollStack';
import { ExperienceArtwork } from '@/components/ExperienceArtwork';
import '@/app/experience-stack.css';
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
                <Link href={`/${language}/resume`} className='vh-text-link'>{copy.resume}<ArrowUpRight size={17} aria-hidden='true' /></Link>
              </div>
            </div>
          </div>
          </div>
          <aside className='editorial-hero-profile' aria-label={language === 'es' ? 'Perfil' : 'Profile'}>
            <div className='editorial-portrait-frame'>
              <Image className='editorial-hero-portrait' src='/me.jpg' alt={language === 'es' ? `Retrato de ${data.hero.name}` : `Portrait of ${data.hero.name}`} fill sizes='(max-width: 700px) 220px, (max-width: 1100px) 28vw, 360px' loading='eager' />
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
            <Link href={`/${language}/how-i-work`} className='vh-text-link'>{positioning.methodLink}<ArrowUpRight size={17} aria-hidden='true' /></Link>
          </div>
          <HomeMethodVisual language={language} />
        </div>
        <aside className='hp-method-factory' aria-labelledby='factory-heading'>
          <p className='vh-eyebrow'>{positioning.factory.label}</p>
          <div><h3 id='factory-heading'>{positioning.factory.title}</h3><p>{positioning.factory.text}</p><Link href={`/${language}/how-i-work/factory`} className='vh-text-link'>{positioning.factory.link}<ArrowUpRight size={17} aria-hidden='true' /></Link></div>
        </aside>
      </section>

      <section className='hp-erp vh-container' id='work' aria-labelledby='work-heading'>
        <SectionMeta number='02'>{positioning.erpLabel}</SectionMeta>
        <div className='vh-intro-grid'>
          <ScrollFloat id='work-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.erpTitle}</ScrollFloat>
          <div className='hp-erp-context'><p>{positioning.erpIntro}</p><p>{positioning.erpRole}</p></div>
        </div>
        <section className='hp-cases' aria-labelledby='cases-heading'>
          <header className='hp-cases-intro'>
            <h3 id='cases-heading'>{positioning.casesTitle}</h3>
            <p>{positioning.casesIntro}</p>
          </header>
          <ScrollStack className='experience-stack' useWindowScroll smoothScroll={false} snap={false} stackPosition='100px' itemDistance={110} itemStackDistance={16} itemScale={.025} baseScale={.92} dimAmount={.12} holdDistance={100}>
            {positioning.cases.map((item, index) => <ScrollStackItem key={item.slug} itemClassName={`experience-panel experience-panel-${index}`}>
              <article aria-labelledby={`case-${item.slug}`}>
              <p className='hp-case-kicker'><span aria-hidden='true'>{String(index + 1).padStart(2, '0')}</span>{item.label}</p>
              <div className='experience-panel-body'><div className='experience-panel-copy'>
              <h4 id={`case-${item.slug}`}>{item.title}</h4>
              <p className='hp-case-context'>{item.text}</p>
              <p className='hp-case-proof'>{item.proof}</p>
              <ul className='hp-case-skills' aria-label={language === 'es' ? 'Habilidades aplicadas' : 'Skills applied'}>{item.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div><ExperienceArtwork index={index} language={language} /></div>
              <div className='hp-case-footer'>
                <p className='vh-status'>{item.status}</p>
                <div className='hp-case-links'>
                  <Link className='vh-text-link' href={`/${language}/work/${item.slug}`}>{item.link}<ArrowUpRight size={17} aria-hidden='true' /></Link>
                  {item.repository && <a className='vh-text-link' href={item.repository} target='_blank' rel='noreferrer'>{positioning.repositoryLabel}<ArrowUpRight size={17} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a>}
                </div>
              </div>
              </article>
            </ScrollStackItem>)}
          </ScrollStack>
        </section>
      </section>

      <section className='vh-experience vh-container' id='experience' aria-labelledby='experience-heading'>
        <SectionMeta number='03'>{copy.experience}</SectionMeta>
        <ScrollFloat id='experience-heading' containerClassName='vh-heading' splitBy='words' distance={24} stretch={1.05} ease='power2.out' scrollStart='top 95%' scrollEnd='top 65%'>{positioning.experienceTitle}</ScrollFloat>
        <div className='vh-jobs'>{data.experience.map((job) => <article className='vh-job' key={job.company}>
          <header className='job-header'><div><h3><a href={job.companyUrl} target='_blank' rel='noreferrer'>{job.company}<ArrowUpRight size={21} aria-hidden='true' /><span className='sr-only'>, {data.actions.openExternal}</span></a></h3><p className='vh-job-role'>{job.role}</p></div><span className='job-period'>{job.year}</span></header>
          <div className='job-body'><p className='vh-job-description'>{job.summary}</p><ul className='vh-job-highlights'>{job.bullets.map(text => <li key={text}>{text}</li>)}</ul></div>
        </article>)}</div>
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
          <SectionMeta number='04'>{data.nav.contact}</SectionMeta>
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
