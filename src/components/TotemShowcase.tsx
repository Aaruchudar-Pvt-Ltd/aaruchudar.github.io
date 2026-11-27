import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { totemClasses as t } from '../styles/classNames';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MindView {
  slug: string;
  pill: string;
  back: string;
  front: string;
  blurb: string;
  pitch: string;
  image: string;
}

const VIEWS: MindView[] = [
  {
    slug: 'assess',
    pill: 'Assess',
    back: 'Assess',
    front: 'the mind',
    blurb: 'Cognitive assessment, without turning a mind into one score.',
    pitch: 'Riaura is the product and experience side of Aaruchudar.',
    image: '/products/assess-assessment.webp?v=2',
  },
  {
    slug: 'neuro',
    pill: 'Neuro',
    back: 'Neuro',
    front: 'the signal',
    blurb: 'Neurotechnology that stays close to how people think.',
    pitch: 'A way to listen to cognition, then turn that into an experience.',
    image: '/products/neuro-lens.webp?v=2',
  },
  {
    slug: 'labs',
    pill: 'Labs',
    back: 'Labs',
    front: 'the work',
    blurb: 'Cognitive labs for attention, memory, and learning.',
    pitch: 'A place to see how abilities show up, and how they change.',
    image: '/products/labs.webp?v=2',
  },
  {
    slug: 'experience',
    pill: 'Experience',
    back: 'Experience',
    front: 'around it',
    blurb: 'Related experiences beside assessment and the labs.',
    pitch: 'Riaura keeps its own identity. Aaruchudar is the context around it.',
    image: '/products/experiences.webp?v=2',
  },
];

export const TotemShowcase: React.FC = () => {
  const holdRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const active = VIEWS[activeIdx];

  const prev = () => setActiveIdx((index) => (index - 1 + VIEWS.length) % VIEWS.length);
  const next = () => setActiveIdx((index) => (index + 1) % VIEWS.length);

  useGSAP(() => {
    const section = sectionRef.current;
    const nextSection = document.getElementById('principles');
    if (!section || !nextSection) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(section, {
        scale: 0.86,
        opacity: 0,
        borderRadius: 32,
        ease: 'none',
        scrollTrigger: {
          trigger: nextSection,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });
    });

    return () => motion.revert();
  }, { scope: holdRef });

  return (
    <div className="ch5-hold" ref={holdRef}>
    <section id="products" ref={sectionRef} className={t.totem} aria-label="Ri-Aura">
      <div className={t.backdrop} />

      <div className={t.topbar}>
        <p className={t.oneLiner} key={active.slug}>
          {active.blurb}
        </p>
        <div className={t.number} aria-hidden="true">
          <span className={t.paren}>(</span>
          <span className={t.digit} key={activeIdx}>
            {activeIdx + 1}
          </span>
          <span className={t.paren}>)</span>
        </div>
      </div>

      <div className={t.nameBack} aria-hidden="true" key={`${active.slug}-back`}>
        <span className={t.wordMask}>
          <span className={t.word}>{active.back}</span>
        </span>
      </div>

      <div className={`${t.stage} totem-stage`}>
        <img key={active.slug} className="totem-view" src={active.image} alt="" />
      </div>

      <div className={t.scrim} />

      <h2 className={t.nameFront} key={`${active.slug}-front`}>
        <span className="visually-hidden">{`${active.back} ${active.front}`}</span>
        <span aria-hidden="true">
          {active.front.split(' ').map((word) => (
            <span className={t.wordMask} key={word}>
              <span className={t.word}>{word}</span>
            </span>
          ))}
        </span>
      </h2>

      <div className={t.bottom}>
        <h3 className={t.title}>
          <span className={t.titleLine}>Product and</span>
          <span className={t.titleLine}>experience.</span>
        </h3>

        <div className={t.selector}>
          <div className="totem-nav">
            <button type="button" className="totem-next" onClick={prev} aria-label="Previous view">
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M14 9H4M8 5L4 9l4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" className="totem-next" onClick={next} aria-label="Next view">
              <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <p className={t.pitch}>{active.pitch}</p>
          <div className={t.pills} role="tablist" aria-label="Ri-Aura">
            {VIEWS.map((view, index) => (
              <button
                key={view.slug}
                type="button"
                role="tab"
                aria-selected={index === activeIdx}
                className={`${t.pill} ${index === activeIdx ? t.pillOn : ''}`}
                onClick={() => setActiveIdx(index)}
              >
                {view.pill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};
