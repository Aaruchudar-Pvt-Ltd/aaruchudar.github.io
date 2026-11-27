import React, { useEffect, useRef, useState } from 'react';
import { statsClasses as s } from '../styles/classNames';

const STATS = [
  { label: 'Analytical thinking', value: '7 in 10' },
  { label: 'Skills changing', value: '39%' },
  { label: 'Class distraction', value: '28%' },
  { label: 'Score gap', value: '15 pts' },
];

const BODY =
  'Signals, not a verdict. WEF employers name analytical thinking as essential and expect 39% of core skills to shift by 2030. OECD PISA links classroom device distraction with a 15-point maths association — a link, not a cause.';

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
      aria-label="A few signals worth examining"
    >
      <div className={s.backdrop} />

      <h2 className={s.head}>
        <span className={s.headMask}>
          <span className={s.headLine}>A few signals</span>
        </span>
        <span className={s.headMask}>
          <span className={s.headLine}>worth a look.</span>
        </span>
      </h2>
      <p className={s.body}>{BODY}</p>

      <div className={s.labels}>
        {STATS.map((stat, index) => (
          <React.Fragment key={stat.label}>
            {index > 0 && (
              <span
                className="signal-rule"
                style={{ left: `calc(${16 + (index - 1) * 24}% + 70px)` }}
                aria-hidden="true"
              />
            )}
            <div className={s.label} style={{ left: `${4 + index * 24}%` }}>
              <span className={s.labelName}>{stat.label}</span>
              <span className={s.labelCount}>{stat.value}</span>
            </div>
          </React.Fragment>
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
