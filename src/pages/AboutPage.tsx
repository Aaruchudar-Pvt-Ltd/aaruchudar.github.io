import React, { useEffect } from 'react';
import '../styles/about.css';

const STORY = [
  'Our founder’s journey began through years of working with students. Having worked with more than 300,000 students across different settings, she encountered an extraordinary range of learning experiences, individual strengths and developmental challenges.',
  'Before, during and after the pandemic, she began noticing changes in students’ attention, memory, thinking and engagement with learning. These were observations from her experience, rather than findings from a formal scientific study, but they raised questions she wanted to understand more deeply.',
  'Around the same time, following her toddler’s developmental milestones brought a different perspective. She became increasingly interested in why children develop differently, how learning takes place and how the brain influences development.',
  'Her curiosity led her towards neuroscience and neuroplasticity. She began studying the brain, exploring cognitive development and understanding the relationship between experience, learning and the brain’s capacity to adapt.',
];

const EXPANSION = [
  'What began as an individual pursuit gradually became a larger commitment. She stepped away from her previous professional role, began developing activities and approaches for working with children, and brought together people who shared her interest in understanding human cognitive abilities.',
  'The initial work with children gradually expanded into a broader vision encompassing different stages of life, from early development and childhood to adolescence, adulthood and older age.',
  'Aaruchudar was established in 2024 as a partnership firm and subsequently transitioned into a private limited company. What began as a founder’s conviction has grown into a team of more than 20 researchers and builders, according to the organisation’s current history.',
  'Today, the ambition is to create something that extends beyond an individual product or research initiative: an integrated ecosystem that brings together multiple disciplines and approaches to human intelligence.',
];

const FACTS = [
  { value: '300,000+', label: 'Students' },
  { value: '2024', label: 'Established' },
  { value: '20+', label: 'Researchers and builders' },
];

const STAGES = [
  'Early development',
  'Childhood',
  'Adolescence',
  'Adulthood',
  'Older age',
];

const GUIDES = [
  'Scientific integrity',
  'Empathy',
  'Curiosity',
  'Interdisciplinary thinking',
  'Respect for individual differences',
];

const LETTER = [
  'Aaruchudar is deeply personal to me.',
  'My journey began with questions that emerged through working with students and observing the many different ways people learn, think and grow. Over time, these experiences made me look beyond the classroom and become curious about the brain itself.',
  'Watching my own child grow added another dimension to this curiosity. I began to appreciate how individual development can be, how much there is still to understand about the brain and how closely our experiences are connected with the way we develop.',
  'My exploration of neuroscience and neuroplasticity gradually became a larger vision. I wanted to bring together people, research, technology and meaningful initiatives to understand human intelligence in a more comprehensive way.',
  'That vision became Aaruchudar.',
  'We are building, learning and evolving. I believe this is a field that deserves patience, scientific discipline and collaboration, but above all, a deep respect for the people behind every research question.',
  'I hope Aaruchudar becomes a meaningful part of a much larger conversation about human intelligence and the future we want to create.',
];

export const AboutPage: React.FC = () => {
  useEffect(() => {
    document.title = 'About Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="about-root">
      <header className="about-hero">
        <p className="about-kicker">About Aaruchudar</p>
        <h1>A journey shaped by curiosity, observation and a larger purpose.</h1>
        <p className="about-lede">
          Aaruchudar began with a simple but important question: how much do we really understand
          about the way people think, learn and develop?
        </p>
      </header>

      <section className="about-band about-band-light" aria-labelledby="about-beginning">
        <div className="about-split">
          <h2 id="about-beginning">The beginning</h2>
          <div className="about-copy">
            {STORY.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ul className="about-facts">
          {FACTS.map((fact) => (
            <li key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-band" aria-labelledby="about-span">
        <div className="about-split">
          <h2 id="about-span">Across a lifetime</h2>
          <div className="about-copy">
            {EXPANSION.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <ol className="about-stages">
          {STAGES.map((stage, index) => (
            <li key={stage}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {stage}
            </li>
          ))}
        </ol>
      </section>

      <section className="about-aims" aria-label="Vision and mission">
        <article>
          <h2>Our vision</h2>
          <p>
            We envision a world where human intelligence is understood more deeply, individual
            differences are respected, and opportunities for development are considered throughout
            life.
          </p>
        </article>
        <article>
          <h2>Our mission</h2>
          <p>
            To build an integrated ecosystem that connects scientific research, technology, learning
            and people to advance the understanding of human intelligence and contribute to human
            potential.
          </p>
        </article>
      </section>

      <section className="about-band about-band-light" aria-labelledby="about-guides">
        <div className="about-split">
          <h2 id="about-guides">What guides us</h2>
          <div className="about-copy">
            <p>
              We believe that research should be responsible, technology should serve meaningful
              human purposes, and every individual deserves to be understood beyond conventional
              measures of ability or achievement.
            </p>
          </div>
        </div>
        <ul className="about-guides">
          {GUIDES.map((guide) => (
            <li key={guide}>{guide}</li>
          ))}
        </ul>
      </section>

      <section className="about-letter" aria-labelledby="about-letter">
        <h2 id="about-letter">A message from our founder</h2>
        <div className="about-letter-body">
          {LETTER.map((paragraph, index) => (
            <p key={paragraph} className={index === 0 ? 'about-letter-open' : undefined}>
              {paragraph}
            </p>
          ))}
          <p className="about-sign">Founder &amp; CEO, Aaruchudar</p>
        </div>
      </section>
    </main>
  );
};
