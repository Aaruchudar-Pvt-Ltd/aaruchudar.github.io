import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { totemClasses } from '../styles/classNames';
import { ChapterPill } from './ChapterPill';

interface TotemData {
  slug: string;
  name: string;
  epithet: string;
  description: string;
  model: string;
  rotY: number;
}

const TOTEMS: TotemData[] = [
  {
    slug: 'duck',
    name: 'Duck',
    epithet: 'The Knight',
    description: 'Took an oath nobody asked for. Honor in full armor, waddling in anyway.',
    model: '/3d/duck-web.glb',
    rotY: 0,
  },
  {
    slug: 'cat',
    name: 'Cat',
    epithet: 'The Witcher',
    description: 'Two swords, zero interest in your problems. Will save you, won\'t be nice about it.',
    model: '/3d/cat-web.glb',
    rotY: -Math.PI / 2,
  },
  {
    slug: 'bear',
    name: 'Bear',
    epithet: 'The Bard',
    description: 'Big, loud, good with a crowd. Hugs and ballads.',
    model: '/3d/bear-web.glb',
    rotY: -Math.PI / 2,
  },
  {
    slug: 'rat',
    name: 'Rat',
    epithet: 'The Paladin',
    description: 'Holy warrior. Lives in the walls. Faith bigger than he is.',
    model: '/3d/rat-web.glb',
    rotY: -Math.PI / 2,
  },
  {
    slug: 'frog',
    name: 'Frog',
    epithet: 'The Mage',
    description: 'Read every book twice. Casts spells, forgets where he left his hat.',
    model: '/3d/frog-web.glb',
    rotY: -Math.PI / 2,
  },
  {
    slug: 'penguin',
    name: 'Penguin',
    epithet: 'The Thief',
    description: 'Looks like he\'s wearing a tux for a reason. Steals first, apologizes never.',
    model: '/3d/penguin-web.glb',
    rotY: -Math.PI / 2,
  },
];

export const TotemShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const currentModelRef = useRef<THREE.Group | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  const activeTotem = TOTEMS[activeIdx];

  // Three.js 3D GLTF Stage with Meshopt Compression Support
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(36, canvas.clientWidth / canvas.clientHeight, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    // Environment map generated on-the-fly
    const envCanvas = document.createElement('canvas');
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ctx = envCanvas.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#23252b');
    grad.addColorStop(0.5, '#0d0e10');
    grad.addColorStop(1, '#050506');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    const rad1 = ctx.createRadialGradient(180, 75, 5, 180, 75, 150);
    rad1.addColorStop(0, '#fff5e2');
    rad1.addColorStop(0.45, '#caa86e');
    rad1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad1;
    ctx.fillRect(0, 0, 512, 256);

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;
    scene.environment = envTexture;

    // Lights
    const amb = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(amb);

    const keyLight = new THREE.PointLight(0xffffff, 20, 10);
    keyLight.position.set(2.29, -0.29, 1.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x9fb6ff, 24, 10);
    rimLight.position.set(-1.8, 0.2, -1.2);
    scene.add(rimLight);

    // Resize
    const handleResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animId: number;
    let time = 0;

    const animate = () => {
      time += 0.015;
      if (currentModelRef.current) {
        currentModelRef.current.rotation.y += 0.008;
        currentModelRef.current.position.y = Math.sin(time) * 0.04 - 0.15;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      envTexture.dispose();
    };
  }, []);

  // Load Model with setMeshoptDecoder whenever activeIdx changes
  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const loader = new GLTFLoader();
    loader.setMeshoptDecoder(MeshoptDecoder);

    loader.load(
      activeTotem.model,
      (gltf) => {
        if (currentModelRef.current) {
          scene.remove(currentModelRef.current);
        }

        const model = gltf.scene;
        // Normalize size and center
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2.4 / (maxDim || 1);
        model.scale.setScalar(scale);

        box.setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        model.position.sub(center);
        model.position.y -= 0.15;
        model.rotation.y = activeTotem.rotY;

        scene.add(model);
        currentModelRef.current = model;
      },
      undefined,
      (err) => console.error('Failed to load 3D model:', err)
    );
  }, [activeIdx, activeTotem]);

  return (
    <section className={totemClasses.totem} style={{ position: 'relative', overflow: 'hidden' }}>
      <ChapterPill label="About Totems" chapter="Chapter 05" tone="dark" />

      {/* 3D Canvas Stage with pointerEvents none so tabs are not occluded */}
      <div className={totemClasses.stage} style={{ pointerEvents: 'none' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      {/* Top Title & Headline */}
      <div className={totemClasses.topbar}>
        <h2 className={totemClasses.title}>SIX TOTEMS. ONE'S YOURS.</h2>
        <p className={totemClasses.oneLiner}>
          A companion that tracks what you build out in the world.
        </p>
      </div>

      {/* Totem Details & Interactive Tab Controls */}
      <div className={totemClasses.bottom} style={{ position: 'relative', zIndex: 30, pointerEvents: 'auto' }}>
        <div className={totemClasses.selector}>
          <div className={totemClasses.number}>
            <span className={totemClasses.paren}>(</span>
            <span className={totemClasses.digit}>{activeIdx + 1}</span>
            <span className={totemClasses.paren}>)</span>
          </div>

          <h3 className={totemClasses.titleLine}>
            {activeTotem.name.toUpperCase()} · {activeTotem.epithet.toUpperCase()}
          </h3>

          <p className={totemClasses.pitch}>{activeTotem.description}</p>
        </div>

        {/* 6 Selector Tabs */}
        <div className={totemClasses.pills} role="tablist" aria-label="Select a Totem" style={{ position: 'relative', zIndex: 40, pointerEvents: 'auto' }}>
          {TOTEMS.map((t, idx) => (
            <button
              key={t.slug}
              role="tab"
              aria-selected={idx === activeIdx}
              className={`${totemClasses.pill} ${idx === activeIdx ? totemClasses.pillOn : ''}`}
              onClick={() => setActiveIdx(idx)}
              style={{ cursor: 'pointer', pointerEvents: 'auto' }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
