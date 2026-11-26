import React, { useEffect, useRef, useState } from 'react';
import { footerClasses } from '../styles/classNames';

interface WaitlistFooterProps {
  onNavigateLegal: (page: 'privacy' | 'terms') => void;
}

export const WaitlistFooter: React.FC<WaitlistFooterProps> = ({ onNavigateLegal }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [quipMessage, setQuipMessage] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Volumetric Light Ray Shader
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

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
        
        float falloff = exp(-dist * 3.6);
        vec3 pink = vec3(1.0, 0.82, 0.96);
        vec3 col = pink * rays * falloff * 0.5;
        gl_FragColor = vec4(col, rays * falloff * 0.4);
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

    const handleResize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    let animId: number;
    let time = 0;
    const render = () => {
      time += 0.02;
      gl.uniform1f(uTime, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      gl.deleteProgram(prog);
    };
  }, []);

  const validateEmail = (val: string) => {
    const v = val.trim().toLowerCase();
    if (!v) {
      setQuipMessage(null);
      return;
    }
    if (/^(https?:\/\/|www\.)/i.test(v)) {
      setQuipMessage("that's a website, not an email.");
      return;
    }
    if (/\p{Extended_Pictographic}/u.test(v)) {
      setQuipMessage('an emoji. in an email. no.');
      return;
    }
    if (v.includes('..')) {
      setQuipMessage('one dot at a time.');
      return;
    }
    if (v.includes('test')) {
      setQuipMessage('did we hire QA?');
      return;
    }
    if (v.includes('@') && !v.endsWith('@') && !v.endsWith('.')) {
      if (v.endsWith('.com') || v.endsWith('.io') || v.endsWith('.co') || v.endsWith('.org')) {
        setQuipMessage('ooh, looks good.');
        return;
      }
    }
    setQuipMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('done');
    }, 600);
  };

  return (
    <footer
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
        padding: '96px 24px 48px',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <h2 className="sr-only">Get in early</h2>

      {/* Volumetric Light Rays Canvas */}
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
        {/* Topbar Badge */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: '#efe9f28c',
            marginBottom: '48px',
          }}
        >
          <span>Get In Early</span>
          <span>Chapter 08</span>
        </div>

        {/* Glowing Pink Tile with Grail Mark */}
        <div
          style={{
            width: '84px',
            height: '84px',
            borderRadius: '24px',
            background: '#f0c4ff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 36px',
            boxShadow: '0 0 60px rgba(240, 196, 255, 0.45)',
          }}
        >
          <img src="/grail-mark.svg" alt="Grail" width={48} height={48} />
        </div>

        {/* Headline */}
        <h3
          style={{
            fontFamily: '"PP Pangaia", Georgia, serif',
            fontSize: 'clamp(40px, 6vw, 76px)',
            fontWeight: 300,
            textTransform: 'uppercase',
            lineHeight: 1.05,
            margin: '0 0 20px',
            color: '#fff',
          }}
        >
          Stop meaning to. Start doing.
        </h3>

        {/* Pitch Subhead */}
        <p
          style={{
            fontFamily: 'Switzer, sans-serif',
            fontSize: '17px',
            color: '#efe9f28c',
            maxWidth: '560px',
            margin: '0 auto 48px',
            lineHeight: 1.55,
          }}
        >
          We're still building Grail, and we're letting the first group in when it's ready.
          Leave your email and you'll be near the front of the line.
        </p>

        {/* Waitlist Form */}
        {status === 'done' ? (
          <div style={{ padding: '32px 0' }}>
            <p
              style={{
                fontFamily: '"PP Pangaia", Georgia, serif',
                fontSize: '44px',
                color: '#f0c4ff',
                margin: '0 0 8px',
              }}
            >
              You're in.
            </p>
            <p style={{ fontFamily: 'Switzer, sans-serif', color: '#888', fontSize: '15px' }}>
              We'll email you when the gates open.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ margin: '0 auto 64px' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '520px', margin: '0 auto' }}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  validateEmail(e.target.value);
                }}
                placeholder="YOUR EMAIL"
                style={{
                  width: '100%',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: '2px solid rgba(255, 255, 255, 0.4)',
                  color: '#fff',
                  fontFamily: '"PP Pangaia", Georgia, serif',
                  fontSize: 'clamp(32px, 4.5vw, 56px)',
                  fontWeight: 300,
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  padding: '12px 16px',
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = '#f0c4ff')}
                onBlur={(e) => (e.target.style.borderColor = 'rgba(255, 255, 255, 0.4)')}
              />
              {quipMessage && (
                <p
                  style={{
                    color: '#f0c4ff',
                    fontSize: '14px',
                    fontFamily: 'Switzer, sans-serif',
                    marginTop: '12px',
                    textAlign: 'center',
                  }}
                >
                  {quipMessage}
                </p>
              )}
            </div>
          </form>
        )}

        {/* Footer Links & Branding */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '32px',
            fontSize: '13px',
            color: '#efe9f28c',
            fontFamily: 'Switzer, sans-serif',
          }}
        >
          <div>
            <a
              href="https://denormalized.co/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              Made by Denormalized
            </a>
            {' · '}
            <a href="mailto:grail@denormalized.co" style={{ color: 'inherit', textDecoration: 'none' }}>
              grail@denormalized.co
            </a>
          </div>

          <div style={{ display: 'flex', gap: '24px' }}>
            <button
              type="button"
              onClick={() => onNavigateLegal('privacy')}
              style={{
                color: '#efe9f28c',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                font: 'inherit',
                padding: 0,
              }}
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onNavigateLegal('terms')}
              style={{
                color: '#efe9f28c',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
                font: 'inherit',
                padding: 0,
              }}
            >
              Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
