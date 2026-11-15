'use client';

/** Adapted from React Bits ScrollReveal, TS-TW.
 * https://reactbits.dev/r/ScrollReveal-TS-TW.json
 * https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/TextAnimations/ScrollReveal/ScrollReveal.tsx
 * Copyright (c) 2026 David Haz. See LICENSE.md.
 * Portfolio: keeps word splitting and scrubbed reveal; narrows the effect to
 * readable color painting, adds a pinned panel, semantic text and static fallbacks.
 */
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '@/data/portfolio';
import './scroll-statement.css';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const copy = {
  es: {
    label: 'El criterio guía el proceso',
    text: 'Entender el problema. Tomar decisiones con criterio. Dar contexto a los agentes. Desarrollar, revisar y validar. Responder por el resultado.',
    hint: 'Seguí bajando',
  },
  en: {
    label: 'Judgment guides the process',
    text: 'Understand the problem. Make informed decisions. Give agents the context they need. Develop, review and validate. Take responsibility for the result.',
    hint: 'Keep scrolling',
  },
};

export function ScrollStatement({ language }: { language: Language }) {
  const content = copy[language];
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    const media = gsap.matchMedia();
    let active = true;
    media.add('(min-width: 900px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)', () => {
      const panel = section.querySelector<HTMLElement>('.scroll-statement-panel');
      const words = section.querySelectorAll<HTMLElement>('[data-piece]');
      if (!panel || !words.length) return;
      section.classList.add('scroll-statement--pinned');
      const headerHeight = () => document.querySelector('.site-header')?.getBoundingClientRect().height ?? 76;
      // Keep the natural reading layout when zoom or larger type cannot fit.
      if (panel.scrollHeight > window.innerHeight - headerHeight()) {
        section.classList.remove('scroll-statement--pinned');
        return;
      }
      const styles = getComputedStyle(section);
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: () => `top ${headerHeight()}`,
          end: () => `+=${window.innerHeight * 1.15}`,
          pin: panel,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      timeline.fromTo(words,
        { color: styles.getPropertyValue('--ed-subtle').trim() || '#a5abb3' },
        { color: styles.getPropertyValue('--ed-paper').trim() || '#f0ece4', stagger: 0.1, duration: 0.18, ease: 'none' },
      );
      timeline.to('.scroll-statement-line > span', { scaleX: 1, duration: timeline.duration(), ease: 'none' }, 0);
      document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
      return () => { section.classList.remove('scroll-statement--pinned'); };
    });
    return () => { active = false; media.revert(); };
  }, { scope: root });

  return (
    <section ref={root} className='scroll-statement' aria-labelledby='scroll-statement-label'>
      <div className='scroll-statement-panel'>
        <div className='scroll-statement-content'>
          <p id='scroll-statement-label' className='scroll-statement-label'>{content.label}</p>
          <p className='scroll-statement-text'>
            <span className='sr-only'>{content.text}</span>
            <span aria-hidden='true'>{content.text.split(/(\s+)/).map((word, index) => word.trim()
              ? <span className='inline-block' data-piece key={index}>{word}</span>
              : word)}</span>
          </p>
          <span className='scroll-statement-hint' aria-hidden='true'>{content.hint}<ArrowDown size={14} /></span>
          <div className='scroll-statement-line' aria-hidden='true'><span /></div>
        </div>
      </div>
    </section>
  );
}
