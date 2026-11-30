import React, { useEffect, useState } from 'react';
import '../styles/perspectives.css';

const THEMES = [
  {
    id: 'mind-ai',
    title: 'The Human Mind in the Age of AI',
    body: 'How artificial intelligence is changing the relationship between knowledge, learning, reasoning, creativity and human judgement.',
  },
  {
    id: 'flynn',
    title: 'The Flynn Effect and Reverse Flynn Effect',
    body: 'What changing intelligence-test scores across generations tell us, what they do not tell us and why measurement matters.',
  },
  {
    id: 'plasticity',
    title: 'Neuroplasticity Across Life',
    body: 'How the nervous system adapts through development, learning and experience.',
  },
  {
    id: 'attention',
    title: 'The Science of Attention and Memory',
    body: 'What research tells us about attention, working memory, information processing and learning.',
  },
  {
    id: 'generations',
    title: 'Human Development Across Generations',
    body: 'Understanding differences in development and cognitive experiences across different stages of life.',
  },
  {
    id: 'future',
    title: 'The Future of Human Intelligence Research',
    body: 'Emerging research questions, assessment approaches, scientific technologies and interdisciplinary collaborations.',
  },
] as const;

type ThemeId = (typeof THEMES)[number]['id'];

function ThemeIcon({ id }: { id: ThemeId }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className="pers-icon" viewBox="0 0 32 32" aria-hidden="true">
      {id === 'mind-ai' && (
        <>
          <circle {...common} cx="11" cy="16" r="6.5" />
          <path {...common} d="M17.5 16H21" />
          <rect {...common} x="21" y="12" width="7" height="8" rx="1.6" />
        </>
      )}
      {id === 'flynn' && (
        <>
          <path {...common} d="M4 22c4 0 5.5-10 9-10s5 12 9 12 5-8 6-8" />
          <circle cx="4" cy="22" r="1.5" fill="currentColor" />
          <circle cx="13" cy="12" r="1.5" fill="currentColor" />
          <circle cx="28" cy="16" r="1.5" fill="currentColor" />
        </>
      )}
      {id === 'plasticity' && (
        <>
          <path {...common} d="M5 24c4 0 6-6 11-8s7-8 11-10" />
          <path {...common} d="M16 16c2.2 3.2 6 3.4 8.5 1.2" />
          <circle cx="5" cy="24" r="1.6" fill="currentColor" />
          <circle cx="27" cy="6" r="1.6" fill="currentColor" />
        </>
      )}
      {id === 'attention' && (
        <>
          <path {...common} d="M4 15s4.5-6 12-6 12 6 12 6-4.5 6-12 6-12-6-12-6z" />
          <circle {...common} cx="16" cy="15" r="2.6" />
          <path {...common} d="M9 25h14M11 28h10" />
        </>
      )}
      {id === 'generations' && (
        <>
          <path {...common} d="M5 26h22" />
          <circle {...common} cx="9" cy="20" r="2.2" />
          <circle {...common} cx="16" cy="16" r="3.2" />
          <circle {...common} cx="24" cy="11" r="4.2" />
        </>
      )}
      {id === 'future' && (
        <>
          <path {...common} d="M5 21h22" />
          <path {...common} d="M8 21c1.6-6 4.4-9 8-9s6.4 3 8 9" />
          <circle cx="16" cy="12" r="1.5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export const PerspectivesPage: React.FC = () => {
  const [activeId, setActiveId] = useState<ThemeId>(THEMES[0].id);
  const active = THEMES.find((theme) => theme.id === activeId) ?? THEMES[0];

  useEffect(() => {
    document.title = 'Perspectives & Insights — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pers-root">
      <header className="pers-hero">
        <p className="pers-kicker">Perspectives & Insights</p>
        <h1>Exploring the questions that shape human intelligence.</h1>
        <p className="pers-lede">
          Aaruchudar’s interests extend across neuroscience, education, technology, cognitive
          development, human behaviour and the future of intelligence.
        </p>
      </header>

      <section className="pers-band pers-band-light" aria-labelledby="pers-purpose">
        <div className="pers-split">
          <h2 id="pers-purpose">Questions that deserve wider discussion</h2>
          <div className="pers-copy">
            <p>
              This is where selected research perspectives, important scientific developments and
              open questions sit together.
            </p>
            <p>
              The purpose is to show Aaruchudar engaging with the subject of human intelligence,
              rather than only describing its initiatives.
            </p>
          </div>
        </div>
      </section>

      <section className="pers-band" aria-labelledby="pers-themes">
        <div className="pers-split">
          <h2 id="pers-themes">Editorial themes</h2>
          <p className="pers-copy">Select a theme to read the question it opens.</p>
        </div>

        <div className="pers-explorer">
          <div className="pers-list" role="tablist" aria-label="Editorial themes">
            {THEMES.map((theme) => {
              const selected = theme.id === active.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="tab"
                  id={`pers-tab-${theme.id}`}
                  aria-selected={selected}
                  aria-controls="pers-theme"
                  className={selected ? 'is-selected' : undefined}
                  onClick={() => setActiveId(theme.id)}
                >
                  <ThemeIcon id={theme.id} />
                  <span>{theme.title}</span>
                </button>
              );
            })}
          </div>

          <article
            className="pers-theme"
            id="pers-theme"
            role="tabpanel"
            aria-labelledby={`pers-tab-${active.id}`}
          >
            <ThemeIcon id={active.id} />
            <h3>{active.title}</h3>
            <p>{active.body}</p>
          </article>
        </div>
      </section>
    </main>
  );
};
