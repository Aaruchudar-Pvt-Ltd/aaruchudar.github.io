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
      aria-label="Explore our products"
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
      <img
        src="/Fav.png"
        alt=""
        width={512}
        height={512}
        style={{ width: '28px', height: '28px', objectFit: 'cover', borderRadius: '8px', display: 'block' }}
      />
      <span className={homeClasses.pillBtn} style={{ fontSize: '13px', fontWeight: 600 }}>
        Our Products
      </span>
    </button>
  );
};
