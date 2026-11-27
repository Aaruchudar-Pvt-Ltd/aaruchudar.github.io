import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { homeClasses } from '../styles/classNames';

interface HeroProps {
  onScrollToTop: () => void;
  onScrollToWaitlist: () => void;
  scrollProgress: number;
}

const HEADLINE_TEXT = 'Unlock the mind';
const HEADLINE_LABEL = "Intelligence is our greatest potential. Let's unlock it.";

const QUESTS = [
  {
    guild: 'Understand',
    prompt: 'Explore how attention, memory, and reason fit together.',
    body: 'The mind is more than one score. Start by seeing its parts.',
    plus: '+4',
  },
  {
    guild: 'Assess',
    prompt: 'Look at how you think, without reducing it to a number.',
    body: 'A clear read of focus, memory, and the way you decide.',
    plus: '+6',
  },
  {
    guild: 'Develop',
    prompt: 'Practice the abilities you want to keep.',
    body: 'Short activities for focus, memory, and problem-solving.',
    plus: '+8',
  },
  {
    guild: 'Ri-Aura',
    prompt: 'Understand your mind. Explore your potential.',
    body: 'Assessment, activity, and insight in one experience.',
    plus: '+12',
  },
  {
    guild: 'Lumivex',
    prompt: 'A new perspective on human intelligence.',
    body: 'Research and technology, pointed at human potential.',
    plus: '+5',
  },
  {
    guild: 'Evolve',
    prompt: 'Intelligence changes across a lifetime. So can you.',
    body: 'Growth does not stop when school does.',
    plus: '+9',
  },
  {
    guild: 'Focus',
    prompt: 'Notice where your attention goes, then bring it back.',
    body: 'One clear stretch of attention is the start of the work.',
    plus: '+3',
  },
  {
    guild: 'Remember',
    prompt: 'Keep what you learn long enough for it to matter.',
    body: 'Memory is how a moment becomes something you can use.',
    plus: '+7',
  },
];

const VISIBLE = 18;
const CENTER = 9;
const ANGLE_STEP = 0.65;
const RADIUS = 2.6;
const SQUISH = 0.7;
const GAP_X = -0.05;
const GAP_Y = 0.4;
const EDGE_TWIST = -0.06;
const CARD_SCALE = 0.65;
const AUTO_SPEED = 0.15;
const MOUSE_TILT = 0.12;
const MAGNET = 0.1;
const CARD_W = 345;
const CARD_H = 490;
const WORLD_W = 2.4;
const WORLD_H = (CARD_H / CARD_W) * WORLD_W;

const FONT = `-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif`;

function makeTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 6
) {
  const words = text.split(' ');
  let line = '';
  let lines = 0;
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
      lines += 1;
      line = word;
      if (lines >= maxLines) return y;
    } else {
      line = next;
    }
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y);
  return y + lineHeight;
}

