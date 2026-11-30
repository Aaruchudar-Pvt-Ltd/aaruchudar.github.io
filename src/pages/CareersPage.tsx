import React, { useEffect, useMemo, useState } from 'react';
import '../styles/careers.css';

const INTERESTS = [
  'Human intelligence',
  'Neuroscience',
  'Cognitive development',
  'Research',
  'Technology',
  'Education',
] as const;

const OPPORTUNITIES = [
  { id: 'research', title: 'Research' },
  { id: 'psychology', title: 'Psychology' },
  { id: 'neuroscience', title: 'Neuroscience' },
  { id: 'data', title: 'Data science' },
  { id: 'engineering', title: 'Engineering' },
  { id: 'product', title: 'Product development' },
  { id: 'education', title: 'Education' },
  { id: 'design', title: 'Design' },
  { id: 'communication', title: 'Communication' },
  { id: 'organisation', title: 'Organisational development' },
] as const;

const VALUES = [
  { id: 'curiosity', title: 'Scientific curiosity' },
  { id: 'honesty', title: 'Intellectual honesty' },
  { id: 'empathy', title: 'Empathy' },
  { id: 'collaboration', title: 'Collaboration' },
  { id: 'questions', title: 'Willingness to explore questions' },
] as const;

type MarkId = (typeof OPPORTUNITIES)[number]['id'] | (typeof VALUES)[number]['id'];

