import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LEAD =
  'Human intelligence is more than a single score. It is how we understand, learn, and meet the world.';
const PARA =
  'Aaruchudar brings neuroscience, cognitive research, and technology together to explore that potential, and to support it across a lifetime.';

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

function QuestCard({ compact = false }: { compact?: boolean }) {
  return (
    <article className={compact ? 'acc-qcard acc-qcard-sm' : 'acc-qcard'}>
      <span className="acc-qshield" aria-hidden="true" />
      <p className="acc-qguild">Understand</p>
      <h3>Look at how you think, without reducing it to a number.</h3>
      <p>A clear read of focus, memory, and the way you decide.</p>
    </article>
  );
}

function Crest() {
  return (
    <svg className="acc-crest" viewBox="0 0 74 74" aria-hidden="true">
      <defs>
        <pattern id="acc-crest-pat" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#f2c14e" />
          <rect width="6" height="6" fill="#e23b2f" />
          <rect x="6" y="6" width="6" height="6" fill="#e23b2f" />
        </pattern>
      </defs>
      <path
        d="M0 2C0 0.9 0.9 0 2 0H72C73.1 0 74 0.9 74 2V56.3C74 61.3 70.5 65.8 65.6 67L39.6 73.4C37.9 73.8 36.1 73.8 34.4 73.4L8.4 67C3.5 65.8 0 61.3 0 56.3V2Z"
        fill="url(#acc-crest-pat)"
      />
      <path
        d="M37 16l8 5v8c0 7-4.2 12.4-8 14.6-3.8-2.2-8-7.6-8-14.6v-8l8-5z"
        fill="#7a1c16"
      />
      <path d="M37 22v16" stroke="#f6d56a" strokeWidth="2" />
      <path d="M31 28h12" stroke="#f6d56a" strokeWidth="2" />
    </svg>
  );
}

export const Section04Timer: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stickyRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const circleRef = useRef<SVGCircleElement | null>(null);
  const displaceRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const inkedRef = useRef<HTMLDivElement | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(47 * 3600 + 59 * 60 + 33);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 48 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  useGSAP(
    () => {
      const section = sectionRef.current;
      const sticky = stickyRef.current;
      const svg = svgRef.current;
      const circle = circleRef.current;
      const displace = displaceRef.current;
      const inked = inkedRef.current;
      if (!section || !sticky || !svg || !circle || !displace || !inked) return;

      let width = 0;
      let height = 0;

      const measure = () => {
        width = sticky.clientWidth;
        height = sticky.clientHeight;
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      };

      const paint = (progress: number) => {
        const ink = clamp01((progress - 0.05) / 0.4);
        const flip = clamp01((progress - 0.08) / 0.34);
        const card = 1 - clamp01((progress - 0.46) / 0.14);
        const phone = clamp01((progress - 0.5) / 0.2);
        const headline = clamp01((progress - 0.58) / 0.2);
        const copy = clamp01((progress - 0.7) / 0.16);

        sticky.style.setProperty('--flip', flip.toFixed(4));
        sticky.style.setProperty('--card', card.toFixed(4));
        sticky.style.setProperty('--phone', phone.toFixed(4));
        sticky.style.setProperty('--hl', headline.toFixed(4));
        sticky.style.setProperty('--copy', copy.toFixed(4));

        if (!width) measure();
        const cx = width / 2;
        const cy = height * 0.46;
        const cover = Math.hypot(cx, Math.max(cy, height - cy)) * 1.08;
        const radius = ink * cover;
        circle.setAttribute('cx', String(cx));
        circle.setAttribute('cy', String(cy));
        circle.setAttribute('r', String(radius));
        displace.setAttribute('scale', ink > 0.94 ? '0' : String(28 + (1 - ink) * 36));
        inked.style.clipPath =
          ink >= 0.98 ? 'none' : `circle(${Math.max(0, radius * 0.9)}px at ${cx}px ${cy}px)`;
      };

      measure();
      paint(0);

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: reduce)', () => {
        paint(1);
      });
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          onRefresh: (self) => {
            measure();
            paint(self.progress);
          },
          onUpdate: (self) => paint(self.progress),
        });
      });

      window.addEventListener('resize', measure);
      return () => {
        window.removeEventListener('resize', measure);
        mm.revert();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section className="acc" id="approach" ref={sectionRef}>
      <div className="acc-sticky" ref={stickyRef}>
        <svg className="acc-ink" ref={svgRef} aria-hidden="true">
          <defs>
            <radialGradient id="acc-grad" cx="50%" cy="46%" r="68%">
              <stop offset="0%" stopColor="#ffe9ff" />
              <stop offset="48%" stopColor="#f4c4f6" />
              <stop offset="100%" stopColor="#e3b0ec" />
            </radialGradient>
            <filter id="acc-tear" x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.008"
                numOctaves="3"
                seed="4"
                result="noise"
              />
              <feDisplacementMap
                ref={displaceRef}
                in="SourceGraphic"
                in2="noise"
                scale="48"
              />
            </filter>
          </defs>
          <circle ref={circleRef} fill="url(#acc-grad)" filter="url(#acc-tear)" />
        </svg>

        <div className="acc-inked" ref={inkedRef}>
          <div className="acc-labels" aria-hidden="true">
            <span>Our approach</span>
            <span>Chapter 02</span>
          </div>

          <h2 className="acc-head">
            <span className="acc-line">Beyond a score.</span>
            <span className="acc-line acc-line-2">Towards growth.</span>
          </h2>

          <div className="acc-clock" aria-label={`${hours}:${minutes}:${seconds}`}>
            <span>{hours}</span>
            <span className="acc-colon">:</span>
            <span>{minutes}</span>
            <span className="acc-colon">:</span>
            <span>{seconds}</span>
          </div>

          <div className="acc-phone">
            <img src="/accept-phone.webp" alt="" width={643} height={1306} />
            <div className="acc-phone-card">
              <QuestCard compact />
            </div>
          </div>

          <div className="acc-foot">
            <p className="acc-lead">{LEAD}</p>
            <p className="acc-para">{PARA}</p>
          </div>
        </div>

        <div className="acc-flip-slot">
          <div className="acc-flipper">
            <div className="acc-face acc-front">
              <QuestCard />
            </div>
            <div className="acc-face acc-back">
              <Crest />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
