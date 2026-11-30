import React, { useEffect, useMemo, useState } from 'react';
import '../styles/community.css';

const COMMUNITY_TYPES = [
  'Individual',
  'Parent',
  'School or institution',
  'Organisation',
  'Media',
  'Researcher or partner',
] as const;

type CommunityType = (typeof COMMUNITY_TYPES)[number];

const EMAIL = 'hi@aaruchudar.com';

const PEOPLE = [
  'Researchers',
  'Scientists',
  'Psychologists',
  'Educators',
  'Students',
  'Academic professionals',
  'Data specialists',
  'Technologists',
  'Interested in human development',
] as const;

const WAYS = [
  { id: 'sharing', title: 'Knowledge-sharing' },
  { id: 'discussions', title: 'Research discussions' },
  { id: 'experts', title: 'Expert interactions' },
  { id: 'webinars', title: 'Webinars' },
  { id: 'academic', title: 'Academic connections' },
  { id: 'collaboration', title: 'Collaborative initiatives' },
] as const;

type WayId = (typeof WAYS)[number]['id'];

function WayIcon({ id }: { id: WayId }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className="community-icon" viewBox="0 0 32 32" aria-hidden="true">
      {id === 'sharing' && (
        <>
          <circle {...common} cx="9" cy="16" r="4.5" />
          <circle {...common} cx="23" cy="16" r="4.5" />
          <path {...common} d="M13.5 16h5" />
        </>
      )}
      {id === 'discussions' && (
        <>
          <path {...common} d="M6 8h12v8H10l-4 3.5V8z" />
          <path {...common} d="M14 14h12v8H20l-4 3.5V14z" />
        </>
      )}
      {id === 'experts' && (
        <>
          <circle {...common} cx="14" cy="12" r="4" />
          <path {...common} d="M7 25c.8-4 3.2-6 7-6s6.2 2 7 6" />
          <path {...common} d="M23 8.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" />
        </>
      )}
      {id === 'webinars' && (
        <>
          <rect {...common} x="5" y="7" width="22" height="14" rx="2" />
          <path {...common} d="M14 12.2v4.6l4.2-2.3z" />
          <path {...common} d="M12 25h8" />
        </>
      )}
      {id === 'academic' && (
        <>
          <circle {...common} cx="8" cy="10" r="3" />
          <circle {...common} cx="24" cy="10" r="3" />
          <circle {...common} cx="16" cy="23" r="3" />
          <path {...common} d="M11 11.5 14.2 20.5M21 11.5 17.8 20.5M11 10h10" />
        </>
      )}
      {id === 'collaboration' && (
        <>
          <circle {...common} cx="13" cy="16" r="7" />
          <circle {...common} cx="20" cy="16" r="7" />
        </>
      )}
    </svg>
  );
}