function Mark({ id }: { id: MarkId }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className="careers-icon" viewBox="0 0 32 32" aria-hidden="true">
      {id === 'research' && (
        <>
          <circle {...common} cx="14" cy="14" r="6.5" />
          <path {...common} d="M19 19.2 25 25" />
        </>
      )}
      {id === 'psychology' && (
        <>
          <circle {...common} cx="16" cy="12" r="4.2" />
          <path {...common} d="M8 25c1-4.2 3.6-6.4 8-6.4s7 2.2 8 6.4" />
        </>
      )}
      {id === 'neuroscience' && (
        <>
          <circle {...common} cx="16" cy="16" r="3" />
          <path {...common} d="M16 6v7M16 19v7M7 12l6 3M19 17l6 3M7 20l6-3M19 15l6-3" />
        </>
      )}
      {id === 'data' && (
        <>
          <path {...common} d="M8 24V16M16 24V10M24 24V14" />
          <path {...common} d="M6 24h20" />
        </>
      )}
      {id === 'engineering' && (
        <>
          <circle {...common} cx="16" cy="16" r="3.2" />
          <path {...common} d="M16 6v3.2M16 22.8V26M6 16h3.2M22.8 16H26M8.8 8.8l2.2 2.2M21 21l2.2 2.2M23.2 8.8 21 11M11 21l-2.2 2.2" />
        </>
      )}
      {id === 'product' && (
        <>
          <rect {...common} x="7" y="8" width="18" height="16" rx="2.5" />
          <path {...common} d="M12 16h8" />
        </>
      )}
      {id === 'education' && (
        <>
          <path {...common} d="M6 13 16 8l10 5-10 5z" />
          <path {...common} d="M10 15.2V21c2 2 10 2 12 0v-5.8" />
        </>
      )}
      {id === 'design' && (
        <>
          <path {...common} d="M8 24 20.5 8.8a2.2 2.2 0 0 1 3.2 3L11.2 27H8z" />
          <path {...common} d="M18.2 11.2 22 15" />
        </>
      )}
      {id === 'communication' && (
        <path {...common} d="M7 8h14v9H12l-5 4V8z" />
      )}
      {id === 'organisation' && (
        <>
          <circle {...common} cx="8" cy="12" r="3" />
          <circle {...common} cx="24" cy="12" r="3" />
          <circle {...common} cx="16" cy="22" r="3" />
          <path {...common} d="M10.6 13.6 14 20M21.4 13.6 18 20" />
        </>
      )}
      {id === 'curiosity' && (
        <>
          <circle {...common} cx="16" cy="16" r="8" />
          <path {...common} d="M13 13.5a3 3 0 1 1 3.2 4.2c-.8.4-1.2 1-1.2 1.8" />
          <circle cx="15" cy="22.2" r="0.9" fill="currentColor" />
        </>
      )}
      {id === 'honesty' && (
        <>
          <path {...common} d="M16 6v20" />
          <path {...common} d="M8 12h16" />
          <path {...common} d="M10 12 7 20h6zM22 12l-3 8h6z" />
        </>
      )}
      {id === 'empathy' && (
        <>
          <circle {...common} cx="11" cy="13" r="3.2" />
          <circle {...common} cx="21" cy="13" r="3.2" />
          <path {...common} d="M6.5 24c.6-3 2.6-4.6 4.5-4.6S15 21 16 23c1-2 2.6-3.6 4.5-3.6s3.9 1.6 4.5 4.6" />
        </>
      )}
      {id === 'collaboration' && (
        <>
          <circle {...common} cx="12" cy="16" r="6" />
          <circle {...common} cx="20" cy="16" r="6" />
        </>
      )}
      {id === 'questions' && (
        <>
          <path {...common} d="M6 22c4-8 6-8 10-8s6 0 10 8" />
          <circle cx="16" cy="10" r="1.5" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export const CareersPage: React.FC = () => {
  const [name, setName] = useState('');
  const [background, setBackground] = useState('');
  const [areas, setAreas] = useState<string[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = 'Careers — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  const mailto = useMemo(() => {
    const lines = [
      `Name: ${name.trim()}`,
      `Background: ${background.trim()}`,
      areas.length ? `Areas of interest: ${areas.join(', ')}` : '',
    ].filter(Boolean);
    return `mailto:hi@aaruchudar.com?subject=${encodeURIComponent('Share your profile')}&body=${encodeURIComponent(lines.join('\n\n'))}`;
  }, [name, background, areas]);

  const ready = name.trim().length > 0 && background.trim().length > 0;

  const toggleArea = (title: string) => {
    setAreas((current) =>
      current.includes(title) ? current.filter((item) => item !== title) : [...current, title],
    );
  };

  return (
    <main className="careers-root">
      <header className="careers-hero">
        <p className="careers-kicker">Careers</p>
        <h1>Work with us. Build with purpose.</h1>
        <p className="careers-lede">
          Aaruchudar is building an interdisciplinary ecosystem, and we value people who are
          curious, thoughtful and interested in contributing to meaningful work.
        </p>
        <div className="careers-actions">
          <a className="careers-cta" href="#careers-opportunities">
            Explore Opportunities
          </a>
          <a className="careers-cta careers-cta-quiet" href="#careers-profile">
            Share Your Profile
          </a>
        </div>
      </header>

      <section className="careers-band careers-band-light" aria-labelledby="careers-people">
        <div className="careers-split">
          <h2 id="careers-people">A shared interest</h2>
          <div className="careers-copy">
            <p>
              We welcome individuals from different professional backgrounds who share an interest
              in human intelligence, neuroscience, cognitive development, research, technology and
              education.
            </p>
            <ul>
              {INTERESTS.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="careers-band" id="careers-opportunities" aria-labelledby="careers-work">
        <div className="careers-split">
          <h2 id="careers-work">Explore opportunities</h2>
          <p className="careers-copy">
            Our wider work creates opportunities for people in research, psychology, neuroscience,
            data science, engineering, product development, education, design, communication and
            organisational development.
          </p>
        </div>
        <ul className="careers-grid">
          {OPPORTUNITIES.map((item) => (
            <li key={item.id}>
              <Mark id={item.id} />
              <h3>{item.title}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="careers-band careers-band-light" aria-labelledby="careers-values">
        <div className="careers-split">
          <h2 id="careers-values">What we value</h2>
          <p className="careers-copy">
            We value scientific curiosity, intellectual honesty, empathy, collaboration and the
            willingness to explore questions without assuming that all the answers are already
            known.
          </p>
        </div>
        <ul className="careers-grid careers-values">
          {VALUES.map((item) => (
            <li key={item.id}>
              <Mark id={item.id} />
              <h3>{item.title}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section className="careers-profile" id="careers-profile" aria-labelledby="careers-share">
        <div className="careers-split">
          <h2 id="careers-share">Share your profile</h2>
          <div className="careers-copy">
            <p>
              We encourage people interested in building with us to share their backgrounds and
              areas of interest.
            </p>
            <p>This opens an email to hi@aaruchudar.com.</p>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                if (!ready) {
                  setError(true);
                  return;
                }
                window.location.href = mailto;
              }}
            >
              <label htmlFor="careers-name">Name</label>
              <input
                id="careers-name"
                name="name"
                autoComplete="name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  if (error) setError(false);
                }}
                aria-invalid={error && !name.trim()}
              />
              <label htmlFor="careers-background">Background</label>
              <textarea
                id="careers-background"
                name="background"
                rows={4}
                value={background}
                onChange={(event) => {
                  setBackground(event.target.value);
                  if (error) setError(false);
                }}
                aria-invalid={error && !background.trim()}
              />
              <fieldset>
                <legend>Areas of interest</legend>
                <div className="careers-picks">
                  {OPPORTUNITIES.map((item) => {
                    const selected = areas.includes(item.title);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => toggleArea(item.title)}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              {error && (
                <p className="careers-error" role="alert">
                  Add your name and background so the note says who is writing.
                </p>
              )}
              <a
                className="careers-cta"
                href={ready ? mailto : '#careers-profile'}
                onClick={(event) => {
                  if (!ready) {
                    event.preventDefault();
                    setError(true);
                  }
                }}
              >
                Share Your Profile
              </a>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};