function drawFront(quest: (typeof QUESTS)[number], index: number) {
  const scale = 2;
  const canvas = document.createElement('canvas');
  canvas.width = CARD_W * scale;
  canvas.height = CARD_H * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);
  ctx.beginPath();
  ctx.roundRect(0, 0, CARD_W, CARD_H, 20);
  ctx.fillStyle = '#efefef';
  ctx.fill();
  ctx.clip();

  const hues = ['#e23b2f', '#2f6fe2', '#1f9d6a', '#c9a24a', '#7a4ea3'];
  ctx.fillStyle = hues[index % hues.length];
  ctx.beginPath();
  ctx.moveTo(16, 24);
  ctx.lineTo(72, 24);
  ctx.lineTo(72, 58);
  ctx.quadraticCurveTo(72, 86, 44, 92);
  ctx.quadraticCurveTo(16, 86, 16, 58);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#838383';
  ctx.font = `400 16px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(quest.guild, 16, 118);

  ctx.fillStyle = '#111';
  ctx.font = `700 32px ${FONT}`;
  const after = wrapText(ctx, quest.prompt, 16, 158, CARD_W - 32, 34, 5);

  ctx.fillStyle = '#464646';
  ctx.font = `400 16px ${FONT}`;
  wrapText(ctx, quest.body, 16, after + 10, CARD_W - 32, 21, 3);

  const chipY = CARD_H - 86;
  ctx.font = `500 14px ${FONT}`;
  ctx.textBaseline = 'middle';
  let chipX = 16;
  ['0:18', '0:18', '0:18'].forEach((label, chip) => {
    const width = 40 + ctx.measureText(label).width + 8;
    ctx.beginPath();
    ctx.roundRect(chipX, chipY, width, 40, 20);
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(chipX + 20, chipY + 20, 12, 0, Math.PI * 2);
    ctx.fillStyle = hues[(index + chip) % hues.length];
    ctx.fill();
    ctx.fillStyle = '#838383';
    ctx.textAlign = 'left';
    ctx.fillText(label, chipX + 36, chipY + 21);
    chipX += width + 6;
  });
  const plusW = ctx.measureText(quest.plus).width + 22;
  ctx.beginPath();
  ctx.roundRect(chipX, chipY, plusW, 40, 20);
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.fill();
  ctx.fillStyle = '#838383';
  ctx.fillText(quest.plus, chipX + 11, chipY + 21);

  ctx.fillStyle = '#f2f2f2';
  ctx.fillRect(0, CARD_H - 38, CARD_W, 38);
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.moveTo(0, CARD_H - 38);
  ctx.lineTo(CARD_W, CARD_H - 38);
  ctx.stroke();
  ctx.fillStyle = '#838383';
  ctx.font = `400 12px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('A clearer mind starts with one small step.', CARD_W / 2, CARD_H - 19);

  return makeTexture(canvas);
}

