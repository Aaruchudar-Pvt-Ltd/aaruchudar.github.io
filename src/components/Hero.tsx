import React, { forwardRef, useEffect, useRef } from 'react';
import { homeClasses } from '../styles/classNames';

interface HeroProps {
  onScrollToWaitlist: () => void;
}

const HEADLINE_TEXT = 'The future is changing.';
const HEADLINE_LABEL =
  'The future is changing. Understanding the human mind matters more than ever.';

const HEADLINE_WORDS = (() => {
  let letterIndex = 0;
  return HEADLINE_TEXT.split(' ').map((word, wordIdx) => ({
    key: `w${wordIdx}`,
    letters: [...word].map((char, charIdx) => ({
      char,
      key: charIdx,
      delay: `${letterIndex++ * 0.045}s`,
    })),
  }));
})();

export const Hero = forwardRef<HTMLElement, HeroProps>(({ onScrollToWaitlist }, ref) => {
  const localHeaderRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const setHeaderRefs = (node: HTMLElement | null) => {
    localHeaderRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  useEffect(() => {
    const video = videoRef.current;
    const header = localHeaderRef.current;
    if (!video || !header) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      video.pause();
      return;
    }

    let isVisible = true;
    const tryPlay = () => {
      if (!isVisible) return;
      if (video.readyState >= 2) video.play().catch(() => {});
    };

    video.addEventListener('canplay', tryPlay, { once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) tryPlay();
        else video.pause();
      },
      { threshold: 0.01 }
    );
    observer.observe(header);

    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', tryPlay);
    };
  }, []);

  return (
    <header className={homeClasses.hero} id="top" ref={setHeaderRefs}>
      <div className={homeClasses.scrim} aria-hidden="true">
        <div className={homeClasses.grad} />
      </div>

      <nav className={homeClasses.nav}>
        <p className={homeClasses.tagline}>
          Understanding the human mind matters more than ever.
        </p>

        <button className={homeClasses.cta} onClick={onScrollToWaitlist}>
          Why it matters
        </button>
      </nav>

      <div className={homeClasses.scene}>
        <video
          ref={videoRef}
          className="hero-video"
          src="/hero.mp4"
          width={848}
          height={484}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>

      <h1 className={homeClasses.headline} aria-label={HEADLINE_LABEL}>
        {HEADLINE_WORDS.map((word, wordIdx) => (
          <React.Fragment key={word.key}>
            <span className={homeClasses.word}>
              {word.letters.map((item) => (
                <span
                  className={homeClasses.letter}
                  style={{ animationDelay: item.delay }}
                  key={item.key}
                >
                  {item.char}
                </span>
              ))}
            </span>
            {wordIdx < HEADLINE_WORDS.length - 1 && (
              <span className={homeClasses.space} aria-hidden="true">
                &nbsp;
              </span>
            )}
          </React.Fragment>
        ))}
      </h1>
    </header>
  );
});
