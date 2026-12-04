import React, { useEffect, useRef } from 'react';

interface GlobePoint {
  lat: number;
  lon: number;
  isLand: boolean;
}

type LonLat = [number, number];

// Accurate world continent & major landmass polygons in [lonDeg, latDeg]
const LAND_POLYGONS: LonLat[][] = [
  // Africa (clear Mediterranean coast, Nile Delta, Red Sea, Horn, Cape)
  [
    [-6, 35.8],
    [10, 37.1],
    [11.2, 33.2],
    [25, 31.6],
    [32.5, 31.3],
    [34.5, 28.0],
    [39.2, 21.0],
    [43.4, 12.6],
    [51.3, 11.9],
    [48.5, 4.0],
    [41.0, -2.0],
    [40.2, -11.0],
    [35.0, -18.5],
    [32.8, -26.0],
    [28.0, -33.0],
    [20.0, -34.8],
    [18.2, -34.0],
    [14.5, -22.5],
    [12.0, -14.0],
    [9.0, -4.0],
    [9.4, 4.2],
    [2.5, 6.2],
    [-8.0, 4.5],
    [-17.5, 14.7],
    [-16.2, 21.0],
    [-10.0, 30.0],
  ],
  // Madagascar
  [
    [49.2, -12.0],
    [50.4, -15.6],
    [47.5, -25.0],
    [44.0, -25.0],
    [44.4, -17.0],
  ],
  // Arabian Peninsula & Levant
  [
    [34.5, 28.0],
    [35.2, 33.4],
    [36.0, 36.8],
    [42.0, 37.2],
    [48.5, 30.0],
    [56.3, 26.2],
    [59.8, 22.5],
    [52.5, 16.2],
    [45.0, 12.8],
    [43.4, 12.6],
    [39.2, 21.0],
  ],
  // Europe (Iberia, France, Italy, Balkans, Scandinavia)
  [
    [-9.5, 37.0],
    [-9.2, 43.0],
    [-2.0, 43.4],
    [-4.5, 48.4],
    [2.0, 51.0],
    [8.0, 54.0],
    [8.5, 57.2],
    [12.2, 56.0],
    [10.5, 58.2],
    [5.0, 60.5],
    [10.0, 64.5],
    [18.0, 69.5],
    [28.0, 71.0],
    [42.0, 67.5],
    [58.0, 68.5],
    [60.0, 54.0],
    [48.0, 46.0],
    [38.0, 45.2],
    [33.0, 45.0],
    [29.0, 41.2],
    [24.0, 38.0],
    [22.5, 36.5],
    [19.5, 40.0],
    [16.0, 41.5],
    [18.4, 40.2],
    [16.0, 38.0],
    [14.2, 40.5],
    [12.4, 44.0],
    [9.2, 44.3],
    [5.0, 43.3],
    [3.0, 42.4],
    [-0.5, 38.0],
    [-5.6, 36.0],
  ],
  // Great Britain
  [
    [-5.5, 50.1],
    [-4.8, 54.5],
    [-5.8, 58.5],
    [-2.0, 58.5],
    [1.7, 52.6],
    [1.3, 51.1],
    [-3.0, 50.6],
  ],
  // Ireland
  [
    [-10.2, 51.6],
    [-10.0, 54.4],
    [-6.0, 55.1],
    [-6.2, 52.1],
  ],
  // Asia (Turkey, Central Asia, Siberia, India, China, SE Asia)
  [
    [27.0, 37.0],
    [28.5, 41.2],
    [41.5, 41.8],
    [48.0, 46.0],
    [60.0, 54.0],
    [58.0, 68.5],
    [75.0, 72.5],
    [105.0, 77.2],
    [135.0, 71.0],
    [172.0, 66.0],
    [162.0, 59.0],
    [142.0, 53.0],
    [135.0, 44.0],
    [129.0, 35.0],
    [126.0, 38.0],
    [122.0, 40.0],
    [120.5, 35.0],
    [121.0, 24.0],
    [109.0, 20.0],
    [109.2, 12.0],
    [103.8, 1.3],
    [100.0, 7.0],
    [96.0, 16.0],
    [91.0, 22.0],
    [85.0, 20.0],
    [80.0, 13.0],
    [77.5, 8.1],
    [72.8, 19.0],
    [68.0, 24.0],
    [61.0, 25.2],
    [56.5, 27.0],
    [48.5, 30.0],
    [42.0, 37.2],
    [36.0, 36.8],
  ],
  // Japan
  [
    [130.5, 31.5],
    [136.5, 34.2],
    [141.0, 38.2],
    [145.0, 44.0],
    [141.2, 45.2],
    [138.0, 39.0],
    [131.0, 34.0],
  ],
  // Sumatra & Borneo
  [
    [95.4, 5.5],
    [104.2, -1.0],
    [105.8, -5.8],
    [102.0, -4.0],
    [97.2, 2.0],
  ],
  [
    [109.0, 1.0],
    [117.2, 6.5],
    [118.2, 1.0],
    [116.0, -3.6],
    [110.2, -3.0],
  ],
  // Australia
  [
    [114.0, -22.0],
    [122.0, -17.0],
    [131.0, -12.0],
    [136.5, -12.2],
    [142.5, -10.8],
    [146.5, -18.2],
    [153.5, -28.0],
    [150.0, -37.5],
    [141.0, -38.5],
    [135.0, -34.0],
    [128.0, -32.0],
    [115.0, -34.2],
    [113.5, -26.0],
  ],
  // North America
  [
    [-168.0, 65.5],
    [-160.0, 71.0],
    [-135.0, 69.5],
    [-110.0, 69.0],
    [-95.0, 68.0],
    [-82.0, 63.0],
    [-78.0, 52.0],
    [-66.0, 60.0],
    [-56.0, 52.0],
    [-64.0, 44.0],
    [-70.0, 42.0],
    [-76.0, 35.0],
    [-80.2, 25.5],
    [-82.5, 28.0],
    [-90.0, 29.2],
    [-97.0, 26.0],
    [-96.0, 19.0],
    [-88.0, 21.5],
    [-83.0, 10.0],
    [-78.0, 8.0],
    [-85.0, 10.0],
    [-93.0, 15.0],
    [-105.0, 20.0],
    [-110.0, 24.0],
    [-117.0, 32.5],
    [-122.5, 37.8],
    [-124.5, 48.2],
    [-136.0, 58.0],
    [-152.0, 60.0],
    [-165.0, 60.0],
  ],
  // Greenland
  [
    [-52.0, 60.0],
    [-42.0, 60.2],
    [-20.0, 70.0],
    [-18.0, 81.2],
    [-50.0, 82.0],
    [-68.0, 76.0],
    [-53.0, 68.0],
  ],
  // South America
  [
    [-78.0, 9.0],
    [-72.0, 11.6],
    [-62.0, 10.5],
    [-50.0, 1.2],
    [-35.0, -6.0],
    [-38.5, -13.0],
    [-41.0, -22.0],
    [-48.0, -28.0],
    [-54.0, -34.0],
    [-65.0, -42.0],
    [-68.0, -54.0],
    [-74.0, -52.0],
    [-73.2, -42.0],
    [-71.2, -30.0],
    [-70.0, -18.0],
    [-81.0, -5.0],
    [-79.0, 2.0],
  ],
];

