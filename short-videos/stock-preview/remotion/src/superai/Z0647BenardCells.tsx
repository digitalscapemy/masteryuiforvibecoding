import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** sel perolakan heksagon dalam bendalir panas | naik di pusat turun di tepi */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const glc = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, al(col, a)); g.addColorStop(0.35, al(col, a * 0.42)); g.addColorStop(0.7, al(col, a * 0.1)); g.addColorStop(1, al(col, 0)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
/** Medan piksel resolusi rendah dibesarkan licin. f(x,y) dalam koordinat 1920x1080 -> [r,g,b]. */
const fld = (c: CanvasRenderingContext2D, q: number, f: (x: number, y: number, o: number[]) => void) => { const w = Math.round(W / q), h = Math.round(H / q), k = document.createElement('canvas'); k.width = w; k.height = h; const g = k.getContext('2d', {willReadFrequently: true})!, im = g.createImageData(w, h), d = im.data, o = [0, 0, 0]; for (let j = 0, i = 0; j < h; j++) for (let x = 0; x < w; x++, i += 4) { f((x + 0.5) * q, (j + 0.5) * q, o); d[i] = o[0]; d[i + 1] = o[1]; d[i + 2] = o[2]; d[i + 3] = 255; } g.putImageData(im, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(k, 0, 0, W, H); };

const SX = 300, SY = 259.8, HC: number[][] = []; for (let j = -1; j < 6; j++) for (let i = -1; i < 8; i++) HC.push([i * SX + (j & 1 ? SX / 2 : 0), j * SY + 20]); const near = (x: number, y: number) => { let a = 1e9, b = 1e9, k = 0; const j0 = Math.round((y - 20) / SY); for (let j = j0 - 1; j <= j0 + 1; j++) { const o = mod(j, 2) ? SX / 2 : 0, i0 = Math.round((x - o) / SX); for (let i = i0 - 1; i <= i0 + 1; i++) { const d = Math.hypot(x - i * SX - o, y - 20 - j * SY); if (d < a) { b = a; a = d; k = i * 7 + j * 13; } else if (d < b) b = d; } } return [a, b, k]; };
const P = R(8, 1500, (r) => ({h: HC[Math.floor(r() * HC.length)], a: r() * TAU, p: r(), k: r()}));
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
fld(c, 3, (x, y, o) => { const wx = x + 12 * Math.sin(y / 90 + TAU * t) + 8 * Math.sin(y / 41 - TAU * t), wy = y + 12 * Math.sin(x / 80 - TAU * t) + 7 * Math.sin(x / 37 + TAU * t), [a, b, k] = near(wx, wy), e = b - a, d = a / 150, rp = 0.5 + 0.5 * Math.cos(d * 13 - TAU * (t * 3 + (k % 5) * 0.2)), ed = Math.exp(-e / 15), m = Math.max(0, 1 - d); o[0] = 20 + 225 * m ** 1.1 + rp * 26 * (1 - ed); o[1] = 50 + 110 * m ** 2.6 + 50 * d + rp * 24; o[2] = 90 + 80 * m + 70 * d + rp * 22; const s = 1 - ed * 0.8; o[0] *= s; o[1] *= s; o[2] *= s; });
for (const p of P) { const u = mod(t * 3 + p.p), r = 12 + u * 138, x = p.h[0] + Math.cos(p.a) * r, y = p.h[1] + Math.sin(p.a) * r, f = Math.sin(Math.PI * u); c.strokeStyle = al(cm('#fff3d8', '#8ff5ee', u), f * 0.8); c.lineWidth = 1.5 + p.k * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x - Math.cos(p.a) * 13, y - Math.sin(p.a) * 13); c.stroke(); }
HC.forEach((h, i) => glc(c, h[0], h[1], 74 + 12 * wave(t, 3, i * 0.37), '#fff0c4', 0.6));
};

export const Z0647BenardCells: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
