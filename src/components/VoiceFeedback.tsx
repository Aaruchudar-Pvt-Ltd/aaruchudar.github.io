import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { voiceClasses } from '../styles/classNames';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COL_L_WORDS = ['One', 'shared', 'vision'];
const COL_R_WORDS = ['Two', 'linked', 'paths'];

const BODY_L =
  'Aaruchudar is an ecosystem for human intelligence: research, technology, learning, and people, held in one context.';

const BODY_R =
  'Riaura is the product and experience. Lumivex Neuro Labs is the science. Each keeps its own identity and its own site.';

const MARKS = [
  { src: '/logos/riaura.png', alt: 'RiAura' },
  { src: '/logos/lumivex.webp?v=2', alt: 'Lumivex Neuro Labs' },
];

export const VoiceFeedback: React.FC = () => {
  const holdRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const hold = holdRef.current;
      const section = sectionRef.current;
      if (!hold || !section) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(section, { '--vreveal': 1, '--vsheet': 0 });
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          section,
          { '--vreveal': 0, '--vsheet': 1 },
          {
            '--vreveal': 1,
            '--vsheet': 0,
            ease: 'none',
            scrollTrigger: {
              trigger: hold,
              start: 'top 80%',
              end: 'top 20%',
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: holdRef }
  );

  return (
    <div className="ch4-hold" ref={holdRef}>
    <section id="founder" className={voiceClasses.voice} ref={sectionRef}>
      {/* Head Row */}
      <div className={voiceClasses.headRow}>
        <div className={voiceClasses.colL} aria-hidden="true">
          {COL_L_WORDS.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <div className={voiceClasses.colR} aria-hidden="true">
          {COL_R_WORDS.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </div>

      <div className="ch4-marks">
        {MARKS.map((mark) => (
          <div className="ch4-mark" key={mark.alt}>
            <img src={mark.src} alt={mark.alt} width={900} height={900} />
          </div>
        ))}
      </div>

      {/* Bottom Narrative Body */}
      <div className={voiceClasses.bodyRow}>
        <div className={voiceClasses.bodyL}>
          <p>{BODY_L}</p>
        </div>
        <div className={voiceClasses.bodyR}>
          <p>{BODY_R}</p>
        </div>
      </div>
    </section>
    </div>
  );
};
