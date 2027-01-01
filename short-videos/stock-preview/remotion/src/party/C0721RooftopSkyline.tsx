import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pesta bumbung bandar waktu senja biru. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 860, '#16306a', '#2f5a9a', '#7a8ac0', '#f0b890'); c.fillRect(0, 0, W, H); el(c, 420, 620, 120, 120, '#ffe0b0'); const r = mulberry32(12); for (let L = 0; L < 3; L++) { let x = -40; while (x < W) { const w = 90 + r() * 110, h = [420, 340, 210][L] + r() * [260, 250, 140][L]; rr(c, x, 900 - h, w, h, 0, ['#5a7ab8', '#34549a', '#1f3a7a'][L]); rr(c, x + w * 0.68, 900 - h, w * 0.32, h, 0, ['#4f6eae', '#2c4a8c', '#1a326c'][L]); if (r() > 0.5) { rr(c, x + w * 0.3, 870 - h, w * 0.4, 40, 0, ['#5a7ab8', '#34549a', '#1f3a7a'][L]); ln(c, x + w * 0.5, 870 - h, x + w * 0.5, 810 - h, ['#5a7ab8', '#34549a', '#1f3a7a'][L], 5); } x += w + 6; } } };
const draw = (c: C, t: number) => {
  for (let i = 0; i < 260; i++) { const r = mulberry32(i + 40), x = Math.floor(r() * 64) * 30 + 8, y = 420 + Math.floor(r() * 14) * 32, o = 0.5 + 0.5 * Math.sign(wave(t, 1 + (i % 3), r()) + 0.5); rr(c, x, y, 12, 17, 1, al(i % 5 ? '#ffd58a' : '#a8d8ff', 0.25 + 0.6 * o)); }
  rr(c, 0, 826, W, 270, 0, '#14265a'); for (let i = 0; i < 24; i++) { rr(c, i * 84 + 4, 790, 78, 42, 0, i % 2 ? '#1c3270' : '#203880'); } rr(c, 0, 780, W, 16, 0, '#2c4a9a'); for (let i = 0; i < 16; i++) { const a = (i - 7.5); pl(c, [[960 + a * 130, 832], [960 + (a + 1) * 130, 832], [960 + (a + 1) * 220, 1090], [960 + a * 220, 1090]], i % 2 ? '#1a2f6a' : '#162a60'); } [150, 720, 1290, 1800].forEach((x) => rr(c, x - 7, 330, 14, 470, 3, '#0c1a40')); const sg = (i: number, u: number) => { const X = [150, 720, 1290, 1800]; return [lp(X[i], X[i + 1], u), 340 + 96 * 4 * u * (1 - u) + 5 * wave(t, 2, u + i * 0.3)]; }; for (let i = 0; i < 3; i++) { cv(c, Array.from({length: 19}, (_, j) => sg(i, j / 18)), '#0c1a40', 5); for (let j = 1; j < 9; j++) { const [x, y] = sg(i, j / 9), k = 0.75 + 0.25 * wave(t, 3, i * 0.4 + j * 0.37); gl(c, x, y + 20, 74, '#ffb84a', 0.65 * k); ln(c, x, y, x, y + 10, '#0c1a40', 5); el(c, x, y + 22, 12, 15, mix('#d89a3a', '#fff6d0', k)); } }
  for (let i = 0; i < 8; i++) { const u = fr(t * 2 + i / 8), s = 24 + 80 * u; el(c, 1500 + 40 * Math.sin(u * 6 + i) + u * 90, 770 - u * 330, s, s * 0.8, al('#dfe6ff', 0.34 * (1 - u) * ss(0, 0.1, u))); } at(c, 1500, 960, 0, 1, () => { sd(c, 0, 66, 130, 14, 0.5); ln(c, -50, -30, -84, 62, '#0c1a40', 11); ln(c, 50, -30, 84, 62, '#0c1a40', 11); P(c, 'M-110 -96H110Q104 0 0 0T-110 -96Z', '#e8504a'); rr(c, -118, -108, 236, 16, 6, '#0c1a40'); P(c, 'M-108 -150Q0 -260 120 -190', null, '#c83a3a', 0.01); [-60, -16, 28, 70].forEach((d, i) => { rr(c, d - 15, -124, 32, 15, 7, i % 2 ? '#c8703a' : '#8a4a2a'); }); gl(c, 0, -104, 130, '#ff8a3a', 0.5 + 0.1 * wave(t, 7)); });
  const sofa = (x: number, f: number, q: string, l: string) => at(c, x, 950, 0, [f, 1], () => { sd(c, 0, 60, 250, 14, 0.5); rr(c, -210, -110, 400, 110, 26, q); rr(c, -230, -50, 70, 106, 22, l); rr(c, 150, -50, 70, 106, 22, l); rr(c, -170, -24, 330, 66, 16, l); ln(c, -5, -20, -5, 40, q, 6); at(c, -110, -56, -0.2, 1, () => rr(c, -36, -36, 72, 72, 12, '#ffd58a')); at(c, 96, -54, 0.2, 1, () => rr(c, -34, -34, 68, 68, 12, '#ffffff')); }); sofa(480, 1, '#e8785a', '#f4937a'); sofa(1010, 1, '#2f9a9a', '#4ab8b4'); rr(c, 640, 1000, 230, 14, 6, '#ffe0b0'); [680, 830].forEach((x) => ln(c, x, 1012, x, 1066, '#0c1a40', 9)); [[700, '#ffb84a'], [760, '#ff7a8a'], [815, '#8ae0c8']].forEach(([x, q], i) => { const X = x as number; P(c, `M${X - 17} 938H${X + 17}L${X + 12} 1000H${X - 12}Z`, '#ffffff55'); P(c, `M${X - 15} 954H${X + 15}L${X + 11} 998H${X - 11}Z`, q as string); ln(c, X + 3, 980, X + 16, 916, '#ffffff', 4); for (let j = 0; j < 3; j++) { const u = fr(t * 3 + j / 3 + i * 0.2); el(c, X - 6 + j * 6, 994 - u * 36, 2.4, 2.4, al('#ffffff', 1 - u)); } });
  [[90, 1.1], [1790, 1.2], [1250, 0.7]].forEach(([x, s], k) => at(c, x, 1040, 0, s, () => { for (let i = 0; i < 9; i++) at(c, 0, -76, (i - 4) * 0.33 + 0.05 * wave(t, 2, i * 0.1 + k * 0.3), 1, () => P(c, 'M0 0C-24 -60 -16 -150 0 -190C16 -150 24 -60 0 0Z', i % 2 ? '#1f7a6a' : '#2f9a80')); pl(c, [[-50, -84], [50, -84], [36, 26], [-36, 26]], '#f4f0e8'); pl(c, [[10, -84], [50, -84], [36, 26], [10, 26]], '#d0ccd8'); }));
};
export const C0721RooftopSkyline: React.FC = stage(bg, draw);