export const CommunityPage: React.FC = () => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [type, setType] = useState<CommunityType | null>(null);
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'done'>('idle');

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  useEffect(() => {
    document.title = 'Our Community — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  const mobileReady = mobile.replace(/\D/g, '').length >= 7;
  const formEmailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formEmail.trim());
  const formReady =
    name.trim().length > 0 &&
    mobileReady &&
    formEmailReady &&
    type !== null &&
    message.trim().length > 0;

  const mailto = useMemo(() => {
    const lines = [
      `Name: ${name.trim()}`,
      `Mobile number: ${mobile.trim()}`,
      `Email ID: ${formEmail.trim()}`,
      `Type: ${type ?? ''}`,
      '',
      message.trim(),
    ];
    return `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Community (${type ?? 'General'})`
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
  }, [name, mobile, formEmail, type, message]);

  const clearFormStatus = () => {
    if (formStatus !== 'idle') setFormStatus('idle');
  };

  const handleCommunityFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formReady) {
      setFormStatus('error');
      return;
    }
    setFormStatus('done');
    window.location.href = mailto;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    window.setTimeout(() => setStatus('done'), 500);
  };

  return (
    <main className="community-root">
      <header className="community-hero">
        <p className="community-kicker">Our community</p>
        <h1>A space for people who want to understand more.</h1>
        <p className="community-lede">
          Aaruchudar believes that the future of human intelligence research and development should
          be shaped through collective thinking.
        </p>
      </header>

      <section className="community-band community-band-light" aria-labelledby="community-people">
        <div className="community-split">
          <h2 id="community-people">The wider conversation</h2>
          <div className="community-copy">
            <p>
              We want to build a community that brings together people from different disciplines
              and backgrounds who share an interest in understanding the human mind.
            </p>
            <p>
              Researchers, scientists, psychologists, educators, students, academic professionals,
              data specialists, technologists and individuals interested in human development are
              all part of the wider conversation we hope to encourage.
            </p>
            <ul>
              {PEOPLE.map((person) => (
                <li key={person}>{person}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="community-band" aria-labelledby="community-ways">
        <div className="community-split">
          <h2 id="community-ways">What participation looks like</h2>
          <div className="community-copy">
            <p>
              The community will create opportunities for knowledge-sharing, research discussions,
              expert interactions, webinars, academic connections and collaborative initiatives.
            </p>
            <p>
              We want it to be a place where people can ask questions, exchange perspectives, learn
              from one another and explore ideas that cross traditional disciplinary boundaries.
            </p>
          </div>
        </div>
        <ul className="community-ways">
          {WAYS.map((way) => (
            <li key={way.id}>
              <WayIcon id={way.id} />
              <h3>{way.title}</h3>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="community-band community-band-light community-form-band"
        id="community-form"
        aria-labelledby="community-form-heading"
      >
        <div className="community-split">
          <h2 id="community-form-heading">Connect with the community</h2>
          <form className="community-form" onSubmit={handleCommunityFormSubmit} noValidate>
            <p className="community-form-note">
              Share who you are and what brings you here. This opens an email to {EMAIL}.
            </p>

            <label htmlFor="community-name">Name</label>
            <input
              id="community-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearFormStatus();
              }}
              aria-invalid={formStatus === 'error' && !name.trim()}
            />

            <label htmlFor="community-mobile">Mobile number</label>
            <input
              id="community-mobile"
              name="tel"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={mobile}
              onChange={(event) => {
                setMobile(event.target.value);
                clearFormStatus();
              }}
              aria-invalid={formStatus === 'error' && !mobileReady}
            />

            <label htmlFor="community-form-email">Email ID</label>
            <input
              id="community-form-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="name@domain.com"
              value={formEmail}
              onChange={(event) => {
                setFormEmail(event.target.value);
                clearFormStatus();
              }}
              aria-invalid={formStatus === 'error' && !formEmailReady}
            />

            <fieldset>
              <legend>Type</legend>
              <div className="community-types" role="group" aria-label="Participant type">
                {COMMUNITY_TYPES.map((option) => {
                  const selected = type === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setType(selected ? null : option);
                        clearFormStatus();
                      }}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label htmlFor="community-message">Message</label>
            <textarea
              id="community-message"
              name="message"
              rows={4}
              placeholder="Tell us about your interest or question"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                clearFormStatus();
              }}
              aria-invalid={formStatus === 'error' && !message.trim()}
            />

            {formStatus === 'error' && (
              <p className="community-form-error" role="alert">
                Please enter your name, a valid mobile number, email ID, type, and message.
              </p>
            )}

            {formStatus === 'done' && (
              <p className="community-form-done" role="status">
                Ready to send via your email client.
              </p>
            )}

            <button type="submit" className="community-cta">
              Send message
            </button>
          </form>
        </div>
      </section>

      <section className="community-join" aria-labelledby="community-join">
        <h2 id="community-join">Community participation</h2>
        <p>Join the Aaruchudar Community.</p>
        {status === 'done' ? (
          <p className="community-done" role="status">
            You’re on the list.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <label className="visually-hidden" htmlFor="community-email">
              Email address
            </label>
            <input
              id="community-email"
              type="email"
              name="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              inputMode="email"
              placeholder="your email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === 'error') setStatus('idle');
              }}
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'community-error' : undefined}
            />
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Joining…' : 'Join the Aaruchudar Community'}
            </button>
            {status === 'error' && (
              <p id="community-error" className="community-error" role="alert">
                Use an email address, like name@domain.com.
              </p>
            )}
          </form>
        )}
      </section>
    </main>
  );
};
