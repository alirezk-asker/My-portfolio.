import React, { useEffect, useRef } from 'react';

interface HalftoneProcessVisualProps {
  activeStep: number; // 0 to 4
}

interface BeadDot {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  waveIntensity: number;
}

export const HalftoneProcessVisual: React.FC<HalftoneProcessVisualProps> = ({
  activeStep,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let isVisible = true;
    let dots: BeadDot[] = [];
    let width = 460;
    let height = 400;

    const buildShape = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : 460;
      height = parent ? parent.clientHeight : 400;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const octx = off.getContext('2d');
      if (!octx) return;

      octx.clearRect(0, 0, width, height);
      octx.strokeStyle = '#000000';
      octx.lineCap = 'round';
      octx.lineJoin = 'round';

      const cx = width * 0.5;
      const cy = height * 0.5;
      const s = Math.min(width / 460, height / 400);

      if (activeStep === 0) {
        octx.lineWidth = 22 * s;
        const bx = cx - 150 * s;
        const by = cy - 125 * s;
        const bw = 300 * s;
        const bh = 210 * s;

        octx.beginPath();
        octx.moveTo(bx, by);
        octx.lineTo(bx + bw, by);
        octx.lineTo(bx + bw, by + bh);
        octx.lineTo(bx + 108 * s, by + bh);
        octx.lineTo(bx + 42 * s, by + bh + 66 * s);
        octx.lineTo(bx + 42 * s, by + bh);
        octx.lineTo(bx, by + bh);
        octx.closePath();
        octx.stroke();
      } else if (activeStep === 1) {
        octx.lineWidth = 20 * s;
        const dx = cx - 120 * s;
        const dy = cy - 155 * s;
        const dw = 240 * s;
        const dh = 310 * s;

        octx.strokeRect(dx, dy, dw, dh);

        octx.beginPath();
        octx.moveTo(cx - 46 * s, cy - 36 * s);
        octx.lineTo(cx - 12 * s, cy - 2 * s);
        octx.lineTo(cx + 48 * s, cy - 64 * s);
        octx.stroke();

        octx.beginPath();
        octx.moveTo(dx + 46 * s, cy + 62 * s);
        octx.lineTo(dx + dw - 46 * s, cy + 62 * s);
        octx.moveTo(dx + 46 * s, cy + 102 * s);
        octx.lineTo(dx + 130 * s, cy + 102 * s);
        octx.stroke();
      } else if (activeStep === 2) {
        octx.lineWidth = 20 * s;
        octx.strokeRect(cx - 165 * s, cy - 145 * s, 145 * s, 128 * s);
        octx.strokeRect(cx - 165 * s, cy + 15 * s, 145 * s, 128 * s);
        octx.strokeRect(cx + 15 * s, cy - 145 * s, 150 * s, 288 * s);
      } else if (activeStep === 3) {
        octx.lineWidth = 24 * s;
        octx.beginPath();
        octx.moveTo(cx - 65 * s, cy - 108 * s);
        octx.lineTo(cx - 152 * s, cy);
        octx.lineTo(cx - 65 * s, cy + 108 * s);
        octx.stroke();

        octx.beginPath();
        octx.moveTo(cx + 65 * s, cy - 108 * s);
        octx.lineTo(cx + 152 * s, cy);
        octx.lineTo(cx + 65 * s, cy + 108 * s);
        octx.stroke();
      } else {
        octx.lineWidth = 20 * s;
        octx.beginPath();
        octx.moveTo(cx, cy - 158 * s);
        octx.quadraticCurveTo(cx + 110 * s, cy - 40 * s, cx + 68 * s, cy + 90 * s);
        octx.lineTo(cx - 68 * s, cy + 90 * s);
        octx.quadraticCurveTo(cx - 110 * s, cy - 40 * s, cx, cy - 158 * s);
        octx.stroke();

        octx.beginPath();
        octx.arc(cx, cy - 32 * s, 32 * s, 0, Math.PI * 2);
        octx.stroke();

        octx.beginPath();
        octx.moveTo(cx - 60 * s, cy + 90 * s);
        octx.lineTo(cx - 105 * s, cy + 150 * s);
        octx.moveTo(cx + 60 * s, cy + 90 * s);
        octx.lineTo(cx + 105 * s, cy + 150 * s);
        octx.moveTo(cx, cy + 112 * s);
        octx.lineTo(cx, cy + 165 * s);
        octx.stroke();
      }

      const data = octx.getImageData(0, 0, width, height).data;
      const step = 7;
      const nextDots: BeadDot[] = [];

      for (let py = 0; py < height; py += step) {
        for (let px = 0; px < width; px += step) {
          if (data[(py * width + px) * 4 + 3] > 95) {
            const topEdgeFactor = Math.max(0, 1 - py / (height * 0.45));
            const seed = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
            const rand = seed - Math.floor(seed);

            nextDots.push({
              homeX: px,
              homeY: py,
              x: px,
              y: py,
              vx: 0,
              vy: 0,
              angle: rand * Math.PI * 2,
              waveIntensity: topEdgeFactor,
            });
          }
        }
      }
      dots = nextDots;
    };

    buildShape();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    let t = 0;
    const radius = 1.9;
    const render = () => {
      animationId = requestAnimationFrame(render);
      if (!isVisible) return;

      t += 0.032;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0026FF';

      const pointer = pointerRef.current;
      const repulseRadius = 115;

      ctx.beginPath();

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const targetX =
          d.homeX +
          (prefersReducedMotion ? 0 : Math.cos(t * 0.8 + d.homeY * 0.03) * 1.4 * d.waveIntensity);
        const targetY =
          d.homeY +
          (prefersReducedMotion ? 0 : Math.sin(t + d.homeX * 0.035) * 2.1 * d.waveIntensity);

        if (!prefersReducedMotion && pointer.active) {
          const dx = d.x - pointer.x;
          const dy = d.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulseRadius * repulseRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const strength = (repulseRadius - dist) / repulseRadius;
            const force = strength * strength * 20;
            const swirl = Math.sin(d.angle) * strength * 3.5;
            d.vx += (dx / dist) * force + swirl;
            d.vy += (dy / dist) * force - swirl * 0.6;
          }
        }

        d.vx += (targetX - d.x) * 0.1;
        d.vy += (targetY - d.y) * 0.1;
        d.vx *= 0.8;
        d.vy *= 0.8;
        d.x += d.vx;
        d.y += d.vy;

        ctx.moveTo(d.x + radius, d.y);
        ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
      }

      ctx.fill();
    };

    animationId = requestAnimationFrame(render);

    window.addEventListener('resize', buildShape);
    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener('resize', buildShape);
    };
  }, [activeStep]);

  return (
    <canvas
      ref={canvasRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onPointerLeave={() => {
        pointerRef.current.active = false;
      }}
      className="w-full h-full block cursor-crosshair"
      aria-hidden="true"
    />
  );
};
