import React, { useEffect, useRef, useState } from 'react';
import { colontitleClasses, homeClasses } from '../styles/classNames';

const PROBLEM_LINES = ['Technology is', 'evolving. What', 'about the human', 'mind?'];

const PROBLEM_BODY =
  'Access to information does not make us better thinkers. Focus, memory, reason, and decision-making deserve the same attention we give our tools.';

export const Section02Problem: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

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
      <div
        className={`${colontitleClasses.colontitle} ${colontitleClasses.dark}`}
        aria-hidden="true"
      >
        <span>Why it matters</span>
        <span className={colontitleClasses.right}>Chapter 01</span>
      </div>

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
