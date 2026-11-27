import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { colontitleClasses, totemClasses as t } from '../styles/classNames';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface MindView {
  slug: string;
  pill: string;
  back: string;
  front: string;
  blurb: string;
  pitch: string;
}

const VIEWS: MindView[] = [
  {
    slug: 'assess',
    pill: 'Assess',
    back: 'Assess',
    front: 'the mind',
    blurb: 'See how you think, remember, and decide.',
    pitch: 'You pick one when you start. It stays with you, and it deepens as you do. Pick the one you are ready to understand.',
  },
  {
    slug: 'practice',
    pill: 'Practice',
    back: 'Practice',
    front: 'the work',
    blurb: 'Turn a finding into something you can repeat.',
    pitch: 'Insight only matters if it becomes a habit. Short practices train focus, memory, and the way you decide.',
  },
  {
    slug: 'insight',
    pill: 'Insight',
    back: 'Insight',
    front: 'the view',
    blurb: 'Focus, memory, and decision, held in one view.',
    pitch: 'A clear picture of performance, without reducing the mind to a single score.',
  },
  {
    slug: 'growth',
    pill: 'Growth',
    back: 'Growth',
    front: 'for life',
    blurb: 'A picture of the mind that keeps up with life.',
    pitch: 'The same mind, seen again as the years change what you ask of it.',
  },
];

export const TotemShowcase: React.FC = () => {
  const holdRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const active = VIEWS[activeIdx];

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
    camera.position.set(0.15, 0.02, 5.4);

    const group = new THREE.Group();
    scene.add(group);

    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.72, 40),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0.05, -1.15, -0.2);
    shadow.scale.set(1.2, 1, 0.42);
    scene.add(shadow);

    const geoHolders: THREE.BufferGeometry[] = [shadow.geometry];
    const materials: THREE.Material[] = [shadow.material as THREE.Material];
    let disposed = false;

    const texture = new THREE.TextureLoader().load('/brains/totem.png?v=2', (tex) => {
      if (disposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      const aspect = tex.image.width / tex.image.height;
      const height = 2.15;
      const geo = new THREE.PlaneGeometry(height * aspect, height);
      geoHolders.push(geo);
      for (let i = 0; i < 16; i += 1) {
        const front = i === 15;
        const mat = new THREE.MeshBasicMaterial({
          map: tex,
          transparent: true,
          depthWrite: false,
          opacity: front ? 1 : 0.2,
          color: front ? 0xffffff : 0xd9a49a,
          side: THREE.DoubleSide,
        });
        materials.push(mat);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.z = (i - 15) * 0.014;
        if (!front) mesh.scale.setScalar(0.992);
        group.add(mesh);
      }
    });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetY = 0.28;
    let targetX = 0.06;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const resize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.position.z = w < 760 ? 3.55 : 5.4;
      camera.position.x = w < 760 ? 0 : 0.15;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    const onDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging) return;
      targetY += (event.clientX - lastX) * 0.005;
      targetX += (event.clientY - lastY) * 0.003;
      lastX = event.clientX;
      lastY = event.clientY;
      targetY = Math.max(-0.65, Math.min(0.75, targetY));
      targetX = Math.max(-0.32, Math.min(0.32, targetX));
    };
    const onUp = () => {
      dragging = false;
    };
    stage.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const clock = new THREE.Clock();
    let frame = 0;
    const tick = () => {
      const time = clock.getElapsedTime();
      if (!dragging && !reduced) {
        targetY += (0.28 + Math.sin(time * 0.45) * 0.14 - targetY) * 0.012;
        targetX += (0.06 + Math.sin(time * 0.33) * 0.04 - targetX) * 0.012;
      }
      group.rotation.y += (targetY - group.rotation.y) * 0.08;
      group.rotation.x += (targetX - group.rotation.x) * 0.08;
      group.position.y = reduced ? 0 : Math.sin(time * 0.7) * 0.035;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      stage.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      geoHolders.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  const next = () => setActiveIdx((index) => (index + 1) % VIEWS.length);

  useGSAP(() => {
    const section = sectionRef.current;
    const nextSection = document.getElementById('principles');
    if (!section || !nextSection) return;

    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(section, {
        scale: 0.86,
        opacity: 0,
        borderRadius: 32,
        ease: 'none',
        scrollTrigger: {
          trigger: nextSection,
          start: 'top bottom',
          end: 'top top',
          scrub: true,
        },
      });
    });

    return () => motion.revert();
  }, { scope: holdRef });

  return (
    <div className="ch5-hold" ref={holdRef}>
    <section id="products" ref={sectionRef} className={t.totem} aria-label="Ri-Aura">
      <div className={t.backdrop} />

      <div className={`${colontitleClasses.colontitle} ${colontitleClasses.dark}`}>
        <span>Ri-Aura</span>
        <span>Chapter 05</span>
      </div>

      <div className={t.topbar}>
        <p className={t.oneLiner} key={active.slug}>
          {active.blurb}
        </p>
        <div className={t.number} aria-hidden="true">
          <span className={t.paren}>(</span>
          <span className={t.digit} key={activeIdx}>
            {activeIdx + 1}
          </span>
          <span className={t.paren}>)</span>
        </div>
      </div>

      <div className={t.nameBack} aria-hidden="true" key={`${active.slug}-back`}>
        <span className={t.wordMask}>
          <span className={t.word}>{active.back}</span>
        </span>
      </div>

      <div ref={stageRef} className={`${t.stage} totem-stage`}>
        <canvas ref={canvasRef} className="totem-brain" />
      </div>

      <div className={t.scrim} />

      <h2 className={t.nameFront} key={`${active.slug}-front`}>
        <span className="visually-hidden">{`${active.back} ${active.front}`}</span>
        <span aria-hidden="true">
          {active.front.split(' ').map((word) => (
            <span className={t.wordMask} key={word}>
              <span className={t.word}>{word}</span>
            </span>
          ))}
        </span>
      </h2>

      <div className={t.divider} />

      <div className={t.bottom}>
        <h3 className={t.title}>
          <span className={t.titleLine}>Understand</span>
          <span className={t.titleLine}>your mind.</span>
        </h3>

        <div className={t.selector}>
          <button type="button" className="totem-next" onClick={next} aria-label="Next view">
            <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className={t.pitch}>{active.pitch}</p>
          <div className={t.pills} role="tablist" aria-label="Ri-Aura">
            {VIEWS.map((view, index) => (
              <button
                key={view.slug}
                type="button"
                role="tab"
                aria-selected={index === activeIdx}
                className={`${t.pill} ${index === activeIdx ? t.pillOn : ''}`}
                onClick={() => setActiveIdx(index)}
              >
                {view.pill}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
};
