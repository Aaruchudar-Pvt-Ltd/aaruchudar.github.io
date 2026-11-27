import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { voiceClasses } from '../styles/classNames';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const COL_L_WORDS = ['Smarter', 'humans', 'first'];
const COL_R_WORDS = ['Not', 'just', 'machines'];

const BODY_L =
  'Technology is changing how we live and work. The mind deserves the same investment. Aaruchudar began from that belief.';

const BODY_R =
  'Every person can learn, adapt, and evolve. Through neuroscience and technology, we build ways to understand and develop human intelligence.';

export const VoiceFeedback: React.FC = () => {
  const holdRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useGSAP(
    () => {
      const hold = holdRef.current;
      const section = sectionRef.current;
      if (!hold || !section) return;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(section, { '--vreveal': 1, '--vsheet': 0 });
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          section,
          { '--vreveal': 0, '--vsheet': 1 },
          {
            '--vreveal': 1,
            '--vsheet': 0,
            ease: 'none',
            scrollTrigger: {
              trigger: hold,
              start: 'top 80%',
              end: 'top 20%',
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: holdRef }
  );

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
    <div className="ch4-hold" ref={holdRef}>
    <section id="founder" className={voiceClasses.voice} ref={sectionRef}>
      <div className="ch4-labels" aria-hidden="true">
        <span>Our founder</span>
        <span>Chapter 04</span>
      </div>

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

      <div className="ch4-phone">
        <img src="/accept-phone.webp" alt="" width={643} height={1306} />
        <div className="ch4-sheet">
        <div className={voiceClasses.modal}>
          <div className={voiceClasses.handle} />

          <h3 className={voiceClasses.mHead}>Aashika Nethaji</h3>
          <p className={voiceClasses.mSub}>
            Founder & CEO, Aaruchudar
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
            A belief in what humanity can become.
          </p>

          <div className={voiceClasses.pills}>
            <span className={voiceClasses.pill}>Mind</span>
            <span className={voiceClasses.pill}>Research</span>
            <span className={voiceClasses.pill}>Potential</span>
          </div>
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
    </div>
  );
};
