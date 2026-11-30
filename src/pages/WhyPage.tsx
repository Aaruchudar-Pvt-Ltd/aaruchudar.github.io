import React, { useEffect, useState } from 'react';
import '../styles/why.css';

interface Study {
  id: string;
  year: string;
  title: string;
  summary: string;
  population: string;
  test: string;
  period: string;
  gain?: number;
  source?: { href: string; label: string };
}

const STUDIES: Study[] = [
  {
    id: 'flynn',
    year: '20th century',
    title: 'The Flynn Effect',
    summary:
      'During much of the twentieth century, average scores on certain intelligence tests increased across generations. This pattern became known as the Flynn Effect.',
    population: 'Generations compared in the studies of the period',
    test: 'Certain intelligence tests',
    period: 'Much of the twentieth century',
  },
  {
    id: 'meta-2014',
    year: '2014',
    title: 'Meta-analysis of score gains',
    summary:
      'A 2014 meta-analysis covering 285 studies and 14,031 participants estimated an average increase of 2.31 standard-score points per decade across the comparisons it examined.',
    population: '14,031 participants across 285 studies',
    test: 'The intelligence-test comparisons included in the meta-analysis',
    period: 'The comparisons examined in the 2014 meta-analysis',
    gain: 2.31,
    source: {
      href: 'https://pubmed.ncbi.nlm.nih.gov/24979188/',
      label: 'PubMed 24979188',
    },
  },
  {
    id: 'ravens',
    year: 'Later review',
    title: 'Raven’s Standard Progressive Matrices',
    summary:
      'A later meta-analysis of Raven’s Standard Progressive Matrices covered 1,038 samples and 299,155 participants across 72 years, estimating a gain of 2.2 points per decade on that test family.',
    population: '299,155 participants across 1,038 samples',
    test: 'Raven’s Standard Progressive Matrices',
    period: '72 years',
    gain: 2.2,
  },
  {
    id: 'norway-2018',
    year: '2018',
    title: 'The Reverse Flynn Effect',
    summary:
      'In some populations and periods, researchers have observed that intelligence-test score gains slowed, stopped or reversed. A 2018 Norwegian study found that environmental factors contributed to the rise and subsequent reversal observed across the Norwegian male cohorts studied.',
    population: 'Norwegian male cohorts studied',
    test: 'The intelligence measures used for those cohorts',
    period: 'The rise and subsequent reversal in the cohorts studied',
    source: {
      href: 'https://www.pnas.org/doi/10.1073/pnas.1718793115',
      label: 'PNAS 1718793115',
    },
  },
  {
    id: 'norway-2025',
    year: '2025',
    title: 'Re-examination of Norwegian conscript scores',
    summary:
      'A 2025 re-examination of Norwegian conscript scores highlighted challenges in comparing measurements consistently over time and cautioned against interpreting score changes as changes in underlying general intelligence.',
    population: 'Norwegian conscripts',
    test: 'Conscript scores',
    period: 'The span of scores re-examined in 2025',
  },
];

const GAIN_MAX = 2.31;

const INTERESTS = [
  {
    title: 'Cognitive abilities',
    body: 'Attention, memory, reasoning, learning, processing speed, problem-solving and executive functioning.',
    icon: 'cognition',
  },
  {
    title: 'Human development',
    body: 'Early development, childhood, adolescence, adult learning and cognitive ageing.',
    icon: 'development',
  },
  {
    title: 'Neuroplasticity',
    body: 'The brain’s capacity to change and adapt in response to experience and learning.',
    icon: 'plasticity',
  },
  {
    title: 'Human behaviour and experience',
    body: 'How individuals interact with their environments and respond to different situations.',
    icon: 'behaviour',
  },
  {
    title: 'Technology and human–AI interaction',
    body: 'How emerging technology can complement human thinking and learning, and where human judgement remains essential.',
    icon: 'technology',
  },
  {
    title: 'Research and assessment',
    body: 'How cognitive functioning can be explored through appropriate research methods, assessment approaches and longitudinal perspectives.',
    icon: 'research',
  },
] as const;

