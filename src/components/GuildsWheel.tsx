import React, { useEffect, useRef, useState } from 'react';
import { guildsClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

const GUILDS_LIST = [
  { pattern: '/patterns/tempers.webp', name: 'The Temperers of Steel' },
  { pattern: '/patterns/brotherhood-of-tale.webp', name: 'The Brotherhood of Tale' },
  { pattern: '/patterns/keepers-of-time.webp', name: 'The Keepers of Time' },
  { pattern: '/patterns/seeker-of-forsaken.webp', name: 'The Seekers of Forsaken' },
  { pattern: '/patterns/wind-shifters.webp', name: 'The Wind Shifters' },
];

const SPOKES_COUNT = 10;
const KICKER = 'Join a guild. Or start one.';
const SUBHEAD = 'A guild is a corner of Grail built around one thing.';
const BODY_TEXT =
  "Getting strong. Getting out more. Slowing down. Making stuff. Join the ones that fit the life you want, and that's where your daily quests start coming from. Or make your own, for your city, your crew, whatever you're into, and pull others in. Nobody's ranked. You just get to see you're not the only one out here.";

export const GuildsWheel: React.FC = () => {
  const [rotation, setRotation] = useState(0);

  // Smooth rotation animation with mouse inertia
  useEffect(() => {
    let animId: number;
    let targetRot = 0;
    let currentRot = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      targetRot = x;
    };
    window.addEventListener('pointermove', handlePointerMove);

    const animate = () => {
      currentRot += (targetRot - currentRot) * 0.05;
      setRotation((prev) => (prev + 0.08 + currentRot * 0.02) % 360);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <section
      className={guildsClasses.guilds}
      style={{
        background: '#ffffff',
        color: '#000000',
        borderRadius: '32px',
        margin: '40px 16px',
        padding: '64px 32px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <ChapterPill label="About Guilds" chapter="Chapter 07" tone="light" />

      {/* Rotating Wheel of Heraldic Crests */}
      <div
        className={guildsClasses.wheel}
        style={{
          transform: `rotate(${rotation}deg)`,
          width: 'clamp(280px, 42vw, 560px)',
          height: 'clamp(280px, 42vw, 560px)',
          margin: '48px auto',
          position: 'relative',
        }}
        aria-hidden="true"
      >
        {Array.from({ length: SPOKES_COUNT }).map((_, idx) => {
          const guild = GUILDS_LIST[idx % GUILDS_LIST.length];
          const angle = (idx * 360) / SPOKES_COUNT + 15;
          return (
            <div
              key={idx}
              className={guildsClasses.spoke}
              style={{
                transform: `rotate(${angle}deg)`,
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: '1px',
                height: '50%',
                transformOrigin: 'top center',
              }}
            >
              <span
                className={guildsClasses.crest}
                style={{
                  position: 'absolute',
                  bottom: 0,
                  transform: 'translate(-50%, 50%)',
                  width: '64px',
                  height: '64px',
                  display: 'block',
                }}
              >
                <img
                  src={guild.pattern}
                  srcSet={`${guild.pattern.replace('.webp', '-160.webp')} 160w, ${guild.pattern} 845w`}
                  sizes="(max-width: 768px) 16vw, 12.15vw"
                  alt={guild.name}
                  width={845}
                  height={836}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </span>
            </div>
          );
        })}
      </div>

      <p
        style={{
          fontFamily: 'Switzer, sans-serif',
          fontSize: '13px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          color: '#8a4b94',
          marginBottom: '12px',
        }}
      >
        {KICKER}
      </p>

      {/* Head Wrap */}
      <div style={{ maxWidth: '800px', margin: '0 auto 28px' }}>
        <h2
          style={{
            fontFamily: '"PP Pangaia", Georgia, serif',
            fontSize: 'clamp(36px, 5.5vw, 68px)',
            fontWeight: 300,
            lineHeight: 1.05,
            textTransform: 'uppercase',
            color: '#111',
            margin: 0,
          }}
        >
          Pick your guilds. They define your quests
        </h2>
      </div>

      {/* Body Copy */}
      <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
        <p
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: '18px',
            fontWeight: 500,
            color: '#222',
            marginBottom: '16px',
            lineHeight: 1.45,
          }}
        >
          {SUBHEAD}
        </p>
        <p
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: '15px',
            lineHeight: 1.6,
            color: '#555',
            margin: 0,
          }}
        >
          {BODY_TEXT}
        </p>
      </div>
    </section>
  );
};
