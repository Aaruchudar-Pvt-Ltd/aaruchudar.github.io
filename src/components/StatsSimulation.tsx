import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { statsClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

interface StatColumn {
  key: string;
  label: string;
  guild: string;
  color: string;
  pattern: string;
  value: number;
}

const STATS: StatColumn[] = [
  {
    key: 'CHA',
    label: 'Charisma',
    guild: 'The Wind Shifters',
    color: '#f5b945',
    pattern: '/patterns/stats-bg-char.webp',
    value: 88,
  },
  {
    key: 'STR',
    label: 'Strength',
    guild: 'The Temperers of Steel',
    color: '#ff6b4a',
    pattern: '/patterns/stats-bg-str.webp',
    value: 52,
  },
  {
    key: 'WIS',
    label: 'Wisdom',
    guild: 'The Keepers of Time',
    color: '#4ecb8a',
    pattern: '/patterns/stats-bg-wis.webp',
    value: 64,
  },
  {
    key: 'INT',
    label: 'Intellect',
    guild: 'The Brotherhood of Tale',
    color: '#5b8def',
    pattern: '/patterns/stats-bg-int.webp',
    value: 76,
  },
];

const SUBHEAD =
  "Point at the part of yourself you want to build, and the quests you take pile up there. Strength, intellect, charisma, wisdom. Some land exactly where you aimed. Some surprise you. Either way, it adds up into someone you weren't last month.";

export const StatsSimulation: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Matter.js 2D Physics Simulation for Falling Stat Tiles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { Engine, Render, Runner, Bodies, Composite, Events } = Matter;

    const engine = Engine.create({
      gravity: { x: 0, y: 1.1, scale: 0.001 },
    });

    const width = canvas.clientWidth || 1000;
    const height = 480;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Create 4 columns separated by walls
    const colWidth = width / 4;
    const walls: Matter.Body[] = [];

    // Floor
    walls.push(Bodies.rectangle(width / 2, height + 20, width * 2, 40, { isStatic: true }));

    // Column Dividers
    for (let i = 0; i <= 4; i++) {
      walls.push(Bodies.rectangle(i * colWidth, height / 2, 8, height, { isStatic: true }));
    }
    Composite.add(engine.world, walls);

    // Spawn tiles based on stat values
    const tiles: { body: Matter.Body; color: string; pattern: string }[] = [];
    const images: { [key: string]: HTMLImageElement } = {};

    STATS.forEach((stat) => {
      const img = new Image();
      img.src = stat.pattern;
      images[stat.pattern] = img;
    });

    STATS.forEach((stat, colIdx) => {
      const numTiles = Math.round(stat.value / 8);
      const colCenter = colIdx * colWidth + colWidth / 2;
      const tileW = colWidth * 0.72;
      const tileH = 26;

      for (let j = 0; j < numTiles; j++) {
        const body = Bodies.rectangle(
          colCenter + (Math.random() - 0.5) * 8,
          -j * 40 - 20,
          tileW,
          tileH,
          {
            chamfer: { radius: 6 },
            restitution: 0.25,
            friction: 0.8,
            density: 0.002,
          }
        );
        tiles.push({ body, color: stat.color, pattern: stat.pattern });
      }
    });

    Composite.add(
      engine.world,
      tiles.map((t) => t.body)
    );

    const runner = Runner.create();
    Runner.run(runner, engine);

    // Custom Canvas Render Loop
    let animId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw Tiles
      tiles.forEach((t) => {
        const { x, y } = t.body.position;
        const angle = t.body.angle;
        const w = colWidth * 0.72;
        const h = 26;

        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Tile body
        ctx.fillStyle = '#1c1a22';
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, 6);
        ctx.fill();

        // Glowing colored top border
        ctx.strokeStyle = t.color;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Pattern icon
        const img = images[t.pattern];
        if (img && img.complete) {
          ctx.drawImage(img, -w / 2 + 6, -h / 2 + 3, 20, 20);
        }

        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      Runner.stop(runner);
      Engine.clear(engine);
    };
  }, []);

  return (
    <section ref={containerRef} className="stats-section" style={{ padding: '96px 32px', background: '#000000', color: '#fff' }}>
      <ChapterPill label="About Stats" chapter="Chapter 06" tone="dark" />

      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'PP Pangaia, Georgia, serif', fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 300, textTransform: 'uppercase', margin: '24px 0 16px', lineHeight: 1.05 }}>
          EVERY QUEST LANDS SOMEWHERE.
        </h2>
        <p style={{ fontFamily: 'Switzer, sans-serif', fontSize: '16px', color: '#efe9f28c', maxWidth: '680px', margin: '0 auto 64px', lineHeight: 1.55 }}>
          {SUBHEAD}
        </p>

        {/* 4 Stat Columns Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
          {STATS.map((s) => (
            <div key={s.key} style={{ textAlign: 'center', borderBottom: `2px solid ${s.color}`, paddingBottom: '12px' }}>
              <p style={{ color: s.color, fontSize: '13px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '4px' }}>
                {s.label} ({s.value})
              </p>
              <p style={{ color: '#efe9f266', fontSize: '12px' }}>{s.guild}</p>
            </div>
          ))}
        </div>

        {/* 2D Physics Canvas */}
        <div style={{ position: 'relative', height: '480px', width: '100%', background: '#0a090e', borderRadius: '20px', overflow: 'hidden', border: '1px solid #ffffff15' }}>
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </section>
  );
};
