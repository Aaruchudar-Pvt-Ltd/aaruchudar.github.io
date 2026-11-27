import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { homeClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAGES = [
  {
    stage: 'The beginning',
    age: '0–2 years',
    desc: 'Sensory exploration, recognition, and the first forms of learning.',
    image: '/brains/01.jpg',
  },
  {
    stage: 'The discovery',
    age: '3–12 years',
    desc: 'Curiosity drives language, memory, imagination, and problem-solving.',
    image: '/brains/02.jpg',
  },
  {
    stage: 'The transformation',
    age: '13–19 years',
    desc: 'Cognitive and emotional growth shape identity and decisions.',
    image: '/brains/03.jpg',
  },
  {
    stage: 'The exploration',
    age: '20–35 years',
    desc: 'Experience strengthens reasoning, adaptability, and learning.',
    image: '/brains/04.jpg',
  },
  {
    stage: 'The experience',
    age: '36–59 years',
    desc: 'Knowledge becomes expertise, reflection, and complex thought.',
    image: '/brains/05.jpg',
  },
  {
    stage: 'The wisdom',
    age: '60+ years',
    desc: 'Perspective and lifelong learning continue to matter.',
    image: '/brains/06.jpg',
  },
];

export const Section05Journey: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduce: '(prefers-reduced-motion: reduce)',
          motion: '(prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const rows = gsap.utils.toArray<HTMLElement>('[data-stage]', sectionRef.current);
          if (context.conditions?.reduce) {
            gsap.set(rows, { '--rp': 1 });
            return;
          }
          rows.forEach((row) => {
            gsap.fromTo(
              row,
              { '--rp': 0 },
              {
                '--rp': 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: row,
                  start: 'top 82%',
                  end: 'top 48%',
                  scrub: 0.6,
                },
              }
            );
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      className={homeClasses.section5}
      style={{ color: '#000000' }}
    >
      <ChapterPill label="A lifetime of evolution" chapter="03" tone="light" />

      <div className={homeClasses.s5inner} style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2
          className={`${homeClasses.s5head} ${homeClasses.s5in}`}
          style={{
            color: '#000',
            fontFamily: 'PP Pangaia, Georgia, serif',
            fontSize: 'clamp(36px, 5.5vw, 76px)',
            fontWeight: 300,
            lineHeight: 1.05,
            textTransform: 'uppercase',
          }}
        >
          <span className={homeClasses.s5headLine} style={{ display: 'block' }}>
            Intelligence is a{' '}
            <span
              className={homeClasses.s5questWrap}
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              <span
                className={homeClasses.s5crest}
                aria-hidden="true"
                style={{
                  display: 'inline-block',
                  width: '0.88em',
                  height: '0.88em',
                  verticalAlign: 'middle',
                  position: 'relative',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}
              >
                <img
                  src="/brains/04.jpg"
                  alt=""
                  width={160}
                  height={120}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </span>
            </span>
          </span>
          <span className={homeClasses.s5headLine} style={{ display: 'block' }}>
            lifelong journey.
          </span>
        </h2>

        <p
          className={homeClasses.s5sub}
          style={{
            color: '#666',
            fontFamily: 'Switzer, sans-serif',
            fontSize: '16px',
            marginTop: '16px',
            marginBottom: '48px',
          }}
        >
          From the earliest sensations to late-life wisdom, the mind keeps learning, adapting, and evolving.
        </p>

        <div className={homeClasses.s5list}>
          {STAGES.map((story, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div
                className={homeClasses.s5row}
                data-stage=""
                key={story.stage}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.2fr) minmax(180px, auto) minmax(0, 1.8fr)',
                  alignItems: 'center',
                  gap: '32px',
                  padding: '28px 0',
                  borderTop: '1px solid rgba(0, 0, 0, 0.1)',
                }}
              >
                <div className={homeClasses.s5left}>
                  <div>
                    <p
                      className={homeClasses.s5chanceLabel}
                      style={{
                        fontSize: '12px',
                        color: '#999',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        margin: 0,
                      }}
                    >
                      {story.stage}
                    </p>
                    <p
                      className={homeClasses.s5chance}
                      style={{
                        fontFamily: 'PP Pangaia, Georgia, serif',
                        fontSize: '20px',
                        fontWeight: 400,
                        color: '#111',
                        margin: '4px 0 0',
                      }}
                    >
                      {story.age}
                    </p>
                  </div>
                  <p
                    className={homeClasses.s5num}
                    style={{
                      fontFamily: 'Switzer, sans-serif',
                      fontSize: '13px',
                      color: '#bbb',
                      marginTop: '12px',
                    }}
                  >
                    {num}
                  </p>
                </div>

                <img
                  className={homeClasses.s5photo}
                  src={story.image}
                  alt={`Anatomical brain, ${story.stage}, ${story.age}`}
                  width={640}
                  height={480}
                  loading="lazy"
                  style={{
                    clipPath: 'none',
                    width: 'clamp(170px, 14vw, 201px)',
                    height: 'clamp(112px, 9.2vw, 133px)',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    display: 'block',
                    background: '#1a1a1a',
                  }}
                />

                <p
                  className={homeClasses.s5desc}
                  style={{
                    fontFamily: 'Switzer, sans-serif',
                    fontSize: '15px',
                    lineHeight: 1.55,
                    color: '#444',
                    margin: 0,
                  }}
                >
                  {story.desc}
                </p>
              </div>
            );
          })}
        </div>

        <p
          style={{
            fontFamily: 'PP Pangaia, Georgia, serif',
            fontWeight: 300,
            fontSize: 'clamp(22px, 2.4vw, 32px)',
            lineHeight: 1.25,
            color: '#111',
            maxWidth: '18em',
            margin: '48px 0 0',
          }}
        >
          Your intelligence is not defined by where you begin. It is shaped by how you learn, adapt, and grow.
        </p>
      </div>
    </section>
  );
};
