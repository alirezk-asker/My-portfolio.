import React, { useEffect, useRef } from 'react';

interface DotParticle {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  scatterAngle: number;
  scatterDist: number;
}

export const HalftoneHeroSymbol: React.FC = () => {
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
    let particles: DotParticle[] = [];
    let logicalWidth = 680;
    let logicalHeight = 520;

    const buildParticles = () => {
      const parent = canvas.parentElement;
      logicalWidth = parent ? parent.clientWidth : 680;
      logicalHeight = parent ? parent.clientHeight : 520;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = logicalWidth * dpr;
      canvas.height = logicalHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement('canvas');
      offscreen.width = logicalWidth;
      offscreen.height = logicalHeight;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      octx.clearRect(0, 0, logicalWidth, logicalHeight);
      octx.strokeStyle = '#000000';
      octx.lineCap = 'square';
      octx.lineJoin = 'miter';

      const cx = logicalWidth * 0.54;
      const cy = logicalHeight * 0.5;
      const scale = Math.min(logicalWidth / 640, logicalHeight / 480);

      octx.lineWidth = Math.max(26, 46 * scale);

      const leftApexX = cx - 195 * scale;
      const leftWingX = cx - 80 * scale;
      const wingH = 115 * scale;
      octx.beginPath();
      octx.moveTo(leftWingX, cy - wingH);
      octx.lineTo(leftApexX, cy);
      octx.lineTo(leftWingX, cy + wingH);
      octx.stroke();

      octx.beginPath();
      octx.moveTo(cx + 42 * scale, cy - 160 * scale);
      octx.lineTo(cx - 42 * scale, cy + 160 * scale);
      octx.stroke();

      const rightApexX = cx + 195 * scale;
      const rightWingX = cx + 80 * scale;
      octx.beginPath();
      octx.moveTo(rightWingX, cy - wingH);
      octx.lineTo(rightApexX, cy);
      octx.lineTo(rightWingX, cy + wingH);
      octx.stroke();

      const imgData = octx.getImageData(0, 0, logicalWidth, logicalHeight).data;
      const step = logicalWidth < 500 ? 7 : 8;
      const nextParticles: DotParticle[] = [];

      for (let py = 0; py < logicalHeight; py += step) {
        for (let px = 0; px < logicalWidth; px += step) {
          if (imgData[(py * logicalWidth + px) * 4 + 3] > 110) {
            const seed = Math.sin(px * 12.9898 + py * 78.233) * 43758.5453;
            const rand1 = seed - Math.floor(seed);
            const seed2 = Math.sin(px * 39.346 + py * 11.135) * 24634.6345;
            const rand2 = seed2 - Math.floor(seed2);

            nextParticles.push({
              homeX: px,
              homeY: py,
              x: px,
              y: py,
              vx: 0,
              vy: 0,
              scatterAngle: rand1 * Math.PI * 2,
              scatterDist: 24 + rand2 * 140,
            });
          }
        }
      }

      particles = nextParticles;
    };

    buildParticles();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Track pointer globally so overlay text never blocks mouse proximity over </>
    const handleWindowPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const margin = 150;
      const inside =
        x >= -margin &&
        x <= rect.width + margin &&
        y >= -margin &&
        y <= rect.height + margin;
      pointerRef.current = { x, y, active: inside };
    };

    const handleWindowPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handleWindowPointerMove, { passive: true });
    document.addEventListener('mouseleave', handleWindowPointerLeave);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    let time = 0;
    const dotRadius = logicalWidth < 500 ? 1.5 : 1.85;

    const render = () => {
      animationId = requestAnimationFrame(render);
      if (!isVisible) return;

      time += 0.018;
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      ctx.fillStyle = '#001EFF';

      const pointer = pointerRef.current;
      const scatterFactor = Math.max(
        0,
        Math.min(1, (window.scrollY / Math.max(window.innerHeight, 600)) * 1.45)
      );
      const repulseRadius = 140;

      // Single batched path for all beads = ~20x faster rendering
      ctx.beginPath();

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const waveOffset = prefersReducedMotion
          ? 0
          : Math.sin(time + p.homeX * 0.012 + p.homeY * 0.01) * 1.1;

        const targetX =
          p.homeX +
          Math.cos(p.scatterAngle) * p.scatterDist * scatterFactor +
          waveOffset;
        const targetY =
          p.homeY +
          Math.sin(p.scatterAngle) * p.scatterDist * scatterFactor -
          scatterFactor * 36;

        if (!prefersReducedMotion && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repulseRadius * repulseRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const strength = (repulseRadius - dist) / repulseRadius;
            const force = strength * strength * 24;
            const swirl = Math.sin(p.scatterAngle) * strength * 4;
            p.vx += (dx / dist) * force + swirl;
            p.vy += (dy / dist) * force - swirl * 0.6;
          }
        }

        p.vx += (targetX - p.x) * 0.095;
        p.vy += (targetY - p.y) * 0.095;
        p.vx *= 0.8;
        p.vy *= 0.8;
        p.x += p.vx;
        p.y += p.vy;

        ctx.moveTo(p.x + dotRadius, p.y);
        ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
      }

      ctx.fill();
    };

    animationId = requestAnimationFrame(render);

    const handleResize = () => buildParticles();
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
      window.removeEventListener('pointermove', handleWindowPointerMove);
      document.removeEventListener('mouseleave', handleWindowPointerLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block pointer-events-none"
      aria-label="Interactive halftone code symbol"
    />
  );
};
