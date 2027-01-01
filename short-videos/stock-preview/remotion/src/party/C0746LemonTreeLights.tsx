import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pokok limau berlampu gaya jubin majolika. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const B = '#1f5ab0', DB = '#123a80', LB = '#8ab8e8', YE = '#ffd02e', OY = '#f0a01f', GR = '#4a9a5a', CR = '#fdfaf0', S = 180;
const bg = (c: C) => { c.fillStyle = CR; c.fillRect(0, 0, W, H); for (let j = 0; j < 7; j++) for (let i = 0; i < 12; i++) { const x = i * S - 120, y = j * S - 90, cx = x + S / 2, cy = y + S / 2, ed = i < 1 || i > 10 || j < 1 || j > 5; if (ed) { rr(c, x, y, S, S, 0, B); for (let k = 0; k < 4; k++) at(c, cx, cy, k * PI / 2, 1, () => { P(c, 'M0 -10C-36 -26 -34 -66 0 -78C34 -66 36 -26 0 -10Z', CR); P(c, 'M0 -20C-20 -32 -18 -56 0 -64C18 -56 20 -32 0 -20Z', YE); P(c, 'M30 -30Q62 -40 74 -74Q40 -62 30 -30Z', LB); }); el(c, cx, cy, 15, 15, YE, DB, 4); } else for (let k = 0; k < 4; k++) at(c, x + (k % 2) * S, y + (k > 1 ? 1 : 0) * S, 0, 1, () => { el(c, 0, 0, 12, 12, null, '#8ab8e855', 5); }); } for (let i = 0; i < 13; i++) ln(c, i * S - 120, 0, i * S - 120, H, '#c8c0a888', 4); for (let j = 0; j < 8; j++) ln(c, 0, j * S - 90, W, j * S - 90, '#c8c0a888', 4); const r = mulberry32(3); for (let i = 0; i < 50; i++) { const x = r() * W, y = r() * H; P(c, `M${x} ${y}l${r() * 30 - 15} ${r() * 30 - 15}l${r() * 20 - 10} ${r() * 20}`, null, '#8a8a9a22', 2); } };
const lem = (c: C, x: number, y: number, s: number, a: number) => at(c, x, y, a, s, () => { P(c, 'M0 -44C26 -46 42 -22 38 6C34 34 14 48 4 58C0 62 -4 62 -6 58C-18 48 -36 32 -38 6C-42 -22 -26 -44 0 -44Z', YE, DB, 6); P(c, 'M14 -34C32 -22 34 10 16 36C26 10 24 -14 14 -34Z', OY); P(c, 'M-22 -22Q-30 -6 -24 12', null, '#fff6b8', 8); ln(c, 0, -44, 2, -58, DB, 6); });
const draw = (c: C, t: number) => {
  const X = 1260; at(c, X, 900, 0, 1, () => { P(c, 'M-130 -110H130L96 90Q0 112 -96 90Z', '#e8804a', DB, 8); P(c, 'M-146 -140H146V-96H-146Z', '#f4a06a', DB, 8); for (let i = 0; i < 5; i++) { at(c, -84 + i * 42, -24, 0, 1, () => { star(c, 0, 0, 19, 8, 4, 0, CR); el(c, 0, 0, 5, 5, B); }); } P(c, 'M-110 30Q-82 50 -55 30T0 30T55 30T108 30', null, CR, 7); }); P(c, `M${X - 20} 770C${X - 10} 660 ${X - 26} 600 ${X - 14} 500H${X + 16}C${X + 30} 600 ${X + 12} 660 ${X + 24} 770Z`, '#a8703f', DB, 7); for (let i = 0; i < 4; i++) P(c, `M${X - 6} ${740 - i * 56}q10 -14 4 -34`, null, DB, 4); [[-1, 560, -170, 440], [1, 540, 180, 420], [-1, 500, -90, 330], [1, 490, 100, 310]].forEach(([, y0, dx, y1]) => P(c, `M${X} ${y0}Q${X + dx * 0.5} ${y0 - 20} ${X + dx} ${y1}`, null, '#a8703f', 15)); const LF: number[][] = []; for (let i = 0; i < 150; i++) { const r = mulberry32(i), a = r() * TAU, d = Math.sqrt(r()); LF.push([X + Math.cos(a) * d * 330, 360 + Math.sin(a) * d * 250, r() * TAU, 0.8 + r() * 0.55, r()]); } LF.forEach(([x, y, a, s, p], i) => at(c, x, y, a + 0.1 * wave(t, 2, p), s, () => { P(c, 'M0 0C20 -32 62 -36 92 0C62 30 20 28 0 0Z', i % 3 ? GR : i % 2 ? '#7ab86a' : '#2f7a48', DB, 4.5); P(c, 'M8 -2Q44 -10 80 0', null, i % 3 ? '#a8d88a' : CR, 4); })); for (let i = 0; i < 7; i++) { const r = mulberry32(i + 60), a = i * 0.9 + 0.4, d = 130 + r() * 150; at(c, X + Math.cos(a) * d, 360 + Math.sin(a) * d * 0.75, 0, 0.9, () => { for (let k = 0; k < 5; k++) at(c, 0, 0, k * TAU / 5, 1, () => P(c, 'M0 0C-13 -12 -11 -30 0 -36C11 -30 13 -12 0 0Z', '#ffffff', DB, 3.5)); el(c, 0, 0, 7, 7, YE); }); }
  [[-210, 300, 1.05], [-90, 200, 0.95], [70, 250, 1.1], [200, 340, 1], [-150, 450, 1.1], [20, 430, 1], [150, 490, 1.05], [-270, 420, 0.85], [280, 250, 0.85], [-10, 110, 0.85]].forEach(([dx, y, s], i) => lem(c, X + dx + 4 * wave(t, 2, i * 0.13), y + 60, s, 0.14 * wave(t, 2, i * 0.17))); const N = 52, sp = (u: number) => { const k = u * 5 * TAU, y = lp(120, 610, u), w = 330 * Math.sin(PI * (0.14 + u * 0.72)); return [X + Math.sin(k) * w, y + Math.cos(k) * 22, Math.cos(k)]; }; for (let i = 0; i < 180; i++) { const a = sp(i / 180), b = sp((i + 1) / 180); if (a[2] > -0.1) ln(c, a[0], a[1], b[0], b[1], DB, 4); } for (let i = 0; i < N; i++) { const [x, y, z] = sp((i + 0.5) / N); if (z < -0.1) continue; const k = 0.5 + 0.5 * Math.cos(TAU * (4 * t - i / 4)); gl(c, x, y + 10, 62, '#ffd86a', 0.75 * k, false); el(c, x, y + 10, 9, 12, mix('#f0b84a', '#fffbe0', k), DB, 3.5); }
  for (let i = 0; i < 2; i++) { const a = TAU * t * (i ? -1 : 1) + i * 2.4, x = X - 120 + Math.cos(a) * (360 + i * 60), y = 420 + Math.sin(a * 2) * 130, f = 0.35 + 0.65 * Math.abs(wave(t, 24, i * 0.3)); at(c, x, y, 0.3 * Math.sin(a), 0.9, () => { [-1, 1].forEach((k) => at(c, 0, 0, 0, [k * f, 1], () => { P(c, 'M0 0C14 -46 60 -50 62 -20C60 6 24 12 0 4Z', i ? YE : '#ffffff', DB, 5); P(c, 'M0 4C26 8 44 24 34 40C18 48 4 26 0 4Z', i ? OY : LB, DB, 5); })); rr(c, -4, -16, 8, 40, 4, DB); }); } c.fillStyle = lg(c, 0, 0, W, H, '#ffffff22', '#ffffff00', '#0a2a5a22'); c.fillRect(0, 0, W, H);
};
export const C0746LemonTreeLights: React.FC = stage(bg, draw);
