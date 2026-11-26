import React from 'react';
import { homeClasses } from '../styles/classNames';

interface WaitlistPillProps {
  theme?: 'dark' | 'light' | 'pink';
  onClick: () => void;
}

export const WaitlistPill: React.FC<WaitlistPillProps> = ({
  theme = 'dark',
  onClick,
}) => {
  const themeClass =
    theme === 'light'
      ? homeClasses.waitPillLight
      : theme === 'pink'
      ? homeClasses.waitPillPink
      : '';

  return (
    <button
      className={`${homeClasses.waitPill} ${homeClasses.waitPillOn} ${themeClass}`}
      onClick={onClick}
      aria-label="Join Waitlist"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 999,
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px 22px',
        borderRadius: '999px',
        width: 'auto',
        maxWidth: '220px',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
      }}
    >
      <span className={homeClasses.pillMark} aria-hidden="true" style={{ width: '16px', height: '16px', display: 'inline-block' }}>
        <img src="/grail-mark.svg" alt="" width={16} height={16} />
      </span>
      <span className={homeClasses.pillBtn} style={{ fontSize: '13px', fontWeight: 600 }}>
        Join Waitlist
      </span>
    </button>
  );
};
