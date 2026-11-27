import React, { useEffect, useRef } from 'react';
import { homeClasses } from '../styles/classNames';

interface HeroProps {
  onScrollToWaitlist: () => void;
  scrollProgress: number;
}

const HEADLINE_TEXT = 'The future is changing.';
const HEADLINE_LABEL =
  'The future is changing. Understanding the human mind matters more than ever.';

export const Hero: React.FC<HeroProps> = ({
  onScrollToWaitlist,
  scrollProgress,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      video.pause();
      return;
    }

    const play = () => {
      video.play().catch(() => {});
    };
    if (video.readyState >= 2) play();
    else video.addEventListener('canplay', play, { once: true });

    return () => video.removeEventListener('canplay', play);
  }, []);

  const heroStyle: React.CSSProperties = {
    transform: `translate3d(0, ${-scrollProgress * 120}px, 0) scale(${Math.max(
      0.65,
      1 - scrollProgress * 0.45
    )})`,
    opacity: Math.max(0, 1 - scrollProgress * 1.5),
  };

  let letterIndex = 0;

  return (
    <header className={homeClasses.hero} id="top" style={heroStyle}>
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
        {HEADLINE_TEXT.split(' ').flatMap((word, wordIdx, wordsArr) => {
          const wordElement = (
            <span className={homeClasses.word} key={`w${wordIdx}`}>
              {[...word].map((char, charIdx) => {
                const currentDelay = letterIndex++ * 0.045;
                return (
                  <span
                    className={homeClasses.letter}
                    style={{ animationDelay: `${currentDelay}s` }}
                    key={charIdx}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
          );

          return wordIdx < wordsArr.length - 1
            ? [
                wordElement,
                <span className={homeClasses.space} aria-hidden="true" key={`s${wordIdx}`}>
                  &nbsp;
                </span>,
              ]
            : [wordElement];
        })}
      </h1>
    </header>
  );
};
