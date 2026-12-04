import React, { useEffect, useRef } from 'react';

interface WordmarkBead {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
}

export const HalftoneFooterWordmark: React.FC = () => {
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
    let beads: WordmarkBead[] = [];
    let width = 1200;
    let height = 250;

    const buildWordmark = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : 1200;
      height = parent ? parent.clientHeight : 250;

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
      octx.fillStyle = '#000000';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';

      // Fit complete ALI REZK cleanly inside canvas height & width with zero clipping
      const fontSize = Math.max(54, Math.min(height * 0.78, width * 0.148));
      octx.font = `800 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      octx.fillText('ALI REZK', width / 2, height * 0.54);

      const data = octx.getImageData(0, 0, width, height).data;
      const step = width < 640 ? 5 : 6;
      const nextBeads: WordmarkBead[] = [];

      for (let py = 0; py < height; py += step) {
        for (let px = 0; px < width; px += step) {
          if (data[(py * width + px) * 4 + 3] > 110) {
            const seed = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
            const rand = seed - Math.floor(seed);
            nextBeads.push({
              homeX: px,
              homeY: py,
              x: px,
              y: py,
              vx: 0,
              vy: 0,
              angle: rand * Math.PI * 2,
            });
          }
        }
      }

      beads = nextBeads;
    };

    buildWordmark();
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

    const radius = 1.9;
    const render = () => {
      animationId = requestAnimationFrame(render);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#001EFF';

      const pointer = pointerRef.current;
      const repulseRadius = 115;

      ctx.beginPath();

      for (let i = 0; i < beads.length; i++) {
        const b = beads[i];

        if (!prefersReducedMotion && pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulseRadius * repulseRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const strength = (repulseRadius - dist) / repulseRadius;
            const force = strength * strength * 19;
            const swirl = Math.sin(b.angle) * strength * 3;
            b.vx += (dx / dist) * force + swirl;
            b.vy += (dy / dist) * force - swirl * 0.5;
          }
        }

        b.vx += (b.homeX - b.x) * 0.1;
        b.vy += (b.homeY - b.y) * 0.1;
        b.vx *= 0.8;
        b.vy *= 0.8;
        b.x += b.vx;
        b.y += b.vy;

        ctx.moveTo(b.x + radius, b.y);
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
      }

      ctx.fill();
    };

    animationId = requestAnimationFrame(render);
    window.addEventListener('resize', buildWordmark);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener('resize', buildWordmark);
    };
  }, []);

  return (
    <div className="w-full h-[150px] sm:h-[220px] lg:h-[260px] overflow-hidden select-none">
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
        aria-label="Interactive beaded ALI REZK wordmark"
      />
    </div>
  );
};
