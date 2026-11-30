import React, { useEffect } from 'react';
import '../styles/ecosystem.css';

const INITIATIVES = [
  {
    name: 'Riaura',
    role: 'Product and experience',
    logo: '/logos/riaura.png',
    href: 'https://riaura.ai',
    cta: 'Explore Riaura',
    body: [
      'Riaura represents the product and experience dimension of the Aaruchudar ecosystem.',
      'Its areas of development include cognitive assessment approaches, cognitive labs, neurotechnology and cognitive development experiences. Through these initiatives, Riaura explores ways of translating ideas about human cognition into structured products, tools and experiences.',
      'For information about individual products, offerings and their intended applications, visit the dedicated Riaura website.',
    ],
    focus: [
      'Cognitive assessment approaches',
      'Cognitive labs',
      'Neurotechnology',
      'Cognitive development experiences',
    ],
  },
  {
    name: 'Lumivex Neuro Labs',
    role: 'Science and research',
    logo: '/logos/lumivex.webp?v=2',
    href: 'https://lumivexneuralabs.com/',
    cta: 'Explore Lumivex Neuro Labs',
    body: [
      'Lumivex Neuro Labs represents the scientific and research dimension of Aaruchudar.',
      'Its interests include human intelligence, cognitive functioning, neuroplasticity, assessment frameworks, research methodologies and interdisciplinary scientific collaboration.',
      'Through Lumivex, Aaruchudar’s broader vision connects with the scientific community and the continued exploration of human cognition.',
    ],
    focus: [
      'Human intelligence',
      'Cognitive functioning',
      'Neuroplasticity',
      'Assessment frameworks',
      'Research methodologies',
      'Interdisciplinary collaboration',
    ],
  },
] as const;

export const EcosystemPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Our Ecosystem — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="eco-root">
      <header className="eco-hero">
        <p className="eco-kicker">Our ecosystem</p>
        <h1>One organisation. Multiple initiatives. A shared vision.</h1>
        <p className="eco-lede">
          Aaruchudar brings together initiatives working across different aspects of human
          intelligence. Each has its own focus, identity and area of development, while contributing
          to a larger vision.
        </p>
      </header>

      <section className="eco-list" aria-label="Initiatives">
        {INITIATIVES.map((initiative) => (
          <article className="eco-card" key={initiative.name}>
            <div className="eco-mark">
              <img src={initiative.logo} alt="" width={900} height={900} />
            </div>
            <div className="eco-copy">
              <p className="eco-role">{initiative.role}</p>
              <h2>{initiative.name}</h2>
              {initiative.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <ul>
                {initiative.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="eco-cta" href={initiative.href} target="_blank" rel="noreferrer">
                {initiative.cta}
              </a>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
};
