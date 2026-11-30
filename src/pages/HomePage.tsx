import React, { memo, useCallback, useEffect, useRef } from 'react';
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
import { WaitlistSection } from '../components/WaitlistSection';
import { WaitlistFooter } from '../components/WaitlistFooter';
import type { SideNavTheme } from '../components/SideNav';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
  onOpenPage: (page: 'about' | 'products' | 'contact') => void;
  onTheme: (theme: SideNavTheme) => void;
}

export const HomePage: React.FC<HomePageProps> = memo(({
  onNavigateLegal,
  onOpenPage,
  onTheme,
}) => {
  const lenisRef = useRef<Lenis | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const lastThemeRef = useRef<SideNavTheme>('dark');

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
      const hero = heroRef.current;
      if (hero) {
        const p = e.progress;
        hero.style.transform = `translate3d(0, ${-p * 120}px, 0) scale(${Math.max(
          0.65,
          1 - p * 0.45
        )})`;
        hero.style.opacity = String(Math.max(0, 1 - p * 1.5));
      }

      ScrollTrigger.update();

      const ratio = e.progress;
      let nextTheme: SideNavTheme = 'dark';
      if (ratio > 0.38 && ratio < 0.6) {
        nextTheme = 'light';
      } else if (ratio >= 0.2 && ratio <= 0.38) {
        nextTheme = 'pink';
      } else if (ratio >= 0.85 && ratio < 0.94) {
        nextTheme = 'light';
      } else if (ratio >= 0.94) {
        nextTheme = 'pink';
      }

      if (nextTheme !== lastThemeRef.current) {
        lastThemeRef.current = nextTheme;
        onTheme(nextTheme);
      }
    };

    lenis.on('scroll', handleScroll);

    const scrollToHash = (nextHash: string) => {
      lenis.scrollTo(!nextHash || nextHash === '#top' ? 0 : nextHash, { duration: 1.2 });
    };
    const onHomeNav = (event: Event) => {
      scrollToHash((event as CustomEvent<string>).detail);
    };
    window.addEventListener('home-nav', onHomeNav);
    if (window.location.hash) scrollToHash(window.location.hash);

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
      window.removeEventListener('home-nav', onHomeNav);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [onTheme]);

  const scrollToWhy = useCallback(() => {
    lenisRef.current?.scrollTo('#why', { duration: 1.4 });
  }, []);

  const handleLoaderDone = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className={`home-root ${homeClasses.page}`}>
      <PageLoader onDone={handleLoaderDone} />

      <Hero
        ref={heroRef}
        onScrollToWaitlist={scrollToWhy}
      />

      <Section02Problem />

      <Section04Timer />

      <Section05Journey />

      <VoiceFeedback />

      <TotemShowcase />

      <StatsSimulation />

      <GuildsWheel />

      <WaitlistSection />

      <WaitlistFooter onNavigateLegal={onNavigateLegal} onOpenPage={onOpenPage} />
    </div>
  );
});
