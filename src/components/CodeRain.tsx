import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';

interface CodeRainProps {
  enabled: boolean;
  theme: Theme;
}

interface CodeParticle {
  x: number;
  y: number;
  token: string;
  size: number;
  speedY: number;
  driftAmplitude: number;
  driftPhase: number;
  driftSpeed: number;
  opacity: number;
  accent: boolean;
}

const CODE_TOKENS = [
  '</>',
  '{ }',
  '=>',
  'def',
  'async',
  'await',
  'SQL',
  'API',
  'JWT',
  '200',
  '[]',
  '()',
  '::',
  '&&',
  'GET',
  'POST',
  '01',
  'fn()',
];

function createParticle(width: number, height: number, randomY: boolean): CodeParticle {
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -20,
    token: CODE_TOKENS[Math.floor(Math.random() * CODE_TOKENS.length)],
    size: 11 + Math.floor(Math.random() * 4),
    speedY: 20 + Math.random() * 30,
    driftAmplitude: 3 + Math.random() * 6,
    driftPhase: Math.random() * Math.PI * 2,
    driftSpeed: 0.4 + Math.random() * 0.7,
    opacity: 0.12 + Math.random() * 0.18,
    accent: Math.random() < 0.35,
  };
}

export function CodeRain({ enabled, theme }: CodeRainProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationId = 0;
    let lastTime = performance.now();

    const getParticleCount = (w: number) => Math.min(58, Math.max(24, Math.floor(w / 28)));
    let particles: CodeParticle[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleCount(width);
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(width, height, true)
        );
      } else if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height, true));
        }
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const accentRgb = theme === 'dark' ? '56, 189, 248' : '2, 132, 199';
    const mutedRgb = theme === 'dark' ? '148, 163, 184' : '71, 85, 105';
    const opacityScale = theme === 'dark' ? 1 : 0.78;

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = 'middle';

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        particle.y += particle.speedY * dt;
        particle.driftPhase += particle.driftSpeed * dt;
        const drawX = particle.x + Math.sin(particle.driftPhase) * particle.driftAmplitude;

        if (particle.y - particle.size > height) {
          particles[i] = createParticle(width, height, false);
          continue;
        }

        const rgb = particle.accent ? accentRgb : mutedRgb;
        const alpha = (particle.opacity * opacityScale).toFixed(2);
        ctx.font = `500 ${particle.size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fillText(particle.token, drawX, particle.y);
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, theme]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className="code-rain-canvas" aria-hidden="true" />;
}
