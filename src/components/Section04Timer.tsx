import React, { useEffect, useState } from 'react';
import { homeClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

const TIMER_HEAD_LINES = [
  ['Quest', 'accepted.'],
  ['Clock’s', 'running.'],
];

const LEAD_COPY =
  "Now there’s a clock on it. Forty-eight hours to go do the thing, because “later” is how every one of these dies.";

const PARA_COPY =
  "Not 24, since a day is too easy to lose to work or weather or a bad mood. Two days gives you room to fit it into a real life, and keeps it tight enough that you can’t quietly let it slide. The clock is there to turn someday into this week.";

export const Section04Timer: React.FC = () => {
  // Live ticking countdown timer: starts at 47 hours, 59 mins, 33 secs
  const [secondsLeft, setSecondsLeft] = useState(47 * 3600 + 59 * 60 + 33);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 48 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');
  const timeGroups = [hours, minutes, seconds];

  return (
    <section
      className={homeClasses.section4}
      style={{
        background: '#f0c4ff',
        color: '#2a112d',
        padding: '96px 24px',
        position: 'relative',
        zIndex: 4,
        overflow: 'hidden',
        textAlign: 'center',
      }}
    >
      <ChapterPill
        label="About Timer"
        chapter="Chapter 02"
        tone="light"
        className={homeClasses.s4colontitle}
      />

      {/* Large Countdown Clock Display */}
      <div
        className={homeClasses.clock}
        aria-label={`Time remaining: ${hours}:${minutes}:${seconds}`}
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px',
          fontFamily: '"PP Pangaia", Georgia, serif',
          fontSize: 'clamp(48px, 9vw, 104px)',
          fontWeight: 300,
          color: '#2a112d',
          margin: '36px 0 28px',
          letterSpacing: '-0.02em',
        }}
      >
        {timeGroups.map((group, groupIdx) => (
          <React.Fragment key={groupIdx}>
            {groupIdx > 0 && <span style={{ opacity: 0.5, margin: '0 4px' }}>:</span>}
            <span style={{ display: 'inline-flex', letterSpacing: '-0.03em' }}>
              <span>{group[0]}</span>
              <span>{group[1]}</span>
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Headline */}
      <h2
        style={{
          fontFamily: '"PP Pangaia", Georgia, serif',
          fontSize: 'clamp(36px, 5.5vw, 72px)',
          fontWeight: 300,
          lineHeight: 1.05,
          textTransform: 'uppercase',
          color: '#2a112d',
          marginBottom: '48px',
        }}
      >
        Quest accepted.
        <br />
        Clock’s running.
      </h2>

      {/* Centered Phone Mockup with Quest Card */}
      <div
        style={{
          width: '100%',
          maxWidth: '320px',
          margin: '0 auto 56px',
          position: 'relative',
        }}
      >
        <img
          src="/accept-phone.webp"
          alt="Quest accepted phone mockup"
          width={643}
          height={1306}
          loading="lazy"
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />

        <div
          style={{
            position: 'absolute',
            top: '16%',
            left: '9%',
            right: '9%',
            background: '#ffffff',
            borderRadius: '16px',
            padding: '20px 16px',
            textAlign: 'left',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.12)',
            color: '#1a1018',
          }}
        >
          <span
            style={{
              display: 'block',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              overflow: 'hidden',
              marginBottom: '12px',
            }}
          >
            <img
              src="/patterns/seeker-of-forsaken-160.webp"
              alt=""
              width={160}
              height={158}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </span>
          <p
            style={{
              fontSize: '11px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#8a4b94',
              marginBottom: '6px',
            }}
          >
            The Seekers of Forsaken
          </p>
          <h3
            style={{
              fontFamily: '"PP Pangaia", Georgia, serif',
              fontSize: '17px',
              fontWeight: 400,
              lineHeight: 1.25,
              color: '#1a1018',
              marginBottom: '8px',
            }}
          >
            Ask a stranger for a recommendation today. A place, a book, anything.
          </h3>
          <p
            style={{
              fontSize: '12px',
              color: '#666',
              lineHeight: 1.35,
              margin: 0,
            }}
          >
            People like being asked. Open your mouth to the barista, the neighbor, the person in line.
          </p>
        </div>
      </div>

      {/* Two-Column Narrative Copy */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px',
          maxWidth: '860px',
          margin: '0 auto',
          textAlign: 'left',
          fontFamily: 'Switzer, sans-serif',
          fontSize: '16px',
          lineHeight: 1.6,
          color: '#3d1c42',
        }}
      >
        <p style={{ fontWeight: 500, fontSize: '18px', margin: 0 }}>{LEAD_COPY}</p>
        <p style={{ margin: 0, opacity: 0.9 }}>{PARA_COPY}</p>
      </div>
    </section>
  );
};