function InterestIcon({ name }: { name: (typeof INTERESTS)[number]['icon'] }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className="why-interest-icon" viewBox="0 0 32 32" aria-hidden="true">
      {name === 'cognition' && (
        <>
          <circle {...common} cx="16" cy="16" r="10" />
          <circle {...common} cx="16" cy="16" r="4.5" />
          <circle cx="16" cy="16" r="1.5" fill="currentColor" />
        </>
      )}
      {name === 'development' && (
        <>
          <path {...common} d="M5 24c4 0 6-5 11-8s7-8 11-10" />
          <circle cx="5" cy="24" r="1.7" fill="currentColor" />
          <circle cx="16" cy="16" r="1.7" fill="currentColor" />
          <circle cx="27" cy="6" r="1.7" fill="currentColor" />
        </>
      )}
      {name === 'plasticity' && (
        <>
          <circle {...common} cx="16" cy="16" r="3" />
          <path {...common} d="M16 5v8M16 19v8M5 16h8M19 16h8" />
          <path {...common} d="M8.5 8.5l5 5M18.5 18.5l5 5M23.5 8.5l-5 5M13.5 18.5l-5 5" />
        </>
      )}
      {name === 'behaviour' && (
        <>
          <circle {...common} cx="12" cy="11" r="3.2" />
          <path {...common} d="M6.5 23.5c.7-3.2 2.8-5 5.5-5s4.8 1.8 5.5 5" />
          <rect {...common} x="19" y="9" width="7.5" height="11" rx="1.6" />
        </>
      )}
      {name === 'technology' && (
        <>
          <circle {...common} cx="11" cy="16" r="5.5" />
          <path {...common} d="M16.5 16H23" />
          <circle cx="25" cy="16" r="2" fill="currentColor" />
        </>
      )}
      {name === 'research' && (
        <>
          <circle {...common} cx="14" cy="14" r="6.5" />
          <path {...common} d="M18.8 18.8 25 25" />
          <path {...common} d="M8 28h16" />
        </>
      )}
    </svg>
  );
}

