import React from 'react';
import { homeClasses } from '../styles/classNames';

interface NavigationProps {
  onScrollToWaitlist: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onScrollToWaitlist,
}) => {
  return (
    <nav className={homeClasses.nav}>
      <p className={homeClasses.tagline}>
        Neuroscience, research, and technology, brought together to develop human intelligence.
      </p>

      <button className={homeClasses.cta} onClick={onScrollToWaitlist}>
        Our Vision
      </button>
    </nav>
  );
};
