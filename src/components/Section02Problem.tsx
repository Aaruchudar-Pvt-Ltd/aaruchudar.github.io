import React, { useEffect, useRef, useState } from 'react';
import { homeClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

const PROBLEM_LINES = [
  { t: "Everyone's out", ml: '42.4vw' },
  { t: "living. You're", ml: '25.1vw' },
  { t: 'watching them do it', ml: '17vw' },
  { t: 'on a screen.', ml: '42.4vw' },
];

const PROBLEM_BODY =
  "Same week, over and over, until you can't tell them apart. You keep meaning to do the thing, go to the place, become the person, and somehow it’s always next week. The loop is comfortable, which is the problem, because comfortable is how a whole year slips by with nothing in it worth remembering.";

export const Section02Problem: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`${homeClasses.section2} ${isInView ? homeClasses.in : ''}`}
      style={{ overflow: 'hidden', paddingRight: '24px', boxSizing: 'border-box' }}
    >
      <ChapterPill label="About Problem" chapter="Chapter 01" tone="dark" />

      <h2 className="sr-only">
        {PROBLEM_LINES.map((l) => l.t).join(' ')}
      </h2>

      <div className={homeClasses.s2inner} style={{ maxWidth: '100%', overflow: 'hidden' }}>
        <div className={homeClasses.s2head} aria-hidden="true">
          {PROBLEM_LINES.map((line, idx) => (
            <div
              key={idx}
              className={homeClasses.s2line}
              style={{
                marginLeft: line.ml,
                whiteSpace: 'nowrap',
                maxWidth: 'calc(100vw - 48px)',
              }}
            >
              {line.t}
            </div>
          ))}
        </div>

        <p className={homeClasses.s2body}>{PROBLEM_BODY}</p>
      </div>
    </section>
  );
};
