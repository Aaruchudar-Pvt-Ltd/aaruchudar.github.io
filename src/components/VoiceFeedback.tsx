import React, { useEffect, useRef } from 'react';
import { voiceClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

const COL_L_WORDS = ['Tell', 'future', 'self'];
const COL_R_WORDS = ['And', 'seekers', 'after'];

const BODY_L =
  "The quest fades by tomorrow. What you felt right after doing it doesn't. Say it out loud while it's fresh, thirty seconds or three minutes, and you've got it forever. It's how a thing you did becomes a thing you remember.";

const BODY_R =
  "Before you start, hear what other people said about this one. After you're done, leave yours for whoever gets it next. Same quest, a hundred different nights. Yours will be the best one.";

export const VoiceFeedback: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Procedural botanical vine garden canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.38;

      ctx.save();
      ctx.translate(cx, cy);

      // Draw golden botanical spirals around mic center
      for (let branch = 0; branch < 4; branch++) {
        const baseAngle = (branch * Math.PI) / 2 + Math.sin(time * 0.3) * 0.15;
        ctx.beginPath();
        ctx.strokeStyle = '#caa86ecc';
        ctx.lineWidth = 2.5;

        for (let t = 0; t < 60; t++) {
          const step = t / 60;
          const curR = r * (0.35 + step * 0.65);
          const angle = baseAngle + step * Math.PI * 1.8 + Math.sin(time + step * 5) * 0.1;
          const x = Math.cos(angle) * curR;
          const y = Math.sin(angle) * curR;

          if (t === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);

          // Draw leaves along the vine
          if (t % 8 === 0 && t > 10) {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle + Math.PI / 4);
            ctx.fillStyle = '#f0c4ff88';
            ctx.beginPath();
            ctx.ellipse(0, 0, 7, 3.5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
        ctx.stroke();
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className={voiceClasses.voice}>
      <ChapterPill
        label="About Voice Feedback"
        chapter="Chapter 04"
        tone="light"
      />

      {/* Head Row */}
      <div className={voiceClasses.headRow}>
        <div className={voiceClasses.colL} aria-hidden="true">
          {COL_L_WORDS.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
        <div className={voiceClasses.colR} aria-hidden="true">
          {COL_R_WORDS.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      </div>

      {/* Phone Stage Mockup with Botanical Vine Garden */}
      <div className={voiceClasses.phoneStage}>
        <div className={voiceClasses.modal}>
          <div className={voiceClasses.handle} />

          <h3 className={voiceClasses.mHead}>What was that like?</h3>
          <p className={voiceClasses.mSub}>
            Leave a voice for yourself and for others
          </p>

          <div className={voiceClasses.stage}>
            <canvas
              ref={canvasRef}
              className={voiceClasses.garden}
              width={320}
              height={320}
            />

            <div className={voiceClasses.mic}>
              <span className={voiceClasses.micGlyph}>🎙️</span>
            </div>
          </div>

          <p className={voiceClasses.mCaption}>
            You can make it longer, right?
          </p>

          <div className={voiceClasses.pills}>
            <span className={voiceClasses.pill}>Easy</span>
            <span className={voiceClasses.pill}>Medium</span>
            <span className={voiceClasses.pill}>Hard</span>
          </div>
        </div>
      </div>

      {/* Bottom Narrative Body */}
      <div className={voiceClasses.bodyRow}>
        <div className={voiceClasses.bodyL}>
          <p>{BODY_L}</p>
        </div>
        <div className={voiceClasses.bodyR}>
          <p>{BODY_R}</p>
        </div>
      </div>
    </section>
  );
};
