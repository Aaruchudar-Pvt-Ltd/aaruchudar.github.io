import React, { useEffect, useRef } from 'react';
import { footerClasses } from '../styles/classNames';

interface WaitlistFooterProps {
  isHome?: boolean;
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
  onOpenPage: (
    page: 'home' | 'about' | 'products' | 'perspectives' | 'contact',
    hashTarget?: string
  ) => void;
}

export const WaitlistFooter: React.FC<WaitlistFooterProps> = ({
  isHome = true,
  onNavigateLegal,
  onOpenPage,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Volumetric Light Ray Shader (only renders while footer is visible)
  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    if (!footer || !canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
    });
    if (!gl) return;

    const vsSource = `
      attribute vec2 aPos;
      void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
    `;

    const fsSource = `
      precision highp float;
      uniform vec2 uRes;
      uniform float uTime;
      void main() {
        vec2 p = gl_FragCoord.xy / uRes;
        vec2 center = vec2(0.5, 0.58);
        vec2 delta = p - center;
        float dist = length(delta);
        float angle = atan(delta.y, delta.x);
        
        float rays = sin(angle * 16.0 + uTime * 0.8) * 0.5 + 0.5;
        rays *= sin(angle * 8.0 - uTime * 0.5) * 0.5 + 0.5;
        
        float falloff = exp(-dist * 5.4);
        vec3 pink = vec3(1.0, 0.82, 0.96);
        vec3 col = pink * rays * falloff * 0.22;
        gl_FragColor = vec4(col, rays * falloff * 0.18);
      }
    `;

    const vs = gl.createShader(gl.VERTEX_SHADER)!;
    gl.shaderSource(vs, vsSource);
    gl.compileShader(vs);

    const fs = gl.createShader(gl.FRAGMENT_SHADER)!;
    gl.shaderSource(fs, fsSource);
    gl.compileShader(fs);

    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'uRes');
    const uTime = gl.getUniformLocation(prog, 'uTime');

    let time = 0;
    const drawFrame = () => {
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const handleResize = () => {
      const nextW = canvas.clientWidth;
      const nextH = canvas.clientHeight;
      if (canvas.width === nextW && canvas.height === nextH) return;
      canvas.width = nextW;
      canvas.height = nextH;
      gl.viewport(0, 0, nextW, nextH);
      gl.uniform2f(uRes, nextW, nextH);
    };
    handleResize();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      drawFrame();
      return () => {
        gl.deleteBuffer(buf);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteProgram(prog);
      };
    }

    let animId = 0;
    let isVisible = false;
    let resizeRaf = 0;

    const stop = () => {
      if (animId) {
        cancelAnimationFrame(animId);
        animId = 0;
      }
    };

    const render = () => {
      if (!isVisible || document.hidden) {
        animId = 0;
        return;
      }
      time += 0.02;
      drawFrame();
      animId = requestAnimationFrame(render);
    };

    const start = () => {
      if (!animId && isVisible && !document.hidden) {
        animId = requestAnimationFrame(render);
      }
    };

    const onResize = () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        handleResize();
        if (!isVisible) drawFrame();
      });
    };
    window.addEventListener('resize', onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) start();
        else stop();
      },
      { rootMargin: '120px' }
    );
    observer.observe(footer);

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      stop();
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className={footerClasses.footer}
      id="waitlist-section"
      style={{
        minHeight: '100vh',
        background: '#000000',
        color: '#ffffff',
        position: 'relative',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '96px 24px calc(116px + env(safe-area-inset-bottom, 0px))',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <h2 className="sr-only">Partner with Aaruchudar</h2>

      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div style={{ position: 'relative', zIndex: 5, width: '100%', maxWidth: '960px', margin: '0 auto' }}>
        <div
          id="partner"
          style={{
            width: '84px',
            height: '84px',
            borderRadius: '24px',
            overflow: 'hidden',
            margin: '0 auto 36px',
            boxShadow: '0 0 32px rgba(240, 196, 255, 0.2)',
          }}
        >
          <img src="/Fav.png" alt="Aaruchudar" width={512} height={512} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>

        <h3
          style={{
            fontFamily: '"PP Pangaia", Georgia, serif',
            fontSize: 'clamp(28px, 8vw, 76px)',
            fontWeight: 300,
            textTransform: 'uppercase',
            lineHeight: 1.05,
            margin: '0 0 20px',
            color: '#fff',
          }}
        >
          Start with collaboration.
        </h3>

        <p
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: '17px',
            color: '#efe9f28c',
            maxWidth: '520px',
            margin: '0 auto 28px',
            lineHeight: 1.55,
          }}
        >
          Researchers, educators, institutions, and builders. Progress in human intelligence is a shared effort.
        </p>

        <ul
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px',
            listStyle: 'none',
            margin: '0 auto 36px',
            padding: 0,
            maxWidth: '640px',
          }}
        >
          {['Education', 'Research', 'Technology', 'Corporate', 'Strategic'].map((item) => (
            <li
              key={item}
              style={{
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: '999px',
                padding: '8px 14px',
                fontSize: '13px',
                letterSpacing: '0.04em',
                color: '#efe9f2',
              }}
            >
              {item}
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '72px' }}>
          <a
            href="mailto:hi@aaruchudar.com?subject=Partnership"
            style={{
              color: '#1a1018',
              background: '#f0c4ff',
              borderRadius: '999px',
              padding: '14px 22px',
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '15px',
            }}
          >
            Partner With Us
          </a>
          <a
            href="mailto:hi@aaruchudar.com?subject=Schedule%20a%20Meeting"
            style={{
              color: '#fff',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.35)',
              borderRadius: '999px',
              padding: '14px 22px',
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '15px',
            }}
          >
            Schedule a Meeting
          </a>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '28px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '32px',
            textAlign: 'left',
            fontSize: '14px',
            color: '#efe9f2',
            fontFamily: 'Switzer, sans-serif',
          }}
        >
          <div>
            <p style={{ margin: '0 0 12px', letterSpacing: '0.14em', fontSize: '12px', color: '#ffcdff' }}>AARUCHUDAR</p>
            <p style={{ margin: 0, color: '#efe9f28c', lineHeight: 1.5 }}>
              Igniting the Intelligence Within. Exploring the science of human intelligence.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ color: '#efe9f28c', fontSize: '12px', letterSpacing: '0.08em' }}>EXPLORE</span>
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                onOpenPage('home');
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Home
            </a>
            <a
              href="/about"
              onClick={(event) => {
                event.preventDefault();
                onOpenPage('about');
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              About Us
            </a>
            <a
              href="/products"
              onClick={(event) => {
                event.preventDefault();
                onOpenPage('products');
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Our Products
            </a>
            <a
              href={isHome ? '#journey' : '/perspectives'}
              onClick={(event) => {
                event.preventDefault();
                if (isHome) onOpenPage('home', '#journey');
                else onOpenPage('perspectives');
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Blogs & Insights
            </a>
            <a
              href="/#waitlist"
              onClick={(event) => {
                event.preventDefault();
                onOpenPage('home', '#waitlist');
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Join the list
            </a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ color: '#efe9f28c', fontSize: '12px', letterSpacing: '0.08em' }}>CONNECT</span>
            <a
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                onOpenPage('contact');
              }}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Contact Us
            </a>
            <a href="#partner" style={{ color: 'inherit', textDecoration: 'none' }}>Partner With Us</a>
            <a href="https://www.linkedin.com/company/aaruchudar" style={{ color: 'inherit', textDecoration: 'none' }}>LinkedIn</a>
            <a href="https://www.instagram.com/aaruchudar" style={{ color: 'inherit', textDecoration: 'none' }}>Instagram</a>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <a href="mailto:hi@aaruchudar.com" style={{ color: 'inherit', textDecoration: 'none' }}>hi@aaruchudar.com</a>
            <span style={{ color: '#efe9f28c' }}>© 2026 Aaruchudar. All rights reserved.</span>
            <span>
              <button type="button" onClick={() => onNavigateLegal('privacy')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer' }}>
                Privacy Policy
              </button>
              {' | '}
              <button type="button" onClick={() => onNavigateLegal('terms')} style={{ color: 'inherit', background: 'none', border: 'none', padding: 0, font: 'inherit', cursor: 'pointer' }}>
                Terms & Conditions
              </button>
            </span>
          </div>
        </div>
      </div>

    </footer>
  );
};
