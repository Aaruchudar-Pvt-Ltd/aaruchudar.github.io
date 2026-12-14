import React, { useEffect, useRef, useState } from 'react';
import '../styles/community.css';

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbwe78x10MmEYHLNm9V556_x8SijvNcr7jwE2mJ8j6WTyevgyg9iJ_2xXIZg_aE-gIM1/exec';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const COMMUNITY_TYPES = [
  'Individual',
  'Parent',
  'School or institution',
  'Organisation',
  'Media',
  'Researcher or partner',
] as const;

type CommunityType = (typeof COMMUNITY_TYPES)[number];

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

async function sendToSheet(fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: new URLSearchParams(fields),
    });
    const data = await res.json();
    return data.result === 'success';
  } catch {
    return false;
  }
}

export const CommunityPage: React.FC = () => {
  // Full "Connect with the community" form
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [type, setType] = useState<CommunityType | null>(null);
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'sending' | 'failed' | 'done'>(
    'idle'
  );
  const formHoneypotRef = useRef<HTMLInputElement>(null);

  // Quick email-only "Community participation" form
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const quickHoneypotRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = 'Our Community — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  const mobileReady = mobile.replace(/\D/g, '').length >= 7;
  const formEmailReady = EMAIL_PATTERN.test(formEmail.trim());
  const formReady =
    name.trim().length > 0 &&
    mobileReady &&
    formEmailReady &&
    type !== null &&
    message.trim().length > 0;

  const clearFormStatus = () => {
    if (formStatus === 'error' || formStatus === 'failed') setFormStatus('idle');
  };

  const handleCommunityFormSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!formReady) {
      setFormStatus('error');
      return;
    }
    setFormStatus('sending');
    const ok = await sendToSheet({
      name: name.trim(),
      mobile: mobile.trim(),
      email: formEmail.trim(),
      type: type ?? '',
      message: message.trim(),
      website: formHoneypotRef.current?.value ?? '',
    });
    if (ok) {
      setFormStatus('done');
      setName('');
      setMobile('');
      setFormEmail('');
      setType(null);
      setMessage('');
    } else {
      setFormStatus('failed');
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    const ok = await sendToSheet({
      name: '',
      mobile: '',
      email: value,
      type: 'Quick join',
      message: '',
      website: quickHoneypotRef.current?.value ?? '',
    });
    setStatus(ok ? 'done' : 'error');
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
              Share who you are and what brings you here. We’ll send a confirmation to your email.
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

            <input
              ref={formHoneypotRef}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
            />

            {formStatus === 'error' && (
              <p className="community-form-error" role="alert">
                Please enter your name, a valid mobile number, email ID, type, and message.
              </p>
            )}

            {formStatus === 'failed' && (
              <p className="community-form-error" role="alert">
                Something went wrong. Please try again in a moment.
              </p>
            )}

            {formStatus === 'done' && (
              <p className="community-form-done" role="status">
                Thank you! We’ve received your message. Please check your inbox for a confirmation.
              </p>
            )}

            <button type="submit" className="community-cta" disabled={formStatus === 'sending'}>
              {formStatus === 'sending' ? 'Sending…' : 'Send message'}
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
            <input
              ref={quickHoneypotRef}
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0 }}
            />
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Joining…' : 'Join the Aaruchudar Community'}
            </button>
            {status === 'error' && (
              <p id="community-error" className="community-error" role="alert">
                Please check your email address and try again.
              </p>
            )}
          </form>
        )}
      </section>
    </main>
  );
};