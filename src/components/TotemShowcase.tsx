import React, { useState } from 'react';
import { totemClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

interface ProductView {
  slug: string;
  name: string;
  epithet: string;
  description: string;
  image: string;
}

const VIEWS: ProductView[] = [
  {
    slug: 'assess',
    name: 'Assess',
    epithet: 'Ri-Aura',
    description: 'Cognitive assessments that reveal how you think, remember, and decide.',
    image: '/brains/04.jpg',
  },
  {
    slug: 'activities',
    name: 'Activities',
    epithet: 'Ri-Aura',
    description: 'Interactive experiences that turn insight into practice.',
    image: '/brains/02.jpg',
  },
  {
    slug: 'insights',
    name: 'Insights',
    epithet: 'Ri-Aura',
    description: 'A clear view of performance, without reducing the mind to one score.',
    image: '/brains/05.jpg',
  },
  {
    slug: 'growth',
    name: 'Growth',
    epithet: 'Ri-Aura',
    description: 'Personal development that continues as life changes.',
    image: '/brains/06.jpg',
  },
];

export const TotemShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = VIEWS[activeIdx];

  return (
    <section id="products" className={totemClasses.totem} style={{ position: 'relative', overflow: 'hidden' }}>
      <ChapterPill label="Ri-Aura" chapter="05" tone="dark" />

      <div className={totemClasses.stage} style={{ pointerEvents: 'none' }}>
        <img
          key={active.slug}
          className={totemClasses.stageImg}
          src={active.image}
          alt=""
          width={1152}
          height={864}
        />
      </div>

      <div className={totemClasses.topbar}>
        <h2 className={totemClasses.title}>UNDERSTAND YOUR MIND.</h2>
        <p className={totemClasses.oneLiner}>
          Ri-Aura explores cognitive potential through assessment, activity, and insight.
        </p>
      </div>

      <div className={totemClasses.bottom} style={{ position: 'relative', zIndex: 30, pointerEvents: 'auto' }}>
        <div className={totemClasses.selector}>
          <div className={totemClasses.number}>
            <span className={totemClasses.paren}>(</span>
            <span className={totemClasses.digit}>{activeIdx + 1}</span>
            <span className={totemClasses.paren}>)</span>
          </div>

          <h3 className={totemClasses.titleLine}>
            {active.name.toUpperCase()} · {active.epithet.toUpperCase()}
          </h3>

          <p className={totemClasses.pitch}>{active.description}</p>
        </div>

        <div
          className={totemClasses.pills}
          role="tablist"
          aria-label="Ri-Aura features"
          style={{ position: 'relative', zIndex: 40, pointerEvents: 'auto' }}
        >
          {VIEWS.map((view, idx) => (
            <button
              key={view.slug}
              role="tab"
              aria-selected={idx === activeIdx}
              className={`${totemClasses.pill} ${idx === activeIdx ? totemClasses.pillOn : ''}`}
              onClick={() => setActiveIdx(idx)}
              style={{ cursor: 'pointer', pointerEvents: 'auto' }}
            >
              {view.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
