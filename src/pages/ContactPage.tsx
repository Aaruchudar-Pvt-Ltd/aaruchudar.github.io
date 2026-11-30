import React, { useEffect, useMemo, useState } from 'react';
import '../styles/contact.css';

const AREAS = [
  { id: 'general', title: 'General information' },
  { id: 'institutional', title: 'Institutional discussions' },
  { id: 'community', title: 'Community enquiries' },
  { id: 'professional', title: 'Professional opportunities' },
  { id: 'media', title: 'Media interactions' },
] as const;

type AreaId = (typeof AREAS)[number]['id'];

const EMAIL = 'hi@aaruchudar.com';
const CEO_MEETING = 'https://calendly.com/ash-aaruchudar/30min';

function AreaIcon({ id }: { id: AreaId }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };
  return (
    <svg className="contact-icon" viewBox="0 0 32 32" aria-hidden="true">
      {id === 'general' && (
        <>
          <circle {...common} cx="16" cy="16" r="9" />
          <path {...common} d="M16 14.5V22" />
          <circle cx="16" cy="11" r="1" fill="currentColor" />
        </>
      )}
      {id === 'institutional' && (
        <>
          <path {...common} d="M6 14 16 7l10 7" />
          <path {...common} d="M9 14v10h14V14" />
          <path {...common} d="M14 24v-5h4v5" />
        </>
      )}
      {id === 'community' && (
        <>
          <circle {...common} cx="11" cy="12" r="3.2" />
          <circle {...common} cx="21" cy="12" r="3.2" />
          <path {...common} d="M5.5 24c.6-3.2 2.6-5 5.5-5s4.9 1.8 5.5 5M15.5 24c.6-3.2 2.6-5 5.5-5s4.9 1.8 5.5 5" />
        </>
      )}
      {id === 'professional' && (
        <>
          <rect {...common} x="7" y="12" width="18" height="12" rx="2" />
          <path {...common} d="M12 12V9.5A2.5 2.5 0 0 1 14.5 7h3A2.5 2.5 0 0 1 20 9.5V12" />
        </>
      )}
      {id === 'media' && (
        <>
          <rect {...common} x="5" y="8" width="16" height="12" rx="2" />
          <path {...common} d="M21 13.5 27 10v12l-6-3.5z" />
        </>
      )}
    </svg>
  );
}

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [areaId, setAreaId] = useState<AreaId | null>(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — Aaruchudar';
    window.scrollTo(0, 0);
  }, []);

  const area = AREAS.find((item) => item.id === areaId);
  const emailReady = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const ready = name.trim().length > 0 && emailReady && Boolean(area) && message.trim().length > 0;

  const mailto = useMemo(() => {
    const lines = [
      `Full name: ${name.trim()}`,
      `Email address: ${email.trim()}`,
      `Organisation: ${organisation.trim() || 'Not given'}`,
      `Area of enquiry: ${area?.title ?? ''}`,
      '',
      message.trim(),
    ];
    return `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${area?.title ?? 'Aaruchudar'}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
  }, [name, email, organisation, area, message]);

  const clearError = () => {
    if (error) setError(false);
  };

  return (
    <main className="contact-root">
      <header className="contact-hero">
        <p className="contact-kicker">Contact us</p>
        <h1>Connect with Aaruchudar.</h1>
        <p className="contact-lede">
          We welcome enquiries from people and organisations who share an interest in human
          intelligence, research, education and collaboration.
        </p>
      </header>

      <section className="contact-band contact-band-light" aria-labelledby="contact-areas">
        <div className="contact-split">
          <h2 id="contact-areas">Area of enquiry</h2>
          <p className="contact-copy">
            For general information, institutional discussions, community enquiries, professional
            opportunities or media interactions, please reach out to our team.
          </p>
        </div>
        <ul className="contact-areas">
          {AREAS.map((item) => {
            const selected = item.id === areaId;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setAreaId(selected ? null : item.id);
                    clearError();
                  }}
                >
                  <AreaIcon id={item.id} />
                  <span>{item.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="contact-form-band" id="enquiry" aria-labelledby="contact-form">
        <div className="contact-split">
          <h2 id="contact-form">Enquiry form</h2>
          <form
            className="contact-copy"
            onSubmit={(event) => {
              event.preventDefault();
              if (!ready) {
                setError(true);
                return;
              }
              window.location.href = mailto;
            }}
          >
            <p>This opens an email to {EMAIL}.</p>
            <label htmlFor="contact-name">Full name</label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                clearError();
              }}
              aria-invalid={error && !name.trim()}
            />
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              spellCheck={false}
              inputMode="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                clearError();
              }}
              aria-invalid={error && !emailReady}
            />
            <label htmlFor="contact-organisation">Organisation</label>
            <input
              id="contact-organisation"
              name="organization"
              autoComplete="organization"
              value={organisation}
              onChange={(event) => setOrganisation(event.target.value)}
            />
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                clearError();
              }}
              aria-invalid={error && !message.trim()}
            />
            {error && (
              <p className="contact-error" role="alert">
                Add your name, a real email address, an area of enquiry and a message.
              </p>
            )}
            <a
              className="contact-cta"
              href={ready ? mailto : '#enquiry'}
              onClick={(event) => {
                if (!ready) {
                  event.preventDefault();
                  setError(true);
                }
              }}
            >
              Send the enquiry
            </a>
          </form>
        </div>
      </section>

      <section className="contact-band" aria-labelledby="contact-details">
        <div className="contact-split">
          <h2 id="contact-details">Contact details</h2>
          <div className="contact-copy">
            <p>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p>Cheyyar, Tamil Nadu 604407, India</p>
            <ul className="contact-social">
              <li>
                <a href="https://www.linkedin.com/company/aaruchudar" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/aaruchudar" target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-ceo" aria-labelledby="contact-ceo">
        <h2 id="contact-ceo">To get in touch with our CEO</h2>
        <p>Book a 30-minute meeting.</p>
        <a className="contact-cta" href={CEO_MEETING} target="_blank" rel="noreferrer">
          Open the calendar
        </a>
      </section>
    </main>
  );
};
