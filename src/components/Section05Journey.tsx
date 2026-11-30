import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { homeClasses } from '../styles/classNames';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CREST_FRAMES = [
  '/journey/iq-brain.webp',
  '/journey/eq-heart.webp',
  '/journey/iq-logic.webp',
  '/journey/eq-empathy.webp',
  '/journey/iq-insight.webp',
];

function LifetimeCrest({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  const preloadedRef = useRef(false);

  useEffect(() => {
    if (!active) return;
    if (!preloadedRef.current) {
      preloadedRef.current = true;
      CREST_FRAMES.forEach((src) => {
        const preload = new Image();
        preload.src = src;
      });
    }
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % CREST_FRAMES.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [active]);

  return (
    <img
      className="s5-crest-frame"
      src={CREST_FRAMES[index]}
      alt=""
      width={768}
      height={768}
      style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
    />
  );
}

const STAGES = [
  {
    stage: 'The beginning',
    age: '0–2 years',
    desc: 'Early development: sensation, recognition, and the first learning.',
    image: '/brains/stage-01.webp?v=2',
  },
  {
    stage: 'The discovery',
    age: '3–12 years',
    desc: 'Childhood: language, memory, imagination, and problem-solving.',
    image: '/brains/stage-02.webp?v=3',
  },
  {
    stage: 'The transformation',
    age: '13–19 years',
    desc: 'Adolescence: cognition and emotion shape identity and decisions.',
    image: '/brains/stage-03.webp?v=3',
  },
  {
    stage: 'The exploration',
    age: '20–35 years',
    desc: 'Adulthood: experience strengthens reasoning and adaptability.',
    image: '/brains/stage-04.webp?v=2',
  },
  {
    stage: 'The experience',
    age: '36–59 years',
    desc: 'Later work and life turn knowledge into judgement.',
    image: '/brains/stage-05.webp?v=2',
  },
  {
    stage: 'The wisdom',
    age: '60+ years',
    desc: 'Ageing: learning, health, and connection still shape the mind.',
    image: '/brains/stage-06.webp?v=2',
  },
];

export const Section05Journey: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [crestActive, setCrestActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setCrestActive(entry.isIntersecting),
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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
      <div className={homeClasses.s5inner} style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2
          className={`${homeClasses.s5head} ${homeClasses.s5in}`}
          style={{
            color: '#000',
            fontFamily: 'PP Pangaia, Georgia, serif',
            fontSize: 'clamp(24px, 6.2vw, 76px)',
            fontWeight: 300,
            lineHeight: 1.05,
            textTransform: 'uppercase',
          }}
        >
          <span className={homeClasses.s5headLine} style={{ display: 'block' }}>
            The mind across a{' '}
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
                <LifetimeCrest active={crestActive} />
              </span>
            </span>
          </span>
          <span className={homeClasses.s5headLine} style={{ display: 'block' }}>
            lifetime.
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
          Development does not end with school. Biology, experience, and environment keep shaping cognition from early life through ageing.
        </p>

        <div className={homeClasses.s5list}>
          {STAGES.map((story, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div className={homeClasses.s5row} data-stage="" key={story.stage}>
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
                    objectFit: 'contain',
                    display: 'block',
                    background: 'transparent',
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
          The mind keeps adapting through biology, experience, learning, and the life around it.
        </p>
      </div>
    </section>
  );
};
