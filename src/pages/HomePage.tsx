import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { homeClasses } from '../styles/classNames';
import { PageLoader } from '../components/PageLoader';
import { Hero } from '../components/Hero';
import { Section02Problem } from '../components/Section02Problem';
import { Section04Timer } from '../components/Section04Timer';
import { Section05Journey } from '../components/Section05Journey';
import { VoiceFeedback } from '../components/VoiceFeedback';
import { TotemShowcase } from '../components/TotemShowcase';
import { StatsSimulation } from '../components/StatsSimulation';
import { GuildsWheel } from '../components/GuildsWheel';
import { WaitlistFooter } from '../components/WaitlistFooter';
import { WaitlistPill } from '../components/WaitlistPill';

interface HomePageProps {
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigateLegal }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pillTheme, setPillTheme] = useState<'dark' | 'light' | 'pink'>('dark');
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const handleScroll = (e: { scroll: number; limit: number; progress: number }) => {
      setScrollProgress(e.progress);

      // Dynamically calculate pill theme depending on the current scroll position
      const scrollY = window.scrollY;
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollY / (totalH || 1);

      // Section ranges:
      // ~0.0 - 0.2: Hero & Problem (Dark)
      // ~0.2 - 0.4: Timer (Pink / Light)
      // ~0.4 - 0.6: Journey (Light)
      // ~0.6 - 0.7: Voice Feedback (Pink)
      // ~0.7 - 0.85: Totems & Stats (Dark)
      // ~0.85 - 0.95: Guilds (Light)
      // ~0.95 - 1.0: Waitlist / Footer (Pink / Dark)
      if (ratio > 0.38 && ratio < 0.6) {
        setPillTheme('light');
      } else if (ratio >= 0.2 && ratio <= 0.38) {
        setPillTheme('pink');
      } else if (ratio >= 0.85 && ratio < 0.94) {
        setPillTheme('light');
      } else if (ratio >= 0.94) {
        setPillTheme('pink');
      } else {
        setPillTheme('dark');
      }
    };

    lenis.on('scroll', handleScroll);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    const reqId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(reqId);
      lenis.destroy();
    };
  }, []);

  const handleScrollToTop = () => {
    lenisRef.current?.scrollTo(0, { duration: 1.4 });
  };

  const handleScrollToWaitlist = () => {
    lenisRef.current?.scrollTo(document.documentElement.scrollHeight, { duration: 1.8 });
  };

  return (
    <div className={`home-root ${homeClasses.page}`}>
      {/* 3D Codex Page Loader */}
      <PageLoader onDone={() => setIsLoaded(true)} />

      {/* Main Content Sections */}
      <Hero
        onScrollToTop={handleScrollToTop}
        onScrollToWaitlist={handleScrollToWaitlist}
        scrollProgress={scrollProgress}
      />

      <Section02Problem />

      <Section04Timer />

      <Section05Journey />

      <VoiceFeedback />

      <TotemShowcase />

      <StatsSimulation />

      <GuildsWheel />

      <WaitlistFooter onNavigateLegal={onNavigateLegal} />

      {/* Floating Join Waitlist Pill */}
      <WaitlistPill theme={pillTheme} onClick={handleScrollToWaitlist} />
    </div>
  );
};
