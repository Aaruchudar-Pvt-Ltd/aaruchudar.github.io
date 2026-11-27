import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { colontitleClasses, statsClasses as s } from '../styles/classNames';

interface StatColumn {
  label: string;
  value: number;
  count: number;
  colors: string[];
}

const STATS: StatColumn[] = [
  { label: 'Understand', value: 28, count: 14, colors: ['#ff4b3a', '#ff7a2a', '#f2c14e', '#46d0ea', '#8fd8f2'] },
  { label: 'Assess', value: 44, count: 20, colors: ['#7fd4f2', '#3ec4e6', '#67b4ff', '#b7e6f7'] },
  { label: 'Develop', value: 88, count: 32, colors: ['#f7a4e4', '#ff8ec8', '#f3b7dc', '#e7a0ee', '#ffc4ea'] },
  { label: 'Evolve', value: 28, count: 14, colors: ['#2f6dff', '#3d86ff', '#1d4ed8', '#7aa6ff', '#2450d4'] },
];

const BODY =
  'Point at the part of the mind you want to build, and the work gathers there. Understand, assess, develop, evolve. Some of it lands where you aimed. Some of it surprises you. Either way, it adds up into someone you were not last month.';

interface Ball {
  body: Matter.Body;
  color: string;
  radius: number;
}

function runPile(canvas: HTMLCanvasElement, columns: StatColumn[], reduced: boolean) {
  const { Engine, Runner, Bodies, Composite, Body, Events } = Matter;
  const engine = Engine.create({ gravity: { x: 0, y: reduced ? 0 : 1.35 } });
  const width = canvas.clientWidth || 1;
  const height = canvas.clientHeight || 1;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => undefined;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colW = width / columns.length;
  const walls = [
    Bodies.rectangle(width / 2, height + 28, width * 2, 56, { isStatic: true }),
    Bodies.rectangle(-24, height / 2, 48, height * 3, { isStatic: true }),
    Bodies.rectangle(width + 24, height / 2, 48, height * 3, { isStatic: true }),
  ];
  if (columns.length > 1) {
    for (let i = 1; i < columns.length; i += 1) {
      walls.push(Bodies.rectangle(i * colW, height / 2, 4, height * 2, { isStatic: true }));
    }
  }
  Composite.add(engine.world, walls);

  const balls: Ball[] = [];
  const queue: { x: number; color: string; radius: number }[] = [];
  columns.forEach((column, index) => {
    const center = (index + 0.5) * colW;
    for (let n = 0; n < column.count; n += 1) {
      const radius = 16 + Math.random() * 20 + (n % 5 === 0 ? 10 : 0);
      const reach = Math.max(6, colW / 2 - radius - 14);
      queue.push({
        x: center + (Math.random() - 0.5) * 2 * reach,
        color: column.colors[n % column.colors.length],
        radius,
      });
    }
  });

  const order: typeof queue = [];
  const buckets = columns.map(() => [] as typeof queue);
  queue.forEach((item, index) => {
    buckets[index % columns.length].push(item);
  });
  const longest = Math.max(...buckets.map((bucket) => bucket.length));
  for (let n = 0; n < longest; n += 1) {
    buckets.forEach((bucket) => {
      if (bucket[n]) order.push(bucket[n]);
    });
  }

  const spawn = (item: (typeof order)[number], y: number) => {
    const body = Bodies.circle(item.x, y, item.radius, {
      restitution: 0.18,
      friction: 0.35,
      frictionAir: 0.012,
      density: 0.002,
      isStatic: reduced,
    });
    balls.push({ body, color: item.color, radius: item.radius });
    Composite.add(engine.world, body);
  };

  if (reduced) {
    const rows = columns.map(() => 0);
    order.forEach((item) => {
      const index = Math.min(columns.length - 1, Math.floor(item.x / colW));
      const y = height - 24 - item.radius - rows[index];
      rows[index] += item.radius * 1.55;
      spawn(item, y);
    });
  }

  let next = 0;
  let spawnAt = 0;
  const pointer = { x: 0, y: 0, on: false };

  const onMove = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.on = pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
  };
  window.addEventListener('pointermove', onMove);

  Events.on(engine, 'beforeUpdate', () => {
    if (!reduced && next < order.length && engine.timing.timestamp >= spawnAt) {
      spawn(order[next], -30 - Math.random() * 40);
      next += 1;
      spawnAt = engine.timing.timestamp + 55;
    }
    if (!pointer.on) return;
    balls.forEach((ball) => {
      const dx = ball.body.position.x - pointer.x;
      const dy = ball.body.position.y - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < 110) {
        const push = ((110 - dist) / 110) * 0.0016;
        Body.applyForce(ball.body, ball.body.position, { x: (dx / dist) * push, y: (dy / dist) * push });
      }
    });
  });

  const runner = Runner.create();
  Runner.run(runner, engine);

  let frame = 0;
  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    balls.forEach((ball) => {
      const { x, y } = ball.body.position;
      ctx.beginPath();
      ctx.arc(x, y, ball.radius * 1.22, 0, Math.PI * 2);
      ctx.fillStyle = ball.color;
      ctx.fill();
    });
    frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove', onMove);
    Runner.stop(runner);
    Engine.clear(engine);
  };
}

export const StatsSimulation: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tileRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 769px)').matches);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 769px)');
    const onChange = () => setWide(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stops: Array<() => void> = [];
    if (wide && canvasRef.current) {
      const stop = runPile(canvasRef.current, STATS, reduced);
      if (stop) stops.push(stop);
    }
    if (!wide) {
      tileRefs.current.forEach((canvas, index) => {
        if (!canvas) return;
        const stop = runPile(canvas, [STATS[index]], reduced);
        if (stop) stops.push(stop);
      });
    }
    return () => stops.forEach((stop) => stop());
  }, [visible, wide]);

  return (
    <section
      id="principles"
      ref={sectionRef}
      className={`${s.stats} ${visible ? s.in : ''}`}
      aria-label="Four principles"
    >
      <div className={s.backdrop} />
      <svg className="stats-goo-def" aria-hidden="true">
        <filter id="stats-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 12 -5" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>

      <div className={`${colontitleClasses.colontitle} ${colontitleClasses.dark}`}>
        <span>Four principles</span>
        <span>Chapter 06</span>
      </div>

      <h2 className={s.head}>
        <span className={s.headMask}>
          <span className={s.headLine}>Every practice lands</span>
        </span>
        <span className={s.headMask}>
          <span className={s.headLine}>somewhere.</span>
        </span>
      </h2>
      <p className={s.body}>{BODY}</p>

      <canvas ref={canvasRef} className={`${s.canvas} stats-balls stats-balls-desktop`} />

      <div className={s.labels}>
        {STATS.map((stat, index) => (
          <div key={stat.label} className={s.label} style={{ left: `${4 + index * 24}%` }}>
            <span className={s.labelName}>{stat.label}</span>
            <span className={s.labelCount}>{stat.value}</span>
          </div>
        ))}
      </div>

      <div className={s.grid}>
        {STATS.map((stat, index) => (
          <div key={stat.label} className={s.tile}>
            <canvas
              className="stats-tile-canvas stats-balls"
              ref={(node) => {
                tileRefs.current[index] = node;
              }}
            />
            <div className={s.tileLabel}>
              <span className={s.tileName}>{stat.label}</span>
              <span className={s.tileCount}>{stat.value}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
