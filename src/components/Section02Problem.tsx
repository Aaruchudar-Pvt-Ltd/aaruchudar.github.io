import React, { useEffect, useRef, useState } from 'react';
import { homeClasses } from '../styles/classNames';

const PROBLEM_LINES = ['Why the mind', 'deserves', 'attention', 'now.'];

const PROBLEM_BODY =
  'As tools advance, people still have to think, judge, and keep learning. Seven in ten employers call analytical thinking essential, and they expect 39% of core skills to change by 2030.';

export const Section02Problem: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.matchMedia('(max-width: 768px)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why"
      className={`${homeClasses.section2} ${isInView ? homeClasses.in : ''}`}
    >
      <h2 className={homeClasses.s2head}>
        {PROBLEM_LINES.map((line) => (
          <span className={homeClasses.s2line} key={line}>
            {line}
          </span>
        ))}
      </h2>

      <p className={homeClasses.s2body}>{PROBLEM_BODY}</p>
    </section>
  );
};