function paintBack(kind: number, ctx: CanvasRenderingContext2D) {
  const w = CARD_W;
  const h = CARD_H;
  if (kind === 0) {
    const size = 46;
    for (let y = 0; y < h; y += size) {
      for (let x = 0; x < w; x += size) {
        ctx.fillStyle = (x / size + y / size) % 2 === 0 ? '#f2c14e' : '#1a1a1a';
        ctx.fillRect(x, y, size, size);
      }
    }
  } else if (kind === 1) {
    ctx.fillStyle = '#2f6fe2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#8fd0ff';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(w / 2, 300 + i * 36, 120, 16, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f4f7fb';
    ctx.beginPath();
    ctx.moveTo(70, 250);
    ctx.lineTo(w / 2, 70);
    ctx.lineTo(w - 70, 250);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(40, 240, w - 80, 36);
  } else if (kind === 2) {
    ctx.fillStyle = '#d7b4e2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#6b4a86';
    ctx.fillRect(w / 2 - 16, 250, 32, 180);
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(w / 2, 150 + (i % 2) * 28, 54 + (i % 3) * 10, 0, Math.PI * 2);
      ctx.arc(w / 2 - 50 + (i % 3) * 50, 120 + i * 18, 36, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 3) {
    const size = 42;
    for (let y = 0; y < h; y += size) {
      for (let x = 0; x < w; x += size) {
        ctx.fillStyle = (x / size + y / size) % 2 === 0 ? '#e23d2b' : '#f0b429';
        ctx.beginPath();
        ctx.roundRect(x + 4, y + 4, size - 8, size - 8, 8);
        ctx.fill();
      }
    }
  } else {
    ctx.fillStyle = '#f3d27a';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5c4634';
    for (let y = 20; y < h; y += 70) {
      for (let x = 16; x < w; x += 78) {
        ctx.beginPath();
        ctx.arc(x + 28, y + 28, 24, Math.PI, 0);
        ctx.fill();
      }
    }
  }
}

function drawBacks() {
  return Array.from({ length: 5 }, (_, kind) => {
    const scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = CARD_W * scale;
    canvas.height = CARD_H * scale;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.roundRect(0, 0, CARD_W, CARD_H, 20);
    ctx.clip();
    paintBack(kind, ctx);
    return makeTexture(canvas);
  });
}

export const Hero: React.FC<HeroProps> = ({
  onScrollToTop,
  onScrollToWaitlist,
  scrollProgress,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    const camZ = RADIUS * SQUISH + 6.5;
    camera.position.set(0, 0.15, camZ);
    camera.lookAt(0, -0.05, 0);

    const rig = new THREE.Group();
    scene.add(rig);

    const geometry = new THREE.PlaneGeometry(WORLD_W, WORLD_H, 1, 1);
    const backs = drawBacks();
    const fronts = QUESTS.map((quest, index) => drawFront(quest, index));
    const textures = [...fronts, ...backs];

    const cards = Array.from({ length: VISIBLE }, (_, slot) => {
      const questIndex = slot % QUESTS.length;
      const frontMat = new THREE.MeshBasicMaterial({
        map: fronts[questIndex],
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
      });
      const backMat = new THREE.MeshBasicMaterial({
        map: backs[questIndex % backs.length],
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
      });
      const front = new THREE.Mesh(geometry, frontMat);
      const back = new THREE.Mesh(geometry, backMat);
      back.rotation.y = Math.PI;
      const group = new THREE.Group();
      group.add(front, back);
      rig.add(group);
      return { group, frontMat, backMat };
    });

    const pointer = { x: 0, y: 0 };
    const tilt = { x: 0, z: 0 };
    let spin = 0;
    let last = performance.now();

    const onPointer = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer);

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    let frame = 0;
    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduce) spin += AUTO_SPEED * dt;

      tilt.x += (-pointer.y * MOUSE_TILT - tilt.x) * Math.min(1, dt * 4);
      tilt.z += (pointer.x * MOUSE_TILT - tilt.z) * Math.min(1, dt * 4);
      rig.rotation.x = tilt.x;
      rig.rotation.z = -tilt.z;

      const halfH = Math.tan((38 * Math.PI) / 180 / 2) * camZ;
      const halfW = halfH * camera.aspect;
      const mouseX = pointer.x * halfW;
      const mouseY = pointer.y * halfH;
      const base = Math.round(spin);

      cards.forEach((card, slot) => {
        const index = base - CENTER + slot;
        const n = index - spin;
        const angle = n * ANGLE_STEP;
        let x = RADIUS * Math.sin(angle) + n * GAP_X;
        let y = n * GAP_Y;
        const z = RADIUS * SQUISH * Math.cos(angle);
        const dx = mouseX - x;
        const dy = mouseY - y;
        const pull = MAGNET * Math.exp(-(dx * dx + dy * dy) / 9);
        x += dx * pull;
        y += dy * pull;

        card.group.position.set(x, y, z);
        card.group.rotation.set(0, angle, -Math.sin(angle) * EDGE_TWIST);
        card.group.scale.setScalar(CARD_SCALE);
        card.group.renderOrder = Math.round(z * 100);

        const questIndex = ((index % QUESTS.length) + QUESTS.length) % QUESTS.length;
        const frontMap = fronts[questIndex];
        const backMap = backs[questIndex % backs.length];
        if (card.frontMat.map !== frontMap) card.frontMat.map = frontMap;
        if (card.backMat.map !== backMap) card.backMat.map = backMap;
        const dim = Math.max(0.55, 0.5 + 0.5 * Math.cos(angle));
        card.frontMat.color.setScalar(dim);
        card.backMat.color.setScalar(Math.max(dim, 0.75));
      });

      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', resize);
      geometry.dispose();
      textures.forEach((texture) => texture.dispose());
      cards.forEach((card) => {
        card.frontMat.dispose();
        card.backMat.dispose();
      });
      renderer.dispose();
    };
  }, []);

  // Parallax and scale on scroll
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
      {/* Background Scrim & Atmospheric Blurs */}
      <div className={homeClasses.scrim} aria-hidden="true">
        <div className={`${homeClasses.blur} ${homeClasses.b1}`} />
        <div className={`${homeClasses.blur} ${homeClasses.b2}`} />
        <div className={homeClasses.grad} />
      </div>

      {/* Top Navigation */}
      <nav className={homeClasses.nav}>
        <button
          className={homeClasses.logoBtn}
          onClick={onScrollToTop}
          aria-label="Aaruchudar — back to top"
        >
          <img
            className={homeClasses.logo}
            src="/logo.png"
            alt="Aaruchudar"
            width={520}
            height={581}
            style={{ height: '48px', width: 'auto' }}
          />
        </button>

        <p className={homeClasses.tagline}>
          Neuroscience, research, and technology, brought together to develop human intelligence.
        </p>

        <button className={homeClasses.cta} onClick={onScrollToWaitlist}>
          Our Vision
        </button>
      </nav>

      {/* 3D Quest Cards Canvas */}
      <div className={homeClasses.scene}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Staggered Letter Entrance Headline */}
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
