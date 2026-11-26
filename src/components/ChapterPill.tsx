import React from 'react';
import { colontitleClasses } from '../styles/classNames';

interface ChapterPillProps {
  label: string;
  chapter: string;
  tone?: 'dark' | 'light';
  className?: string;
  style?: React.CSSProperties;
}

export const ChapterPill: React.FC<ChapterPillProps> = ({
  label,
  chapter,
  tone = 'dark',
  className = '',
  style,
}) => {
  return (
    <div
      className={`${colontitleClasses.colontitle} ${
        tone === 'light' ? colontitleClasses.light : colontitleClasses.dark
      } ${className}`}
      style={{
        position: 'relative',
        top: 'auto',
        left: 'auto',
        right: 'auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto 36px',
        padding: '0 8px',
        zIndex: 5,
        pointerEvents: 'none',
        fontSize: '13px',
        fontWeight: 500,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: tone === 'light' ? '#000000' : '#ffffff',
        ...style,
      }}
      aria-hidden="true"
    >
      <span>{label}</span>
      <span className={colontitleClasses.right}>{chapter}</span>
    </div>
  );
};
