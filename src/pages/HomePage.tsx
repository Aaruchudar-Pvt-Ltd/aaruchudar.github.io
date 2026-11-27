import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigateLegal }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pillTheme, setPillTheme] = useState<'dark' | 'light' | 'pink'>('dark');
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.title = 'Aaruchudar — Igniting the Intelligence Within.';

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    const handleScroll = (e: { scroll: number; limit: number; progress: number }) => {
      setScrollProgress(e.progress);
      ScrollTrigger.update();

      const scrollY = window.scrollY;
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollY / (totalH || 1);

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

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    window.addEventListener('resize', onResize);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const scrollTo = (target: string | number) => {
    lenisRef.current?.scrollTo(target, { duration: 1.4 });
  };

  return (
    <div className={`home-root ${homeClasses.page}`}>
      <PageLoader onDone={() => ScrollTrigger.refresh()} />

      <Hero
        onScrollToTop={() => scrollTo(0)}
        onScrollToWaitlist={() => scrollTo('#why')}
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

      <WaitlistPill theme={pillTheme} onClick={() => scrollTo('#products')} />
    </div>
  );
};
