'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Server-rendered content stays readable before animation and without JavaScript. */
export function PortfolioMotion({ children, home = false }: { children: React.ReactNode; home?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.motion-line', { yPercent: 110, duration: .85, stagger: .1, ease: 'power3.out', clearProps: 'transform' });
      gsap.utils.toArray<HTMLElement>('.motion-reveal').forEach(element => {
        gsap.from(element, { y: 24, opacity: 0, duration: .6, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: element, start: 'top 94%', once: true } });
      });
      const statement = root.current?.querySelector('.vh-statement');
      if (statement) gsap.fromTo('.vh-text-word', { color: '#797979' }, {
        color: '#ededed', stagger: .08, ease: 'none',
        scrollTrigger: { trigger: statement, start: 'top 80%', end: 'bottom 50%', scrub: .5 },
      });
    });
    if (home) media.add('(min-width: 900px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)', () => {
      const showcase = root.current?.querySelector<HTMLElement>('.vh-showcase');
      const track = root.current?.querySelector<HTMLElement>('.vh-showcase-track');
      if (!showcase || !track) return;
      showcase.classList.add('vh-showcase--enhanced');
      const cards = Array.from(track.querySelectorAll<HTMLElement>('.vh-project'));
      // Use the reading layout when zoom or text size leaves too little vertical room.
      if (cards.some(card => card.getBoundingClientRect().height > innerHeight - 120)) {
        showcase.classList.remove('vh-showcase--enhanced');
        return;
      }
      const distance = () => Math.max(0, track.scrollWidth - showcase.clientWidth);
      if (!distance()) { showcase.classList.remove('vh-showcase--enhanced'); return; }
      const lenis = new Lenis({ duration: .9, anchors: true });
      const onScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onScroll);
      let frame = 0;
      const tick = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
      // Velox's pinned showcase: vertical scrolling moves the project track sideways.
      const animation = gsap.to(track, {
        x: () => -distance(), ease: 'none',
        scrollTrigger: { trigger: showcase, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: .65, anticipatePin: 1, invalidateOnRefresh: true },
      });
      let keyboardNavigation = false;
      const onKey = (event: KeyboardEvent) => { if (event.key === 'Tab') keyboardNavigation = true; };
      const onPointer = () => { keyboardNavigation = false; };
      const onFocus = (event: FocusEvent) => {
        if (!keyboardNavigation) return;
        const card = (event.target as HTMLElement).closest<HTMLElement>('.vh-project');
        const trigger = animation.scrollTrigger;
        if (!card || !trigger) return;
        const offset = Math.min(distance(), Math.max(0, card.offsetLeft - innerWidth * .08));
        const progress = offset / distance();
        lenis.scrollTo(trigger.start + progress * (trigger.end - trigger.start), { immediate: true });
        animation.progress(progress);
      };
      track.addEventListener('focusin', onFocus);
      document.addEventListener('keydown', onKey);
      document.addEventListener('pointerdown', onPointer);
      let active = true;
      document.fonts.ready.then(() => { if (active) ScrollTrigger.refresh(); });
      return () => {
        active = false;
        track.removeEventListener('focusin', onFocus);
        document.removeEventListener('keydown', onKey);
        document.removeEventListener('pointerdown', onPointer);
        cancelAnimationFrame(frame);
        lenis.off('scroll', onScroll);
        lenis.destroy();
        showcase.classList.remove('vh-showcase--enhanced');
      };
    });
    return () => media.revert();
  }, { scope: root, dependencies: [home], revertOnUpdate: true });
  return <div ref={root} className={home ? 'velox-home' : 'velox-case'}>{children}</div>;
}
