import React, { useEffect, useState } from 'react';
import { homeClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

const STORIES = [
  {
    chance: 'To end up at someone’s table.',
    desc: 'You went out to do one small thing. Six hours later you’re somewhere you didn’t plan, with people you didn’t know this morning.',
  },
  {
    chance: 'To be the only one out there.',
    desc: 'No one watching, no one to tell. Just you, somewhere you’d normally never be at this hour.',
  },
  {
    chance: 'To find the place you’d have walked past.',
    desc: 'A street you never turn down. A door you never tried. It was there the whole time.',
  },
  {
    chance: 'To find the scary thing was nothing.',
    desc: 'The thing you’d been putting off for weeks took four minutes. Then it was just done.',
  },
  {
    chance: 'To come home with something to tell.',
    desc: 'Not a screenshot. An actual thing that happened, that you were in the middle of.',
  },
];

const CRESTS = [
  '/patterns/tempers-160.webp',
  '/patterns/brotherhood-of-tale-160.webp',
  '/patterns/keepers-of-time-160.webp',
  '/patterns/seeker-of-forsaken-160.webp',
  '/patterns/wind-shifters-160.webp',
];

export const Section05Journey: React.FC = () => {
  const [activeCrest, setActiveCrest] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCrest((prev) => (prev + 1) % CRESTS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className={homeClasses.section5} style={{ background: '#ffffff', color: '#000000', borderRadius: '32px', margin: '40px 16px', padding: '64px 32px' }}>
      <ChapterPill label="About Journey" chapter="Chapter 03" tone="light" />

      <div className={homeClasses.s5inner} style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <h2 className={`${homeClasses.s5head} ${homeClasses.s5in}`} style={{ color: '#000', fontFamily: 'PP Pangaia, Georgia, serif', fontSize: 'clamp(36px, 5.5vw, 76px)', fontWeight: 300, lineHeight: 1.05, textTransform: 'uppercase' }}>
          <span className={homeClasses.s5headLine} style={{ display: 'block' }}>
            It starts as one{' '}
            <span className={homeClasses.s5questWrap} style={{ display: 'inline-flex', alignItems: 'center' }}>
              <span className={homeClasses.s5crest} aria-hidden="true" style={{ display: 'inline-block', width: '32px', height: '32px', verticalAlign: 'middle', position: 'relative' }}>
                {CRESTS.map((crest, idx) => (
                  <img
                    key={idx}
                    src={crest}
                    alt=""
                    width={160}
                    height={158}
                    loading="lazy"
                    style={{
                      opacity: idx === activeCrest ? 1 : 0,
                      transform: idx === activeCrest ? 'translateY(0)' : 'translateY(45%)',
                      transition: 'opacity 0.5s ease, transform 0.5s ease',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                    }}
                  />
                ))}
              </span>
              &nbsp;quest.
            </span>
          </span>

          <span className={homeClasses.s5headLine} style={{ display: 'block' }}>It rarely stays that way.</span>
        </h2>

        <p className={homeClasses.s5sub} style={{ color: '#666', fontFamily: 'Switzer, sans-serif', fontSize: '16px', marginTop: '16px', marginBottom: '48px' }}>
          No promises. Just what tends to happen when you show up.
        </p>

        {/* 5 Vignette Rows */}
        <div className={homeClasses.s5list}>
          {STORIES.map((story, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return (
              <div
                className={homeClasses.s5row}
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1.2fr) minmax(180px, auto) minmax(0, 1.8fr)',
                  alignItems: 'center',
                  gap: '32px',
                  padding: '28px 0',
                  borderTop: '1px solid rgba(0, 0, 0, 0.1)',
                  '--rp': 1,
                } as React.CSSProperties}
              >
                <div className={homeClasses.s5left}>
                  <div>
                    <p className={homeClasses.s5chanceLabel} style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>
                      A chance
                    </p>
                    <p className={homeClasses.s5chance} style={{ fontFamily: 'PP Pangaia, Georgia, serif', fontSize: '20px', fontWeight: 400, color: '#111', margin: '4px 0 0' }}>
                      {story.chance}
                    </p>
                  </div>
                  <p className={homeClasses.s5num} style={{ fontFamily: 'Switzer, sans-serif', fontSize: '13px', color: '#bbb', marginTop: '12px' }}>
                    {num}
                  </p>
                </div>

                <img
                  className={homeClasses.s5photo}
                  src={`/story/${num}.jpg`}
                  srcSet={`/story/${num}-320.webp 320w, /story/${num}-640.webp 640w`}
                  sizes="(max-width: 768px) 42vw, 201px"
                  alt={`Vignette ${num}`}
                  width={600}
                  height={400}
                  loading="lazy"
                  style={{
                    clipPath: 'none',
                    width: 'clamp(170px, 14vw, 201px)',
                    height: 'clamp(112px, 9.2vw, 133px)',
                    objectFit: 'cover',
                    borderRadius: '8px',
                    display: 'block',
                  }}
                />

                <p className={homeClasses.s5desc} style={{ fontFamily: 'Switzer, sans-serif', fontSize: '15px', lineHeight: 1.55, color: '#444', margin: 0 }}>
                  {story.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
