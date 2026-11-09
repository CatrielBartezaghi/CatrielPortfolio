'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Static content is passed by the server; only the motion layer runs here. */
export function PortfolioMotion({ children, home = false }: { children: React.ReactNode; home?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.motion-line', { yPercent: 110, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'transform' });
      gsap.utils.toArray<HTMLElement>('.motion-reveal').forEach(element => {
        gsap.from(element, { y: 28, opacity: 0, duration: .75, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: element, start: 'top 93%', once: true } });
      });
    });
    if (home) media.add('(min-width: 821px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)', () => {
      const scene = root.current?.querySelector<HTMLElement>('.vh-story');
      const showcase = root.current?.querySelector<HTMLElement>('.vh-showcase');
      const track = root.current?.querySelector<HTMLElement>('.vh-showcase-track');
      const statement = root.current?.querySelector<HTMLElement>('.vh-statement-section');
      if (!scene || !showcase || !track || !statement) return;
      const text = statement.querySelector<HTMLElement>('.vh-statement');
      if (!text || text.getBoundingClientRect().height + 180 > innerHeight) return;
      scene.classList.add('vh-story--enhanced');
      const distance = () => Math.max(0, track.scrollWidth - scene.clientWidth);
      if (!distance()) { scene.classList.remove('vh-story--enhanced'); return; }
      const lenis = new Lenis({ duration: 1.05, anchors: { offset: -90 } });
      const onScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onScroll);
      let frame = 0;
      const tick = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
      const timeline = gsap.timeline({ scrollTrigger: {
        trigger: scene, start: 'top top', end: () => `+=${distance() + innerHeight * 2.3}`,
        pin: true, scrub: .65, anticipatePin: 1, invalidateOnRefresh: true,
      } });
      const travelDuration = Math.max(1, distance() / 650);
      timeline.to(track, { x: () => -distance(), duration: travelDuration, ease: 'none' });
      timeline.to(showcase, { autoAlpha: 0, duration: .45, ease: 'none' });
      timeline.fromTo(statement, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .55 }, '<.12');
      timeline.fromTo('.vh-text-word', { color: '#858585' }, { color: '#ededed', stagger: .075, duration: .75, ease: 'none' });
      timeline.to({}, { duration: .35 });
      let keyboardNavigation = false;
      const onKey = (event: KeyboardEvent) => { if (event.key === 'Tab') keyboardNavigation = true; };
      const onPointer = () => { keyboardNavigation = false; };
      const onFocus = (event: FocusEvent) => {
        if (!keyboardNavigation) return;
        const card = (event.target as HTMLElement).closest<HTMLElement>('.vh-project');
        const trigger = timeline.scrollTrigger;
        if (!card || !trigger) return;
        const offset = Math.min(distance(), Math.max(0, card.offsetLeft - innerWidth * .08));
        const progress = (offset / distance()) * (travelDuration / timeline.duration());
        lenis.scrollTo(trigger.start + progress * (trigger.end - trigger.start), { immediate: true });
        timeline.progress(progress);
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
        scene.classList.remove('vh-story--enhanced');
      };
    });
    return () => media.revert();
  }, { scope: root, dependencies: [home], revertOnUpdate: true });
  return <div ref={root} className={home ? 'velox-home' : 'velox-case'}>{children}</div>;
}
