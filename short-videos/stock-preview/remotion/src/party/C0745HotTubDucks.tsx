import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Tab panas berasap dengan itik getah di luar kabin salji. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 760, '#3f5a8a', '#7a90b8', '#d0c8d8', '#f4d8c8'); c.fillRect(0, 0, W, H); const r = mulberry32(6); bl(c, 7, (c) => { pl(c, [[-40, 640], [300, 300], [520, 480], [800, 230], [1180, 640]], '#a8b4d0'); pl(c, [[300, 300], [380, 420], [290, 400], [220, 420]], '#f4f4fa'); pl(c, [[800, 230], [920, 400], [800, 370], [690, 410]], '#f4f4fa'); }); for (let L = 0; L < 2; L++) for (let i = 0; i < 17; i++) { const x = i * 124 + r() * 60 - 40, h = 190 + r() * 130 + L * 40, y = 690 + L * 40; for (let k = 0; k < 4; k++) { const w = h * (0.34 - k * 0.065), yy = y - h * 0.22 * k; pl(c, [[x - w, yy], [x, yy - h * 0.38], [x + w, yy]], L ? '#2f5a5a' : '#5a7a88'); pl(c, [[x - w * 0.7, yy - h * 0.12], [x, yy - h * 0.38], [x + w * 0.5, yy - h * 0.19], [x + w * 0.1, yy - h * 0.16], [x - w * 0.2, yy - h * 0.1]], L ? '#eef2f8' : '#c8d4e4'); } } at(c, 1590, 720, 0, 1, () => { rr(c, -230, -230, 500, 260, 4, '#8a5a3c'); for (let i = 0; i < 7; i++) { rr(c, -236, -226 + i * 37, 512, 30, 15, lg(c, 0, -226 + i * 37, 0, -196 + i * 37, '#b07a50', '#6a4028')); } rr(c, -150, -170, 110, 110, 6, '#ffd884', '#4a2c1a', 10); ln(c, -95, -170, -95, -60, '#4a2c1a', 7); ln(c, -150, -115, -40, -115, '#4a2c1a', 7); rr(c, 60, -180, 110, 210, 6, '#5a3422', '#4a2c1a', 8); el(c, 146, -70, 7, 7, '#ffd884'); gl(c, -95, -115, 260, '#ffc45a', 0.55); pl(c, [[-290, -220], [20, -420], [330, -220]], '#5a3422'); P(c, 'M-310 -214C-300 -250 -40 -440 20 -446C80 -440 340 -250 350 -214C320 -196 290 -212 260 -224L20 -388L-220 -224C-250 -204 -290 -196 -310 -214Z', '#ffffff'); rr(c, 150, -430, 56, 110, 4, '#8a5a4a'); rr(c, 142, -444, 72, 22, 10, '#ffffff'); }); P(c, 'M0 740Q480 690 960 730T1920 720V1080H0Z', lg(c, 0, 700, 0, H, '#ffffff', '#e4eaf6', '#c8d4ea')); bl(c, 16, (c) => { el(c, 860, 1010, 540, 46, '#6a80b088'); for (let i = 0; i < 12; i++) P(c, `M${r() * W} ${800 + r() * 260}q120 -24 260 0`, null, '#a8b8dc44', 24); }); };
const duck = (c: C, x: number, y: number, s: number, f: number, h: number) => at(c, x, y, 0, [s * f, s], () => { P(c, 'M-58 0C-70 -38 -50 -46 -34 -30C0 -46 42 -44 56 -16C64 18 26 32 -4 32C-36 32 -56 26 -58 0Z', rg(c, 6, -18, 76, '#fff8b0', '#ffd52e', '#e8a01f')); P(c, 'M-26 -14C-4 -28 22 -18 18 2C4 16 -20 12 -26 -14Z', '#ffc21f'); el(c, 34, -50, 33, 32, rg(c, 24, -62, 46, '#fff8b0', '#ffd52e', '#eeab1f')); P(c, 'M58 -52C78 -58 86 -44 78 -40C68 -34 60 -38 56 -42Z', '#ff8a2a'); el(c, 44, -58, 6, 7.4, '#1a1a2a'); el(c, 46, -61, 2.3, 2.3, '#fff'); if (h === 0) { P(c, 'M2 -66C4 -104 62 -106 66 -68Q34 -80 2 -66Z', '#e8503f'); P(c, 'M0 -66Q34 -84 68 -66L66 -56Q34 -74 2 -56Z', '#ffffff'); el(c, 34, -100, 10, 10, '#ffffff'); } else if (h === 1) { P(c, 'M8 -30Q36 -12 62 -30L60 -18Q36 0 10 -18Z', '#3f7ad0'); P(c, 'M14 -20L4 20L22 18L26 -14Z', '#3f7ad0'); } });
const draw = (c: C, t: number) => {
  const X = 860, Y = 720, RX = 430, RY = 92; P(c, `M${X - RX} ${Y}L${X - RX + 30} ${Y + 250}A${RX - 30} ${RY} 0 0 0 ${X + RX - 30} ${Y + 250}L${X + RX} ${Y}Z`, '#8a5a38'); for (let i = 0; i < 26; i++) { const a0 = PI * i / 26, a1 = PI * (i + 1) / 26, f = (a: number, k: number) => [X - Math.cos(a) * (RX - 30 * k), Y + Math.sin(a) * RY + 250 * k], s = 0.5 + 0.5 * Math.cos((a0 + a1) / 2 - 1.1); pl(c, [f(a0, 0), f(a1, 0), f(a1, 1), f(a0, 1)], mix('#6a4026', '#d89a68', s * 0.85 + (i % 2) * 0.1), '#4a2c1a66', 2); } [0.2, 0.8].forEach((k) => { c.beginPath(); c.ellipse(X, Y + 250 * k, RX - 30 * k + 4, RY + 2, 0, 0.02, PI - 0.02); c.strokeStyle = '#4a4f5c'; c.lineWidth = 20; c.stroke(); c.strokeStyle = '#a8b0c0'; c.lineWidth = 5; c.stroke(); }); el(c, X, Y, RX + 12, RY + 10, '#a8703f'); el(c, X, Y - 4, RX + 12, RY + 10, lg(c, X - RX, 0, X + RX, 0, '#c88a58', '#f0bc88', '#b87a48')); el(c, X, Y + 2, RX - 24, RY - 12, lg(c, 0, Y - 80, 0, Y + 80, '#2f8ab0', '#6ad0dc')); c.save(); c.beginPath(); c.ellipse(X, Y + 2, RX - 24, RY - 12, 0, 0, TAU); c.clip(); for (let i = 0; i < 150; i++) { const r = mulberry32(i), a = r() * TAU, d = Math.sqrt(r()), u = fr(t * (2 + Math.floor(r() * 3)) + r()), s = (6 + r() * 15) * Math.sin(PI * u); el(c, X + Math.cos(a) * d * 400 + 20 * wave(t, 1, r()), Y + Math.sin(a) * d * 78, s, s * 0.62, '#ffffff99', '#ffffffdd', 2); } c.restore();
  const D = [0, 1, 2, 3, 4].map((i) => { const a = TAU * t + i * TAU / 5; return [Math.cos(a), Math.sin(a), i]; }).sort((a, b) => a[1] - b[1]); D.forEach(([cx, sy, i]) => { const x = X + cx * 290, y = Y + sy * 48 - 12 + 5 * wave(t, 4, i * 0.3); el(c, x, y + 26, 66, 12, '#1f6a9055'); duck(c, x, y, 0.86 + 0.16 * sy, sy > 0 ? -1 : 1, i % 3); }); c.beginPath(); c.ellipse(X, Y - 4, RX + 12, RY + 10, 0, 0.06, PI - 0.06); c.strokeStyle = lg(c, X - RX, 0, X + RX, 0, '#c88a58', '#f6c898', '#b87a48'); c.lineWidth = 21; c.stroke(); P(c, `M${X - RX - 20} ${Y - 12}C${X - RX - 10} ${Y - 46} ${X - RX + 60} ${Y - 70} ${X - RX + 130} ${Y - 80}C${X - RX + 110} ${Y - 62} ${X - RX + 30} ${Y - 30} ${X - RX + 16} ${Y + 12}Q${X - RX - 12} ${Y + 20} ${X - RX - 20} ${Y - 12}Z`, '#ffffff'); [0, 1, 2].forEach((i) => rr(c, 1330 + i * 12, 900 - i * 56, 210 - i * 24, 52, 8, lg(c, 0, 900 - i * 56, 0, 952 - i * 56, '#d89a68', '#8a5a38'))); rr(c, 1324, 886, 222, 20, 10, '#ffffff');
  for (let i = 0; i < 15; i++) { const u = fr(t * 2 + i / 15), x = X + Math.sin(i * 2.4) * 330 + 60 * Math.sin(u * 5 + i), y = Y - 50 - u * 440; gl(c, x, y, 90 + 130 * u, '#ffffff', 0.34 * Math.sin(PI * u), false); } for (let i = 0; i < 130; i++) { const r = mulberry32(i + 300), sp = 1 + Math.floor(r() * 2), u = fr(t * sp + r()), s = 2 + r() * 6; el(c, r() * W + 40 * wave(t, 1, r()), -20 + u * 1120, s, s, al('#ffffff', 0.5 + r() * 0.5)); }
};
export const C0745HotTubDucks: React.FC = stage(bg, draw);
