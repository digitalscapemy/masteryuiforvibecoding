import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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

export const G0268CanolaContour: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const col = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), P = ['#ffdf2b', '#8ccf4a', '#ffd000', '#4fae4a', '#ffe95c', '#3c9a4c'].map(col);
    px(g, 1280, 720, (u, v) => { const x = u * 1.7778; const hz = 0.27 + 0.03 * Math.sin(x * 3.1) + 0.016 * Math.sin(x * 7 + 1); if (v < hz) { const far = 0.245 + 0.022 * Math.sin(x * 4 + 2); if (v > far) return [150, 196, 186]; const k = v / 0.27; return [lerp(84, 205, k), lerp(176, 234, k), lerp(232, 244, k)]; }
      const d = (v - hz) / (1 - hz), z = 1 / (0.16 + d * 0.9), X = (x - 0.9) * z * 1.1, Z = z * 3.1; const h = Math.sin(X * 0.9 + Z * 0.5) * 0.9 + Math.sin(X * 1.7 - Z * 0.8 + 1) * 0.45 + Math.sin(Z * 1.3 + 2) * 0.6, hx = Math.cos(X * 0.9 + Z * 0.5) * 0.81 + Math.cos(X * 1.7 - Z * 0.8 + 1) * 0.76; const q = h * 2.1 + Z * 1.1 + 0.16 * Math.sin(TAU * t + X * 1.4), i = Math.floor(q), f = q - i, c = P[((i % 6) + 6) % 6], yl = ((i % 2) + 2) % 2 === 0; let L = 0.94 + hx * 0.13; const cs = ns(X * 0.55 + 40 - 0 * t, Z * 0.5 + 10), cl = Math.sin(TAU * (X * 0.16 + Z * 0.05 - t) + cs * 4); L *= 1 - 0.26 * ss(0.35, 0.75, cl); const ed = Math.min(f, 1 - f); if (ed < 0.04) L *= 0.8; const rw = Math.sin(q * 46) * 0.05 * (d > 0.12 ? 1 : 0), sp = yl ? (ns(X * 90, Z * 90) - 0.5) * 0.16 * Math.min(1, d * 3) : 0; L += rw + sp; const fog = Math.pow(1 - d, 4) * 0.5; return [lerp(c[0] * L, 190, fog), lerp(c[1] * L, 220, fog), lerp(c[2] * L, 190, fog)]; });
    for (let i = 0; i < 4; i++) { const q = fr(t + i / 4), x = -300 + q * 2520, y = 70 + (i % 2) * 78, s = 1 - (i % 2) * 0.3; g.fillStyle = 'rgba(255,255,255,.88)'; for (const [a, b, r] of [[-80, 10, 34], [-30, -10, 50], [34, -4, 44], [84, 12, 30]]) { g.beginPath(); g.ellipse(x + a * s, y + b * s, r * s * 1.4, r * s * 0.8, 0, 0, TAU); g.fill(); } }
    for (const [x, y, s] of [[300, 590, 0.9], [352, 604, 0.7], [1510, 520, 0.8], [1060, 800, 1.3], [1122, 818, 1]]) { g.fillStyle = 'rgba(30,70,40,.35)'; g.beginPath(); g.ellipse(x + 26 * s, y, 46 * s, 9 * s, 0, 0, TAU); g.fill(); g.fillStyle = '#5b4330'; g.fillRect(x - 4 * s, y - 30 * s, 8 * s, 32 * s); for (const [a, b, r, c] of [[0, -58, 34, '#2c7a44'], [-18, -44, 24, '#23693b'], [17, -46, 25, '#3b8f4e'], [-4, -72, 20, '#54a85a']] as [number, number, number, string][]) { g.fillStyle = c; g.beginPath(); g.arc(x + a * s + wave(t, 1, x / 900) * 2, y + b * s, r * s, 0, TAU); g.fill(); } }
  };
  return <Cv draw={draw} />;
};
