import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
/** Kira gambar piksel demi piksel pada resolusi kecil, kemudian besarkan licin. */
const px = (g: CanvasRenderingContext2D, w: number, h: number, f: (x: number, y: number) => number[], X = 0, Y = 0, WW = W, HH = H) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const k = c.getContext('2d', {willReadFrequently: true})!, m = k.createImageData(w, h);
  for (let j = 0, i = 0; j < h; j++) for (let u = 0; u < w; u++, i += 4) { const v = f((u + 0.5) / w, (j + 0.5) / h); m.data[i] = v[0]; m.data[i + 1] = v[1]; m.data[i + 2] = v[2]; m.data[i + 3] = v.length > 3 ? v[3] : 255; }
  k.putImageData(m, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(c, X, Y, WW, HH);
};
const ns = (x: number, y: number) => { const h = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; };

export const G0239SamphireMarsh: React.FC = () => {
  const t = useT();
  const f = useMemo(() => { const w = 240, h = 135, a = new Float32Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = i / 26, y = j / 26, u = x + ns(x * 1.3, y * 1.3 + 7) * 1.7, v = y + ns(x * 1.3 + 20, y * 1.3) * 1.7; const c1 = Math.abs(v - 2.7 - Math.sin(u * 1.1) * 0.95), c2 = Math.abs(u - 2.5 - Math.sin(v * 1.7) * 0.7), c3 = Math.abs(u - v * 0.7 - 4.2 + Math.sin(v * 2.1) * 0.4); a[j * w + i] = Math.min(1, Math.min(c1, c2 * 1.25 + 0.06, c3 * 1.4 + 0.1) * 0.62) * 0.66 + ns(x * 2.4, y * 2.4) * 0.3; } return {a, w, h}; }, []);
  const tide = 0.16 + 0.2 * (0.5 - 0.5 * Math.cos(TAU * t));
  const col = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const draw = (g: CanvasRenderingContext2D) => {
    const P2 = [['#e3d5b0', '#e3d5b0'], ['#c3cf8a', '#eba98c'], ['#9cc46c', '#e67f63'], ['#70ad5c', '#d4584f'], ['#4b9457', '#b63f4c'], ['#357d4e', '#962f47']].map(([a, b]) => [col(a), col(b)]);
    const S = (x: number, y: number) => { const X = Math.min(f.w - 2, Math.max(0, x * f.w - 0.5)), Y = Math.min(f.h - 2, Math.max(0, y * f.h - 0.5)), i = Math.floor(X), j = Math.floor(Y), u = X - i, v = Y - j, p = j * f.w + i; return (f.a[p] * (1 - u) + f.a[p + 1] * u) * (1 - v) + (f.a[p + f.w] * (1 - u) + f.a[p + f.w + 1] * u) * v; };
    px(g, 1200, 675, (u, v) => { const z = S(u, v), zs = S(u - 0.006, v - 0.011); if (z < tide) { const d = (tide - z) / tide, rp = Math.sin(TAU * (d * 5 - t * 4)) * 0.5 + 0.5, fo = ss(0.16, 0.0, d) * 0.9 + rp * 0.1, n = ns(u * 60 + Math.cos(TAU * t) * 2, v * 34 + Math.sin(TAU * t) * 2) * 14; return [lerp(70, 226, fo) + n - d * 40, lerp(138, 240, fo) + n - d * 34, lerp(164, 244, fo) + n - d * 16]; }
      const q = (z - 0.14) * 9.2, k = Math.min(5, Math.max(0, Math.floor(q))), k2 = Math.min(5, Math.max(0, Math.floor((zs - 0.14) * 9.2))), e = q - Math.floor(q); const rd = ss(0.25, 0.75, 0.5 + 0.5 * Math.sin(TAU * (t - u * 0.8 - v * 0.3) + ns(u * 7, v * 4) * 4)), c = P2[k][0].map((w, i) => lerp(w, P2[k][1][i], rd)); const sh = k2 > k ? 0.72 : 1, hi = e < 0.1 && k > 0 ? 1.16 : 1, sp = ns(u * 520, v * 290), dt = k > 0 && sp > 0.72 ? 1.18 : 1 - sp * 0.1; return [c[0] * sh * hi * dt, c[1] * sh * hi * dt, c[2] * sh * hi * dt]; });
    const r = mulberry32(4); for (let i = 0; i < 5; i++) { const q = fr(t + i / 5), x = -100 + q * 2120, y = 250 + i * 130 + Math.sin(q * 6) * 60, f2 = wave(t, 10, r()) * 9; g.fillStyle = 'rgba(20,40,40,.22)'; g.beginPath(); g.ellipse(x + 40, y + 60, 24, 6, 0, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, y, 20, 6, 0, 0, TAU); g.fill(); g.beginPath(); g.moveTo(x + 6, y); g.quadraticCurveTo(x - 2, y - 30 + f2, x - 22, y - 44 + f2); g.quadraticCurveTo(x - 14, y - 16, x - 8, y); g.quadraticCurveTo(x - 14, y + 16, x - 22, y + 44 - f2); g.quadraticCurveTo(x - 2, y + 30 - f2, x + 6, y); g.fill(); }
  };
  return <Cv draw={draw} />;
};
