import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  color: string;
}

const STAR_COLORS = [
  '255, 255, 255',
  '255, 255, 255',
  '255, 255, 255',
  '226, 232, 240',
  '0, 245, 212',
  '167, 139, 250',
  '255, 110, 185',
];

export const StarfieldBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;

    const createStars = (w: number, h: number): Star[] => {
      const area = w * h;
      const count = Math.min(Math.max(Math.floor(area / 9000), 85), 220);
      const stars: Star[] = [];

      for (let i = 0; i < count; i++) {
        // Depth factor from 0.25 (distant) to 1.0 (near)
        const depth = 0.25 + Math.random() * 0.75;
        const speedBase = 0.08 + depth * 0.28;
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          radius: 0.6 + depth * 1.45,
          vx: speedBase * 0.45,
          vy: -speedBase * 0.85,
          baseAlpha: 0.25 + depth * 0.65,
          twinkleSpeed: 0.008 + Math.random() * 0.02,
          twinklePhase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        });
      }
      return stars;
    };

    let stars: Star[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
    };

    resize();

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        if (animate) {
          star.x += star.vx;
          star.y += star.vy;
          star.twinklePhase += star.twinkleSpeed;

          if (star.y < -4) {
            star.y = height + 4;
            star.x = Math.random() * width;
          }
          if (star.x > width + 4) {
            star.x = -4;
            star.y = Math.random() * height;
          }
        }

        const twinkle = 0.65 + 0.35 * Math.sin(star.twinklePhase);
        const alpha = Math.min(1, star.baseAlpha * twinkle);

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.color}, ${alpha.toFixed(3)})`;
        ctx.fill();

        // Subtle soft halo on brighter near stars
        if (star.radius > 1.55) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.color}, ${(alpha * 0.16).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        drawFrame(true);
        animationFrameId = window.requestAnimationFrame(loop);
      };
      animationFrameId = window.requestAnimationFrame(loop);
    }

    const handleResize = () => {
      resize();
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-90"
    />
  );
};
