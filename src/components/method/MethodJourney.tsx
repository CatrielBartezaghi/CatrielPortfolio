'use client';

import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CornerDownRight } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SpotlightCard from '@/components/react-bits/SpotlightCard';
import type { Language } from '@/data/portfolio';
import { type methodContent, type MethodStage } from '@/data/method-content';
import './method-journey.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type JourneyCopy = (typeof methodContent)[Language]['journey'];

export function MethodJourney({ stages, content, children }: { language: Language; stages: MethodStage[]; content: JourneyCopy; children?: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const pinnedTrigger = useRef<ScrollTrigger | null>(null);
  const [current, setCurrent] = useState(0);

  const goTo = (index: number) => {
    const card = track.current?.children[index] as HTMLElement | undefined;
    const view = viewport.current;
    if (!card || !view || !track.current) return;
    const distance = Math.max(0, track.current.scrollWidth - view.clientWidth);
    const offset = Math.min(distance, Math.max(0, card.offsetLeft));
    const trigger = pinnedTrigger.current;
    if (trigger && distance) {
      view.scrollLeft = 0;
      window.scrollTo({ top: trigger.start + (offset / distance) * (trigger.end - trigger.start), behavior: 'instant' });
      ScrollTrigger.update();
    } else {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) card.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      else view.scrollTo({ left: offset, behavior: 'smooth' });
    }
    setCurrent(index);
  };

  useGSAP(() => {
    const section = root.current;
    const view = viewport.current;
    const rail = track.current;
    const panel = section?.querySelector<HTMLElement>('.method-journey-panel');
    if (!section || !view || !rail || !panel) return;
    const cards = Array.from(rail.children) as HTMLElement[];
    const media = gsap.matchMedia();
    let mounted = true;
    const distance = () => Math.max(0, rail.scrollWidth - view.clientWidth);
    const paintPosition = (offset: number) => {
      // Preserve the final stage when multiple cards fit inside the viewport.
      const index = distance() - offset < 2 ? cards.length - 1 : cards.reduce((nearest, card, i) => Math.abs(card.offsetLeft - offset) < Math.abs(cards[nearest].offsetLeft - offset) ? i : nearest, 0);
      setCurrent(index);
    };
    const onScroll = () => { if (!pinnedTrigger.current) paintPosition(view.scrollLeft); };
    view.addEventListener('scroll', onScroll, { passive: true });

    media.add('(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      section.classList.add('method-journey--pinned');
      const headerHeight = () => document.querySelector('.site-header')?.getBoundingClientRect().height ?? 76;
      if (!distance() || panel.scrollHeight > window.innerHeight - headerHeight()) {
        section.classList.remove('method-journey--pinned');
        return;
      }
      view.scrollLeft = 0;
      const animation = gsap.to(rail, {
        x: () => -distance(), ease: 'none',
        onUpdate: () => paintPosition(-Number(gsap.getProperty(rail, 'x'))),
        scrollTrigger: {
          trigger: section, start: () => `top ${headerHeight()}`,
          end: () => `+=${distance() * .65}`, pin: panel, scrub: true,
          invalidateOnRefresh: true, anticipatePin: 1,
          onRefresh: self => { pinnedTrigger.current = self; },
        },
      });
      pinnedTrigger.current = animation.scrollTrigger ?? null;
      const onFocus = (event: FocusEvent) => {
        const target = event.target as HTMLElement;
        const card = target.closest<HTMLElement>('.method-journey-card');
        const trigger = pinnedTrigger.current;
        if (!card || !trigger || !distance() || !target.matches(':focus-visible')) return;
        view.scrollLeft = 0;
        const progress = Math.min(1, Math.max(0, card.offsetLeft / distance()));
        window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: 'instant' });
        animation.progress(progress);
      };
      rail.addEventListener('focusin', onFocus);
      return () => {
        pinnedTrigger.current = null;
        rail.removeEventListener('focusin', onFocus);
        section.classList.remove('method-journey--pinned');
      };
    });
    document.fonts.ready.then(() => { if (mounted) ScrollTrigger.refresh(); });
    return () => { mounted = false; view.removeEventListener('scroll', onScroll); media.revert(); };
  }, { scope: root, dependencies: [stages], revertOnUpdate: true });

  return (
    <section id='process' ref={root} className='method-journey' aria-labelledby='method-journey-title'>
      <div className='method-journey-panel method-container'>
        <div className='method-journey-heading'>
          <div><p className='method-eyebrow'>{content.label}</p><h2 id='method-journey-title'>{content.title}</h2></div>
          <a href='#evidence' className='method-journey-skip'>{content.skip}<ArrowUpRight size={15} aria-hidden='true' /></a>
        </div>
        <div ref={viewport} className='method-journey-viewport' onKeyDown={event => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            const index = Math.max(0, Math.min(stages.length - 1, current + (event.key === 'ArrowRight' ? 1 : -1)));
            goTo(index);
            (track.current?.children[index].firstElementChild as HTMLElement | null)?.focus({ preventScroll: true });
          }
        }}>
          <ol ref={track} className='method-journey-track'>
            {stages.map((stage, index) => (
              <li id={stage.id} key={stage.id} className='method-journey-card' data-current={index === current ? '' : undefined}>
                <SpotlightCard className='method-journey-surface' tabIndex={0} aria-labelledby={`${stage.id}-title`}
                  spotlightColor='var(--journey-ink)' spotlightSize={280} intensity={.04} borderGlow={.12} proximity={0} flare={false}
                  style={{ '--spotlight-card-surface': 'var(--journey-surface)', '--spotlight-card-border': 'var(--journey-rule)', '--spotlight-card-shadow': 'none' } as CSSProperties}>
                  <p className='method-journey-kicker'><span>{String(index + 1).padStart(2, '0')}</span>{stage.label}</p>
                  <h3 id={`${stage.id}-title`}>{stage.title}</h3>
                  <p className='method-journey-description'>{stage.description}</p>
                  <p className='method-journey-output'><ArrowUpRight size={14} aria-hidden='true' />{stage.output}</p>
                </SpotlightCard>
              </li>
            ))}
          </ol>
        </div>
        <div className='method-journey-navigation'>
          <nav className='method-journey-steps' aria-label={content.label}>{stages.map((stage, index) => <button key={stage.id} type='button' onClick={() => goTo(index)} aria-label={`${content.goTo} ${index + 1}: ${stage.label}`} aria-controls={stage.id} aria-current={current === index ? 'step' : undefined}><span>{String(index + 1).padStart(2, '0')}</span><i /></button>)}</nav>
          <span className='method-journey-hint' aria-hidden='true'><span>{content.hint}</span><span>{content.touchHint}</span></span>
          <div className='method-journey-arrows'><button type='button' aria-label={content.previous} disabled={current === 0} onClick={() => goTo(current - 1)}><ArrowLeft size={18} /></button><span aria-hidden='true'>{String(current + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span><button type='button' aria-label={content.next} disabled={current === stages.length - 1} onClick={() => goTo(current + 1)}><ArrowRight size={18} /></button></div>
        </div>
        <p className='method-journey-loop'><CornerDownRight size={16} aria-hidden='true' />{content.loop}</p>
      </div>
      {children}
    </section>
  );
}
