import React, { useEffect, useRef, useState } from 'react';
import { colontitleClasses, statsClasses as s } from '../styles/classNames';

const STATS = [
  { label: 'Understand', value: 28 },
  { label: 'Assess', value: 44 },
  { label: 'Develop', value: 88 },
  { label: 'Evolve', value: 28 },
];

const BODY =
  'Understand, assess, develop, evolve. Each practice belongs to one of those four, and together they add up into someone you were not last month.';

export const StatsSimulation: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="principles"
      ref={sectionRef}
      className={`${s.stats} ${visible ? s.in : ''}`}
      aria-label="Four principles"
    >
      <div className={s.backdrop} />

      <div className={`${colontitleClasses.colontitle} ${colontitleClasses.dark}`}>
        <span>Four principles</span>
        <span>Chapter 06</span>
      </div>

      <h2 className={s.head}>
        <span className={s.headMask}>
          <span className={s.headLine}>Every practice lands</span>
        </span>
        <span className={s.headMask}>
          <span className={s.headLine}>somewhere.</span>
        </span>
      </h2>
      <p className={s.body}>{BODY}</p>

      <div className={s.labels}>
        {STATS.map((stat, index) => (
          <div key={stat.label} className={s.label} style={{ left: `${4 + index * 24}%` }}>
            <span className={s.labelName}>{stat.label}</span>
            <span className={s.labelCount}>{stat.value}</span>
          </div>
        ))}
      </div>

      <div className={s.grid}>
        {STATS.map((stat) => (
          <div key={stat.label} className={s.tile}>
            <div className={s.tileLabel}>
              <span className={s.tileName}>{stat.label}</span>
              <span className={s.tileCount}>{stat.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
