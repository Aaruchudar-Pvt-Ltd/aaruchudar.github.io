import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { homeClasses } from '../styles/classNames';

interface HeroProps {
  onScrollToTop: () => void;
  onScrollToWaitlist: () => void;
  scrollProgress: number;
}

const HEADLINE_TEXT = 'Reclaim your life';

const QUESTS = [
  {
    guild: 'The Seekers of Forsaken',
    crest: '/patterns/seeker-of-forsaken-160.webp',
    prompt: 'Ask a stranger for a recommendation today. A place, a book, anything.',
    quote: 'In-person beats text for anything that matters.',
    time: '0:18',
    plus: '+12',
  },
  {
    guild: 'The Brotherhood of Tale',
    crest: '/patterns/brotherhood-of-tale-160.webp',
    prompt: 'Call someone instead of texting them today. Anyone.',
    quote: 'A voice carries what a text flattens.',
    time: '0:34',
    plus: '+8',
  },
  {
    guild: 'The Keepers of Time',
    crest: '/patterns/keepers-of-time-160.webp',
    prompt: 'Eat your next meal with no screen, no book, nothing. Just sit.',
    quote: 'Notice when you reach for the phone, and leave it face down.',
    time: '0:22',
    plus: '+15',
  },
  {
    guild: 'The Wind Shifters',
    crest: '/patterns/wind-shifters-160.webp',
    prompt: 'Have a conversation today where you ask more than you talk.',
    quote: 'Trade the update for a question. Watch how far someone opens up.',
    time: '0:45',
    plus: '+19',
  },
  {
    guild: 'The Temperers of Steel',
    crest: '/patterns/tempers-160.webp',
    prompt: 'Leave your phone in another room for the next 2 hours.',
    quote: 'Out of reach, out of mind. See what your hands do.',
    time: '0:12',
    plus: '+6',
  },
];