function pointInPolygon(lon: number, lat: number, poly: LonLat[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];

    const intersect =
      yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isEarthLand(lonDeg: number, latDeg: number): boolean {
  for (let i = 0; i < LAND_POLYGONS.length; i++) {
    if (pointInPolygon(lonDeg, latDeg, LAND_POLYGONS[i])) {
      return true;
    }
  }
  return false;
}

export const HalftoneGlobe: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const dragRef = useRef<{
    dragging: boolean;
    lastX: number;
    offsetLon: number;
  }>({
    dragging: false,
    lastX: 0,
    offsetLon: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let isVisible = true;
    let width = 460;
    let height = 460;

    // Dense Fibonacci sphere so Earth continent boundaries read with high clarity
    const points: GlobePoint[] = [];
    const total = 4400;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const lat = Math.asin(y);
      const rawLon = (goldenAngle * i) % (Math.PI * 2);
      const lon = rawLon > Math.PI ? rawLon - Math.PI * 2 : rawLon;
      const lonDeg = (lon * 180) / Math.PI;
      const latDeg = (lat * 180) / Math.PI;
      points.push({
        lat,
        lon,
        isLand: isEarthLand(lonDeg, latDeg),
      });
    }

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : 460;
      height = parent ? parent.clientHeight : 460;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    // Center initial view directly on Egypt (31.2°E -> -0.544 rad) and smoothly oscillate
    const EGYPT_CENTER_ROT = (-31.2 * Math.PI) / 180;
    const tiltLat = 0.42;
    const cosTilt = Math.cos(tiltLat);
    const sinTilt = Math.sin(tiltLat);
    const startTime = performance.now();

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (!isVisible) return;

      const t = (now - startTime) * 0.001;
      // Gentle oscillation centered around Egypt/EMEA + full user drag support
      const rotLon =
        EGYPT_CENTER_ROT + Math.sin(t * 0.28) * 0.45 + dragRef.current.offsetLon;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const R = Math.min(width, height) * 0.44;
      const pointer = pointerRef.current;

      // Subtle atmospheric globe outline & equator/prime arcs so Earth silhouette is crisp
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle ocean graticule dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (p.isLand || i % 7 !== 0) continue;

        const lon = p.lon + rotLon;
        const cosLat = Math.cos(p.lat);
        const x0 = cosLat * Math.sin(lon);
        const y0 = Math.sin(p.lat);
        const z0 = cosLat * Math.cos(lon);
        const y1 = y0 * cosTilt - z0 * sinTilt;
        const z1 = y0 * sinTilt + z0 * cosTilt;
        if (z1 < 0) continue;

        const sx = cx + x0 * R;
        const sy = cy - y1 * R;
        ctx.moveTo(sx + 0.8, sy);
        ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
      }
      ctx.fill();

      // Crisp bright continent dots with mouse scatter interaction
      ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        if (!p.isLand) continue;

        const lon = p.lon + rotLon;
        const cosLat = Math.cos(p.lat);
        const x0 = cosLat * Math.sin(lon);
        const y0 = Math.sin(p.lat);
        const z0 = cosLat * Math.cos(lon);

        const y1 = y0 * cosTilt - z0 * sinTilt;
        const z1 = y0 * sinTilt + z0 * cosTilt;

        if (z1 < -0.02) continue;

        let sx = cx + x0 * R;
        let sy = cy - y1 * R;

        if (pointer.active && !dragRef.current.dragging) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 88 * 88 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const push = ((88 - dist) / 88) * 14;
            sx += (dx / dist) * push;
            sy += (dy / dist) * push;
          }
        }

        const dotR = z1 > 0.45 ? 1.65 : 1.25;
        ctx.moveTo(sx + dotR, sy);
        ctx.arc(sx, sy, dotR, 0, Math.PI * 2);
      }
      ctx.fill();

      // Highlight pin directly on Egypt (Cairo: 30.0444°N, 31.2357°E)
      const egyptLat = (28.5 * Math.PI) / 180;
      const egyptLon = (31.2 * Math.PI) / 180 + rotLon;
      const px0 = Math.cos(egyptLat) * Math.sin(egyptLon);
      const py0 = Math.sin(egyptLat);
      const pz0 = Math.cos(egyptLat) * Math.cos(egyptLon);
      const py1 = py0 * cosTilt - pz0 * sinTilt;
      const pz1 = py0 * sinTilt + pz0 * cosTilt;

      if (pz1 > 0.05) {
        const pinX = cx + px0 * R;
        const pinY = cy - py1 * R;
        const pulse = (t * 1.4) % 1;

        // Animated radar pulse ring
        ctx.strokeStyle = `rgba(46, 77, 255, ${(1 - pulse) * 0.9})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(pinX, pinY, 7 + pulse * 18, 0, Math.PI * 2);
        ctx.stroke();

        // Crisp electric-blue halo + bright white center pin
        ctx.fillStyle = '#001EFF';
        ctx.beginPath();
        ctx.arc(pinX, pinY, 6.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(pinX, pinY, 2.7, 0, Math.PI * 2);
        ctx.fill();

        // Minimal pin callout label anchored to Egypt
        const tagX = pinX + 14;
        const tagY = pinY - 12;
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(pinX + 5, pinY - 4);
        ctx.lineTo(tagX, tagY);
        ctx.stroke();

        ctx.font = '600 11px "JetBrains Mono", monospace';
        const label = 'EGYPT';
        const textW = ctx.measureText(label).width;
        const pillW = textW + 14;
        const pillH = 20;

        ctx.fillStyle = '#001EFF';
        ctx.beginPath();
        ctx.roundRect(tagX, tagY - pillH / 2, pillW, pillH, 999);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, tagX + 7, tagY + 0.5);
      }
    };

    animId = requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={(e) => {
        dragRef.current.dragging = true;
        dragRef.current.lastX = e.clientX;
      }}
      onPointerMove={(e) => {
        if (dragRef.current.dragging) {
          const dx = e.clientX - dragRef.current.lastX;
          dragRef.current.lastX = e.clientX;
          dragRef.current.offsetLon += dx * 0.007;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      }}
      onPointerUp={() => {
        dragRef.current.dragging = false;
      }}
      onPointerLeave={() => {
        dragRef.current.dragging = false;
        pointerRef.current.active = false;
      }}
      className="w-full h-full block cursor-grab active:cursor-grabbing"
      aria-label="Interactive dotted Earth globe centered on Egypt"
    />
  );
};
