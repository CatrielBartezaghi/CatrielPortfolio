'use client';

/** React Bits SplitText, TS-TW.
 * Source: https://reactbits.dev/r/SplitText-TS-TW.json
 * Copyright (c) 2026 David Haz. See LICENSE.md.
 * Adaptations: load-only word reveal, visible SSR, semantic children,
 * responsive wrapping and live reduced-motion support. Uses existing GSAP.
 */
import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';

gsap.registerPlugin(GSAPSplitText, useGSAP);

export default function SplitText({ id, children }: { id: string; children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    const el = heading.current;
    if (!el) return;
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      let active = true;
      let split: GSAPSplitText | undefined;
      document.fonts.ready.then(() => {
        if (!active) return;
        split = GSAPSplitText.create(el, {
          type: 'words', smartWrap: true, wordsClass: 'hero-word',
          onSplit(self) {
            return gsap.fromTo(self.words,
              { opacity: 0, y: 24, filter: 'blur(5px)' },
              { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, stagger: 0.065, ease: 'power3.out', clearProps: 'transform,filter,opacity' },
            );
          },
        });
      });
      return () => { active = false; split?.revert(); };
    });
    return () => media.revert();
  }, { scope: heading, dependencies: [children], revertOnUpdate: true });
  return <h1 id={id} ref={heading}>{children}</h1>;
}