export const Hero: React.FC<HeroProps> = ({
  onScrollToTop,
  onScrollToWaitlist,
  scrollProgress,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  // 3D Canvas Scene for Quest Cards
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
    const camera = new THREE.PerspectiveCamera(38, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 8.5;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(4, 5, 6);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xecd2f3, 1.2);
    dirLight2.position.set(-4, -3, 4);
    scene.add(dirLight2);

    // Create cards
    const cardsGroup = new THREE.Group();
    scene.add(cardsGroup);

    const cardWidth = 2.4;
    const cardHeight = 3.6;
    const cardGeometry = new THREE.PlaneGeometry(cardWidth, cardHeight, 16, 16);

    // Texture Generator for front and back
    const createFrontCanvas = (q: typeof QUESTS[0]) => {
      const cvs = document.createElement('canvas');
      cvs.width = 600;
      cvs.height = 900;
      const ctx = cvs.getContext('2d')!;

      // Background rounded card
      ctx.fillStyle = '#16141a';
      ctx.beginPath();
      ctx.roundRect(10, 10, 580, 880, 28);
      ctx.fill();

      // Border glow
      ctx.strokeStyle = '#383244';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Guild crest circle
      ctx.fillStyle = '#24202d';
      ctx.beginPath();
      ctx.arc(300, 180, 72, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#f0c4ff44';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Load crest image
      const img = new Image();
      img.src = q.crest;
      img.onload = () => {
        ctx.drawImage(img, 240, 120, 120, 120);
      };

      // Guild Name
      ctx.fillStyle = '#f0c4ff';
      ctx.font = '500 22px Switzer, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(q.guild.toUpperCase(), 300, 300);

      // Prompt
      ctx.fillStyle = '#ffffff';
      ctx.font = '300 36px "PP Pangaia", Georgia, serif';
      ctx.textAlign = 'center';
      const words = q.prompt.split(' ');
      let line = '';
      let y = 380;
      for (const w of words) {
        const test = line + w + ' ';
        if (ctx.measureText(test).width > 480) {
          ctx.fillText(line, 300, y);
          line = w + ' ';
          y += 46;
        } else {
          line = test;
        }
      }
      ctx.fillText(line, 300, y);

      // Quote
      ctx.fillStyle = '#8f889c';
      ctx.font = '400 20px Switzer, sans-serif';
      ctx.fillText(`"${q.quote}"`, 300, y + 80);

      // Footer chips
      ctx.fillStyle = '#221e2c';
      ctx.beginPath();
      ctx.roundRect(180, 780, 100, 44, 22);
      ctx.roundRect(320, 780, 100, 44, 22);
      ctx.fill();

      ctx.fillStyle = '#e8d5f2';
      ctx.font = '500 18px Switzer, sans-serif';
      ctx.fillText(`🎙️ ${q.time}`, 230, 808);
      ctx.fillText(`✨ ${q.plus}`, 370, 808);

      return cvs;
    };

    const createBackCanvas = (q: typeof QUESTS[0]) => {
      const cvs = document.createElement('canvas');
      cvs.width = 600;
      cvs.height = 900;
      const ctx = cvs.getContext('2d')!;

      // Deep tapestry background
      ctx.fillStyle = '#110f16';
      ctx.beginPath();
      ctx.roundRect(10, 10, 580, 880, 28);
      ctx.fill();

      ctx.strokeStyle = '#cda662';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Ornate inner border
      ctx.strokeStyle = '#cda66266';
      ctx.lineWidth = 2;
      ctx.strokeRect(36, 36, 528, 828);

      // Dragon logo center
      const mark = new Image();
      mark.src = '/grail-mark.svg';
      mark.onload = () => {
        ctx.drawImage(mark, 220, 370, 160, 160);
      };

      ctx.fillStyle = '#cda662';
      ctx.font = '400 22px "PP Pangaia", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('GRAIL', 300, 580);

      return cvs;
    };

    const cardMeshes: THREE.Group[] = [];

    QUESTS.forEach((q, idx) => {
      const card = new THREE.Group();

      const frontCvs = createFrontCanvas(q);
      const frontTex = new THREE.CanvasTexture(frontCvs);
      frontTex.colorSpace = THREE.SRGBColorSpace;
      const frontMat = new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.35,
        metalness: 0.1,
        side: THREE.FrontSide,
      });
      const frontMesh = new THREE.Mesh(cardGeometry, frontMat);

      const backCvs = createBackCanvas(q);
      const backTex = new THREE.CanvasTexture(backCvs);
      backTex.colorSpace = THREE.SRGBColorSpace;
      const backMat = new THREE.MeshStandardMaterial({
        map: backTex,
        roughness: 0.4,
        metalness: 0.2,
        side: THREE.BackSide,
      });
      const backMesh = new THREE.Mesh(cardGeometry, backMat);

      card.add(frontMesh);
      card.add(backMesh);

      // Position in helical spiral arch
      const angle = (idx / QUESTS.length) * Math.PI * 1.5 - 0.4;
      const radius = 3.8;
      card.position.x = Math.sin(angle) * radius;
      card.position.y = (idx - 2) * 0.45;
      card.position.z = Math.cos(angle) * radius - 3.2;
      card.rotation.y = angle + Math.PI;
      card.rotation.z = (idx - 2) * -0.06;

      cardsGroup.add(card);
      cardMeshes.push(card);
    });

    // Pointer tracking
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove);

    // Resize handler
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
      time += 0.012;
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;

      cardsGroup.rotation.y = Math.sin(time * 0.4) * 0.12 + currentX * 0.25;
      cardsGroup.rotation.x = currentY * 0.15;

      cardMeshes.forEach((c, i) => {
        c.position.y += Math.sin(time + i * 0.8) * 0.0018;
      });

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      cardGeometry.dispose();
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
    <header className={homeClasses.hero} style={heroStyle}>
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
          aria-label="Grail — back to top"
        >
          <img className={homeClasses.logo} src="/Logo.svg" alt="Grail" />
        </button>

        <p className={homeClasses.tagline}>
          One real-world quest a day. Four stats that go up when you do things out in the world.
        </p>

        <button className={homeClasses.cta} onClick={onScrollToWaitlist}>
          Join Waitlist
        </button>
      </nav>

      {/* 3D Quest Cards Canvas */}
      <div className={homeClasses.scene}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Staggered Letter Entrance Headline */}
      <h1 className={homeClasses.headline} aria-label={HEADLINE_TEXT}>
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
