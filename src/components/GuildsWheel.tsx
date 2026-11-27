import React, { useEffect, useRef, useState } from 'react';
import { guildsClasses as g } from '../styles/classNames';

const CRESTS = [
  { pattern: '/patterns/brotherhood-of-tale.webp', name: 'Technology' },
  { pattern: '/patterns/tempers.webp', name: 'Research' },
  { pattern: '/patterns/keepers-of-time.webp', name: 'Learning' },
  { pattern: '/patterns/wind-shifters.webp', name: 'Potential' },
  { pattern: '/patterns/seeker-of-forsaken.webp', name: 'Insight' },
  { pattern: '/patterns/brotherhood-of-tale.webp', name: 'Technology' },
  { pattern: '/patterns/tempers.webp', name: 'Research' },
  { pattern: '/patterns/keepers-of-time.webp', name: 'Learning' },
];

const STEP = 360 / CRESTS.length;
const OFFSET = 20;
const TURN_MS = 32000;

export const GuildsWheel: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLParagraphElement>(null);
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
    const name = nameRef.current;
    if (!section || !name) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      name.textContent = CRESTS[0].name;
      return;
    }

    let frame = 0;
    const start = performance.now();
    const crests = [...section.querySelectorAll<HTMLElement>('[data-crest]')];
    const tick = (now: number) => {
      const spin = ((now - start) / TURN_MS) * 360;
      section.style.setProperty('--spin', `${spin}deg`);
      const sectionBox = section.getBoundingClientRect();
      let topCrest = crests[0];
      let topY = Infinity;
      crests.forEach((crest) => {
        const box = crest.getBoundingClientRect();
        if (box.top < topY) {
          topY = box.top;
          topCrest = crest;
        }
      });
      if (topCrest) {
        const box = topCrest.getBoundingClientRect();
        name.textContent = topCrest.dataset.crest || '';
        name.style.left = `${box.left + box.width / 2 - sectionBox.left}px`;
        name.style.top = `${box.bottom - sectionBox.top + 8}px`;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section id="lumivex" ref={sectionRef} className={`${g.guilds} ${shown ? g.in : ''}`} aria-label="Lumivex">
      <div className={g.wheel} aria-hidden="true">
        {CRESTS.map((crest, index) => (
          <div key={index} className={g.spoke} style={{ transform: `rotate(${index * STEP + OFFSET}deg)` }}>
            <span className={g.crest} data-crest={crest.name}>
              <img
                src={crest.pattern}
                srcSet={`${crest.pattern.replace('.webp', '-160.webp')} 160w, ${crest.pattern} 845w`}
                sizes="(max-width: 768px) 16vw, 12.15vw"
                alt=""
                width={845}
                height={836}
                loading="lazy"
              />
            </span>
          </div>
        ))}
      </div>

      <p ref={nameRef} className="guild-live-name">
        {CRESTS[0].name}
      </p>

      <p className={g.kicker}>A new perspective.</p>

      <div className={g.headWrap}>
        <h2 className={g.head}>
          <span className={g.headRow}>Pick your path.</span>
          <span className={g.headRow}>It defines</span>
          <span className={g.headRow}>the work.</span>
        </h2>
      </div>
    </section>
  );
};
