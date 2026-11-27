import React, { useEffect, useRef, useState } from 'react';
import { guildsClasses as g } from '../styles/classNames';

const CRESTS = [
  { pattern: '/patterns/cognition.webp', name: 'Cognition' },
  { pattern: '/patterns/research.webp', name: 'Research' },
  { pattern: '/patterns/plasticity.webp', name: 'Plasticity' },
  { pattern: '/patterns/learning.webp', name: 'Learning' },
  { pattern: '/patterns/insight.webp', name: 'Insight' },
  { pattern: '/patterns/cognition.webp', name: 'Cognition' },
  { pattern: '/patterns/research.webp', name: 'Research' },
  { pattern: '/patterns/plasticity.webp', name: 'Plasticity' },
];

const STEP = 360 / CRESTS.length;
const OFFSET = 20;
const TURN_MS = 32000;

export const GuildsWheel: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShown(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const spin = ((now - start) / TURN_MS) * 360;
      section.style.setProperty('--spin', `${spin}deg`);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="lumivex" ref={sectionRef} className={`${g.guilds} ${shown ? g.in : ''}`} aria-label="Lumivex">
      <div className={g.wheel}>
        {CRESTS.map((crest, index) => {
          const angle = index * STEP + OFFSET;
          return (
            <div key={index} className={g.spoke} style={{ transform: `rotate(${angle}deg)` }}>
              <span className={g.crest} data-crest={crest.name} style={{ ['--crest-angle' as string]: `${angle}deg` }}>
                <img
                  src={crest.pattern}
                  srcSet={`${crest.pattern.replace('.webp', '-160.webp')} 160w, ${crest.pattern} 845w`}
                  sizes="(max-width: 768px) 16vw, 12.15vw"
                  alt=""
                  width={1024}
                  height={1024}
                  loading="lazy"
                />
                <span className="crest-name"><span>{crest.name}</span></span>
              </span>
            </div>
          );
        })}
      </div>

      <p className={g.kicker}>Lumivex Neuro Labs.</p>

      <div className={g.headWrap}>
        <h2 className={g.head}>
          <span className={g.headRow}>Research on</span>
          <span className={g.headRow}>cognition and</span>
          <span className={g.headRow}>plasticity.</span>
        </h2>
      </div>
    </section>
  );
};
