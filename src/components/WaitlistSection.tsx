import React, { useState } from 'react';

export const WaitlistSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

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
    <section id="waitlist" className="waitlist" aria-label="Join the waitlist">
      <div className="waitlist-inner">
        <div className="waitlist-kicker">
          <span>Join the list</span>
          <span>08</span>
        </div>

        <h2>Be first to know.</h2>
        <p>
          Leave an email and we’ll write when there is something worth your attention.
          No ads, and nothing extra.
        </p>

        {status === 'done' ? (
          <p className="waitlist-done" role="status">
            You’re on the list.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <label className="visually-hidden" htmlFor="waitlist-email">
              Email address
            </label>
            <input
              id="waitlist-email"
              className="waitlist-input"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder="Your email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status === 'error') setStatus('idle');
              }}
              aria-invalid={status === 'error'}
              aria-describedby={status === 'error' ? 'waitlist-error' : undefined}
            />
            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Joining…' : 'Join the list'}
            </button>
            {status === 'error' && (
              <p id="waitlist-error" className="waitlist-error" role="alert">
                Use an email address, like name@domain.com.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
};
