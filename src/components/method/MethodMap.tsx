'use client';

import { useEffect, useRef, useState } from 'react';
import type { MethodStageId } from '@/data/method-content';

export function MethodMap({ title, stages }: { title: string; stages: { id: MethodStageId; label: string }[] }) {
  const [current, setCurrent] = useState<MethodStageId>(stages[0].id);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = stages.map(stage => document.getElementById(stage.id));
    let frame = 0;
    const update = () => {
      frame = 0;
      // On narrow layouts the map sits below the fixed site navigation.
      const map = navigation.current?.getBoundingClientRect();
      const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const scrollMargin = sections[0] ? parseFloat(getComputedStyle(sections[0]).scrollMarginTop) || 0 : 0;
      const anchorOffset = scrollPadding + scrollMargin;
      const threshold = window.matchMedia('(max-width: 900px)').matches && map
        ? Math.max(anchorOffset + 2, map.bottom + 28)
        : Math.max(150, anchorOffset + 2);
      let active = stages[0].id;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= threshold) active = stages[index].id;
      });
      setCurrent(active);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    window.addEventListener('hashchange', schedule);
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => { if (section) observer.observe(section); });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pageshow', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [stages]);

  return (
    <nav ref={navigation} className='method-map' aria-label={title}>
      <p>{title}<span aria-hidden='true'> / 06</span></p>
      <ol>
        {stages.map((stage, index) => (
          <li key={stage.id}><a href={`#${stage.id}`} aria-current={current === stage.id ? 'step' : undefined}><span className='method-map-number'>{String(index + 1).padStart(2, '0')}</span><span>{stage.label}</span><span className='method-map-marker' aria-hidden='true'>←</span></a></li>
        ))}
      </ol>
    </nav>
  );
}
