import React from 'react';
import { homeClasses } from '../styles/classNames';

interface NavigationProps {
  onScrollToTop: () => void;
  onScrollToWaitlist: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onScrollToTop,
  onScrollToWaitlist,
}) => {
  return (
    <nav className={homeClasses.nav}>
      <button
        className={homeClasses.logoBtn}
        onClick={onScrollToTop}
        aria-label="Aaruchudar — back to top"
      >
        <img
          className={homeClasses.logo}
          src="/logo.png"
          alt="Aaruchudar"
          width={520}
          height={581}
          style={{ height: '48px', width: 'auto' }}
        />
      </button>

      <p className={homeClasses.tagline}>
        Neuroscience, research, and technology, brought together to develop human intelligence.
      </p>

      <button className={homeClasses.cta} onClick={onScrollToWaitlist}>
        Our Vision
      </button>
    </nav>
  );
};
