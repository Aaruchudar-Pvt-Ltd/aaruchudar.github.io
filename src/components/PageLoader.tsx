import React, { useEffect, useState } from 'react';

interface PageLoaderProps {
  onDone: () => void;
}

export const PageLoader: React.FC<PageLoaderProps> = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [isOpening, setIsOpening] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const startTime = performance.now();
    let animId = 0;
    let doneTimer = 0;

    const tick = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const target = Math.min(100, (elapsed / 1.1) * 100);
      current += (target - current) * 0.2;

      if (target >= 100 && current >= 99) {
        setProgress(100);
        setIsOpening(true);
        doneTimer = window.setTimeout(() => {
          setIsDone(true);
          onDone();
        }, 500);
        return;
      }

      setProgress(Math.round(current));
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animId);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  if (isDone) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: '#f2cdf8',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: isOpening ? 0 : 1,
        transition: 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: isOpening ? 'none' : 'auto',
      }}
      aria-hidden="true"
    >
      {/* 3D Book Cover Icon */}
      <div
        style={{
          width: '120px',
          height: '160px',
          background: '#ebd0f2',
          border: '2px solid #b87cc2',
          borderRadius: '12px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 16px 36px rgba(184, 124, 194, 0.25)',
          transform: isOpening
            ? 'rotateY(-165deg) scale(1.05)'
            : 'rotateY(0deg) scale(1)',
          transition: 'transform 0.9s cubic-bezier(0.32, 0.72, 0, 1)',
          transformOrigin: 'left center',
          marginBottom: '28px',
        }}
      >
        <img
          src="/Fav.png"
          alt=""
          width={512}
          height={512}
          style={{ width: '88px', height: '88px', objectFit: 'cover', borderRadius: '16px', marginBottom: '12px' }}
        />
        <span
          style={{
            fontFamily: '"PP Pangaia", Georgia, serif',
            fontSize: '13px',
            letterSpacing: '0.12em',
            color: '#6e3878',
            fontWeight: 400,
          }}
        >
          AARUCHUDAR
        </span>
      </div>

      {/* Percentage Counter */}
      <span
        style={{
          fontFamily: 'Switzer, sans-serif',
          fontSize: '14px',
          fontWeight: 600,
          letterSpacing: '0.04em',
          color: '#6e3878',
        }}
      >
        {progress}%
      </span>
    </div>
  );
};