export const WhyPage: React.FC = () => {
  const [activeId, setActiveId] = useState(STUDIES[1].id);
  const active = STUDIES.find((study) => study.id === activeId) ?? STUDIES[1];

  useEffect(() => {
    document.title = 'Why Human Intelligence — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="why-root">
      <header className="why-hero">
        <p className="why-kicker">Why human intelligence</p>
        <h1>The age of artificial intelligence makes understanding human intelligence even more important.</h1>
      </header>

      <section className="why-band why-band-light" aria-labelledby="why-human">
        <div className="why-split">
          <h2 id="why-human">Human judgement still sits at the centre</h2>
          <div className="why-copy">
            <p>
              Artificial intelligence is changing how information is processed, how decisions are
              supported and how knowledge is accessed. Yet the ability to understand context, ask
              meaningful questions, recognise uncertainty, exercise judgement and take responsibility
              remains central to human life.
            </p>
            <p>
              At Aaruchudar, we believe that the relationship between human intelligence and
              artificial intelligence deserves careful exploration. Technology can support and extend
              human capabilities, but it is equally important to understand the cognitive processes
              involved in learning, reasoning, problem-solving and decision-making.
            </p>
            <p>
              The question for the future is not simply what machines can do. It is also how human
              beings will learn, adapt, collaborate and make decisions in a world where intelligent
              systems are increasingly present.
            </p>
          </div>
        </div>
      </section>

      <section className="why-band" aria-labelledby="why-oecd">
        <div className="why-split">
          <h2 id="why-oecd">A task is not the same as learning</h2>
          <div className="why-copy">
            <p>
              The OECD’s 2026 work on education and generative AI highlights an important
              distinction: completing a task successfully with AI assistance does not necessarily
              mean that a learner has developed the underlying knowledge or thinking processes.
              Overreliance on systems that provide direct answers can reduce the mental engagement
              needed for genuine learning.
            </p>
            <p>
              <a
                className="why-source"
                href="https://www.oecd.org/en/publications/pisa-2022-results-volume-ii_a97db61c-en/full-report/component-10.html"
                target="_blank"
                rel="noreferrer"
              >
                OECD source
              </a>
            </p>
            <p>
              At Aaruchudar, we believe the relationship between human intelligence and artificial
              intelligence deserves thoughtful exploration. Technology can extend human capability,
              but understanding how people learn, reason, create and exercise judgement remains
              essential.
            </p>
          </div>
        </div>
      </section>

      <section className="why-band why-band-light" aria-labelledby="why-research">
        <div className="why-split">
          <h2 id="why-research">The intelligence conversation</h2>
          <p className="why-copy">What research tells us. Select a study to read who was measured, on which test, over what period, and where it was published.</p>
        </div>

        <div className="why-research">
          <div className="why-timeline" role="tablist" aria-label="Research timeline">
            {STUDIES.map((study) => {
              const selected = study.id === active.id;
              return (
                <button
                  key={study.id}
                  type="button"
                  role="tab"
                  id={`why-tab-${study.id}`}
                  aria-selected={selected}
                  aria-controls="why-study"
                  className={selected ? 'is-selected' : undefined}
                  onClick={() => setActiveId(study.id)}
                >
                  <span>{study.year}</span>
                  {study.title}
                </button>
              );
            })}
          </div>

          <article
            className="why-study"
            id="why-study"
            role="tabpanel"
            aria-labelledby={`why-tab-${active.id}`}
          >
            <h3>{active.title}</h3>
            <p>{active.summary}</p>
            <dl>
              <div>
                <dt>Population</dt>
                <dd>{active.population}</dd>
              </div>
              <div>
                <dt>Test</dt>
                <dd>{active.test}</dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>{active.period}</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>
                  {active.source ? (
                    <a href={active.source.href} target="_blank" rel="noreferrer">
                      {active.source.label}
                    </a>
                  ) : (
                    'Not separately linked on this page'
                  )}
                </dd>
              </div>
            </dl>
          </article>

          <figure className="why-chart">
            <figcaption>
              Reported gain per decade, in standard-score points. Each bar is one study’s estimate.
            </figcaption>
            <ul>
              {STUDIES.filter((study) => study.gain != null).map((study) => {
                const selected = study.id === active.id;
                const width = `${((study.gain ?? 0) / GAIN_MAX) * 100}%`;
                return (
                  <li key={study.id}>
                    <button
                      type="button"
                      className={selected ? 'is-selected' : undefined}
                      aria-pressed={selected}
                      onClick={() => setActiveId(study.id)}
                    >
                      <span className="why-chart-name">
                        {study.title}
                        <small>
                          {study.population}. {study.test}. {study.period}.
                          {study.source ? ` ${study.source.label}.` : ''}
                        </small>
                      </span>
                      <span className="why-chart-track">
                        <span style={{ width }} />
                      </span>
                      <strong>+{study.gain}</strong>
                    </button>
                  </li>
                );
              })}
            </ul>
          </figure>
        </div>
      </section>

      <section className="why-band" aria-labelledby="why-matters">
        <div className="why-split">
          <h2 id="why-matters">Why this matters</h2>
          <div className="why-copy">
            <p>
              These findings do not establish a universal decline in human intelligence. They
              demonstrate that intelligence is complex, measurement is consequential, and changes in
              observed test scores require careful interpretation.
            </p>
            <p>
              For Aaruchudar, these findings raise an important question: how do biological,
              educational, social and environmental experiences interact with the development and
              measurement of human cognitive abilities across generations?
            </p>
          </div>
        </div>
      </section>

      <section className="why-band why-band-light" aria-labelledby="why-together">
        <div className="why-split">
          <h2 id="why-together">What we bring together</h2>
          <div className="why-copy">
            <p>Human intelligence is not one-dimensional.</p>
            <p>
              Our perspective is broader than conventional measures of intelligence. We are
              interested in the different capacities that influence how people understand
              information, learn from experience, solve problems, interact with others and adapt to
              changing circumstances.
            </p>
            <p>
              These capacities are interconnected, and their development can be influenced by many
              biological, social, environmental and experiential factors.
            </p>
          </div>
        </div>
        <p className="why-interest-label">Our wider interests include</p>
        <ul className="why-interests">
          {INTERESTS.map((interest) => (
            <li key={interest.title}>
              <InterestIcon name={interest.icon} />
              <h3>{interest.title}</h3>
              <p>{interest.body}</p>
            </li>
          ))}
        </ul>
        <p className="why-interest-close">
          Our intention is not to suggest that every dimension can be reduced to a single score or
          optimised through one method. We believe these areas deserve careful scientific
          exploration and responsible application.
        </p>
      </section>
    </main>
  );
};
