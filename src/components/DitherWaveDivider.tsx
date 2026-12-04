import React, { useEffect, useRef } from 'react';

interface DitherWaveDividerProps {
  direction: 'light-to-dark' | 'dark-to-light';
}

// 4x4 Bayer ordered dithering threshold matrix normalized to [0, 1]
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

export const DitherWaveDivider: React.FC<DitherWaveDividerProps> = ({ direction }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const width = canvas.parentElement?.clientWidth || window.innerWidth;
      const height = 136;
      const pixelSize = 3;

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const lightColor = '#F4F4F5';
      const darkColor = '#111113';

      // Fill base background
      ctx.fillStyle = direction === 'light-to-dark' ? lightColor : darkColor;
      ctx.fillRect(0, 0, width, height);

      const cols = Math.ceil(width / pixelSize);
      const rows = Math.ceil(height / pixelSize);

      ctx.fillStyle = direction === 'light-to-dark' ? darkColor : lightColor;

      for (let x = 0; x < cols; x++) {
        // Multi-harmonic organic wave matching screenshots 1 & 7
        const nx = (x * pixelSize) / Math.max(width, 900);
        const wave =
          Math.sin(nx * Math.PI * 3.1 + 0.4) * 0.14 +
          Math.sin(nx * Math.PI * 7.4 + 1.8) * 0.07 +
          Math.cos(nx * Math.PI * 13.0) * 0.03;

        const centerRatio = 0.48 + wave;

        for (let y = 0; y < rows; y++) {
          const ny = y / rows;
          // Distance from wave centerline mapped to [0, 1] probability
          const spread = 0.36;
          let t = (ny - (centerRatio - spread * 0.5)) / spread;
          if (direction === 'dark-to-light') {
            t = (ny - (centerRatio - spread * 0.5)) / spread;
          }
          const clamped = Math.max(0, Math.min(1, t));
          const threshold = BAYER_4X4[y % 4][x % 4];

          // Slight organic edge noise for crisp halftone feel
          const edgeNoise =
            Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 -
            Math.floor(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453);

          const probability = clamped * 0.88 + edgeNoise * 0.12;

          if (clamped >= 1 || (clamped > 0.02 && probability > threshold)) {
            ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
          }
        }
      }
    };

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, [direction]);

  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-[136px]" />
    </div>
  );
};
