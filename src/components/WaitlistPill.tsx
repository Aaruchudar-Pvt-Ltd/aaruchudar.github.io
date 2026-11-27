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
        zIndex: 40,
        cursor: 'pointer',
        width: 'max-content',
        maxWidth: 'calc(100vw - 32px)',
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
