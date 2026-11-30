import React, { useEffect, useMemo, useState } from 'react';
import '../styles/meet.css';

const VISITORS = [
  {
    id: 'individual',
    title: 'An individual',
    body: 'Interested in our work.',
  },
  {
    id: 'institution',
    title: 'An educational institution',
    body: 'Exploring collaboration.',
  },
  {
    id: 'researcher',
    title: 'A researcher',
    body: 'Looking to connect.',
  },
  {
    id: 'organisation',
    title: 'An organisation',
    body: 'Interested in our wider ecosystem.',
  },
] as const;

type VisitorId = (typeof VISITORS)[number]['id'];

function VisitorIcon({ id }: { id: VisitorId }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className="meet-icon" viewBox="0 0 32 32" aria-hidden="true">
      {id === 'individual' && (
        <>
          <circle {...common} cx="16" cy="11" r="4.2" />
          <path {...common} d="M8 26c1-4.4 3.8-6.6 8-6.6s7 2.2 8 6.6" />
        </>
      )}
      {id === 'institution' && (
        <>
          <path {...common} d="M6 14 16 7l10 7" />
          <path {...common} d="M9 14v10h14V14" />
          <path {...common} d="M14 24v-5h4v5" />
        </>
      )}
      {id === 'researcher' && (
        <>
          <circle {...common} cx="14" cy="14" r="6" />
          <path {...common} d="M18.5 18.5 25 25" />
        </>
      )}
      {id === 'organisation' && (
        <>
          <circle {...common} cx="10" cy="12" r="3.2" />
          <circle {...common} cx="22" cy="12" r="3.2" />
          <circle {...common} cx="16" cy="22" r="3.2" />
          <path {...common} d="M12.6 13.8 14.4 19.4M19.4 13.8 17.6 19.4M13.2 12h5.6" />
        </>
      )}
    </svg>
  );
}

export const MeetPage: React.FC = () => {
  const [visitorId, setVisitorId] = useState<VisitorId | null>(null);
  const visitor = VISITORS.find((item) => item.id === visitorId);

  useEffect(() => {
    document.title = 'Meet Aaruchudar — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  const mailto = useMemo(() => {
    const detail = visitor
      ? visitor.body.charAt(0).toLowerCase() + visitor.body.slice(1).replace(/\.$/, '')
      : '';
    const phrase = visitor ? `${visitor.title} ${detail}` : '';
    const who = phrase ? phrase.charAt(0).toLowerCase() + phrase.slice(1) : '';
    const body = who
      ? `I would like to book a meeting.\n\nI am ${who}.`
      : 'I would like to book a meeting.';
    return `mailto:hi@aaruchudar.com?subject=${encodeURIComponent('Schedule a Meeting')}&body=${encodeURIComponent(body)}`;
  }, [visitor]);

  return (
    <main className="meet-root">
      <header className="meet-hero">
        <p className="meet-kicker">Meet Aaruchudar</p>
        <h1>Some ideas deserve a conversation.</h1>
        <p className="meet-lede">
          Whether you are an individual interested in our work, an educational institution exploring
          collaboration, a researcher looking to connect or an organisation interested in our wider
          ecosystem, we welcome a conversation.
        </p>
        <div className="meet-actions">
          <a className="meet-cta" href={mailto}>
            Book a meeting
          </a>
          <a className="meet-cta meet-cta-quiet" href="mailto:hi@aaruchudar.com">
            hi@aaruchudar.com
          </a>
        </div>
      </header>

      <section className="meet-band meet-band-light" aria-labelledby="meet-who">
        <div className="meet-split">
          <h2 id="meet-who">Who the conversation is for</h2>
          <p className="meet-copy">
            Choose the one that fits. It is added to the meeting note.
          </p>
        </div>
        <ul className="meet-visitors">
          {VISITORS.map((item) => {
            const selected = item.id === visitorId;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setVisitorId(selected ? null : item.id)}
                >
                  <VisitorIcon id={item.id} />
                  <span>{item.title}</span>
                  <span>{item.body}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="meet-book" aria-labelledby="meet-book">
        <h2 id="meet-book">Book a meeting</h2>
        <p>
          Book a meeting with our team to understand the Aaruchudar vision and explore possible
          ways to connect.
        </p>
        <p>
          Contact:{' '}
          <a href="mailto:hi@aaruchudar.com">hi@aaruchudar.com</a>
        </p>
        <a className="meet-cta" href={mailto}>
          Book a meeting
        </a>
      </section>
    </main>
  );
};
