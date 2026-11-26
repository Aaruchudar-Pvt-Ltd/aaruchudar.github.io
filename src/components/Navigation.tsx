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
        aria-label="Grail — back to top"
      >
        <img className={homeClasses.logo} src="/Logo.svg" alt="Grail" />
      </button>

      <p className={homeClasses.tagline}>
        One real-world quest a day. Four stats that go up when you do things out in the world.
      </p>

      <button className={homeClasses.cta} onClick={onScrollToWaitlist}>
        Join Waitlist
      </button>
    </nav>
  );
};
