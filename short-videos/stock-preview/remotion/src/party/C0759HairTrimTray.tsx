import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Dulang cukur jambul di atas kain songket ungu. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = '#3a1450'; c.fillRect(0, 0, W, H); for (let j = -1; j < 10; j++) for (let i = -1; i < 17; i++) { const x = i * 124 + (j % 2 ? 62 : 0), y = j * 124; at(c, x, y, 0, 1, () => { star(c, 0, 0, 34, 15, 8, 0, '#c8a04a'); star(c, 0, 0, 22, 10, 8, 0, '#5a2478'); el(c, 0, 0, 6, 6, '#f4d88a'); for (let k = 0; k < 4; k++) at(c, 0, 0, k * PI / 2 + PI / 4, 1, () => { pl(c, [[42, 0], [54, -9], [66, 0], [54, 9]], '#a8843a'); }); }); } for (let i = 0; i < 540; i++) ln(c, 0, i * 2, W, i * 2, i % 2 ? '#ffffff0a' : '#00000018', 1); bl(c, 40, (c) => { el(c, 990, 580, 560, 520, '#12041e99'); }); c.fillStyle = lg(c, 0, 0, W, H, '#ffffff22', '#ffffff00', '#0a021444'); c.fillRect(0, 0, W, H); const X = 960, Y = 540; c.save(); for (let i = 0; i < 40; i++) { const a = i * TAU / 40; el(c, X + Math.cos(a) * 476, Y + Math.sin(a) * 476, 42, 42, rg(c, X + Math.cos(a) * 476 - 10, Y + Math.sin(a) * 476 - 14, 56, '#ffffff', '#c4c8d4', '#7a7e90')); } c.restore(); el(c, X, Y, 478, 478, lg(c, X - 400, Y - 400, X + 400, Y + 400, '#f8f8fc', '#b0b4c4', '#eceef4', '#8a8ea0', '#d4d8e2')); el(c, X, Y, 410, 410, '#7a7e92'); el(c, X + 3, Y + 4, 402, 402, lg(c, X - 300, Y - 300, X + 300, Y + 300, '#c4c8d6', '#f4f6fa', '#b4b8c8', '#e4e6ee')); for (let i = 0; i < 48; i++) at(c, X, Y, i * TAU / 48, 1, () => P(c, 'M434 0C446 -16 462 -12 464 0C462 12 446 16 434 0Z', '#8a8ea0')); for (let i = 0; i < 24; i++) at(c, X, Y, i * TAU / 24, 1, () => P(c, 'M300 0C330 -26 370 -22 392 0C370 22 330 26 300 0Z', null, '#9a9eb066', 4)); };
const draw = (c: C, t: number) => {
  const X = 960, Y = 540; const sd2 = (x: number, y: number, r: number) => el(c, x + 12, y + 18, r, r, '#3a3a5a55'); const bw = (x: number, y: number, r: number, f: () => void) => { sd2(x, y, r + 6); el(c, x, y, r, r, lg(c, x - r, y - r, x + r, y + r, '#ffffff', '#9ca0b2', '#e8eaf0')); el(c, x, y, r - 13, r - 13, '#6a6e82'); c.save(); c.beginPath(); c.arc(x, y, r - 17, 0, TAU); c.clip(); f(); c.restore(); };
  bw(780, 400, 168, () => { c.fillStyle = rg(c, 740, 360, 240, '#e8f8fc', '#a8d8e4', '#6aa8bc'); c.fillRect(600, 220, 360, 360); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); el(c, 800, 420, 150 * u, 150 * u, null, al('#ffffff', 0.8 * (1 - u) * ss(0, 0.1, u)), 6); el(c, 800, 420, 150 * u + 7, 150 * u + 7, null, al('#4a8aa4', 0.3 * (1 - u) * ss(0, 0.1, u)), 4); } for (let i = 0; i < 15; i++) { const r = mulberry32(i + 3), a = r() * TAU + 0.4 * wave(t, 1, r()), d = 30 + r() * 105, x = 780 + Math.cos(a) * d, y = 400 + Math.sin(a) * d; at(c, x, y, r() * 6 + 0.3 * wave(t, 1, r()), 0.9 + r() * 0.4, () => { el(c, 3, 5, 22, 15, '#3a6a7a33'); P(c, 'M-22 4C-20 -16 12 -22 24 -4C22 14 -8 22 -22 4Z', ['#d83a5a', '#f07a94', '#ffffff', '#f4b0c0'][i % 4]); P(c, 'M-14 2Q2 -10 16 -3', null, '#ffffff66', 3); }); } });
  bw(1160, 380, 140, () => { c.fillStyle = '#f4f0e4'; c.fillRect(1000, 220, 320, 320); for (let i = 0; i < 90; i++) { const r = mulberry32(i + 40), a = r() * TAU, d = Math.sqrt(r()) * 120; at(c, 1160 + Math.cos(a) * d, 380 + Math.sin(a) * d, r() * 6, 1, () => el(c, 0, 0, 11, 4.6, i % 3 ? '#f8c83a' : '#e8a82a', '#b87a1a', 1.5)); } });
  sd2(1170, 690, 150); el(c, 1170, 690, 146, 146, rg(c, 1130, 640, 230, '#c4e488', '#7cb84a', '#3f7a2c')); for (let i = 0; i < 14; i++) at(c, 1170, 690, i * TAU / 14, 1, () => P(c, 'M92 -6L140 -14L140 12L92 6Z', '#4a8a3444')); el(c, 1170, 690, 92, 92, '#fdf8e8', '#d8c894', 7); el(c, 1170, 690, 66, 66, rg(c, 1150, 670, 90, '#ffffff', '#dceef0', '#a8ccd4')); el(c, 1170, 690, 40 + 20 * fr(t * 2), 40 + 20 * fr(t * 2), null, al('#ffffff', (1 - fr(t * 2)) * ss(0, 0.1, fr(t * 2))), 4); el(c, 1146, 664, 15, 9, '#ffffff'); for (let i = 0; i < 9; i++) { const a = i * TAU / 9; at(c, 1170 + Math.cos(a) * 118, 690 + Math.sin(a) * 118, a, 0.72, () => { for (let k = 0; k < 5; k++) at(c, 0, 0, k * TAU / 5, 1, () => P(c, 'M0 0C-12 -12 -10 -28 0 -32C10 -28 12 -12 0 0Z', '#ffffff')); el(c, 0, 0, 7, 7, '#f8d84a'); }); }
  const op = 0.17 + 0.1 * wave(t, 2); at(c, 800, 720, 0.55, 1, () => { [[1, 0], [-1, 0], [1, 1], [-1, 1]].forEach(([d, L]) => { c.save(); if (!L) c.translate(8, 15); const q = L ? null : '#3a3a5a44'; at(c, 0, 0, d * op, 1, () => { P(c, `M${-d * 8} 10L0 -210Q${d * 20} -110 ${d * 12} 10Z`, q || lg(c, -14, 0, 18, 0, '#ffffff', '#b8bccc', '#8a8ea4')); P(c, `M0 4C${d * 6} 50 ${d * 14} 70 ${d * 22} 92`, null, q || '#e0b04a', 17); el(c, d * 46, 140, 38, 52, null, q || lg(c, 0, 90, 0, 190, '#ffe8a0', '#d8a03a', '#a8741e'), 15, d * -0.3); }); c.restore(); }); el(c, 0, 4, 12, 12, rg(c, -3, 0, 15, '#fff8d8', '#c8902a')); at(c, 0, 70, 0.05 * wave(t, 2), 1, () => { [-1, 1].forEach((d) => { P(c, `M0 0C${d * 30} -60 ${d * 110} -56 ${d * 96} 0C${d * 84} 40 ${d * 30} 26 0 0Z`, lg(c, 0, -50, 0, 30, '#b47ae0', '#7a3ab0')); P(c, `M0 0Q${d * 46} 60 ${d * (60 + 8 * wave(t, 2, 0.2))} 130L${d * 32} 116L${d * 20} 138Q${d * 10} 60 0 0Z`, '#8a48c0'); P(c, `M${d * 20} -14Q${d * 60} -36 ${d * 80} -10`, null, '#e0c0f8', 5); }); el(c, 0, 0, 17, 17, '#c490ec'); }); });
  for (let i = 0; i < 22; i++) { const r = mulberry32(i + 200), a = i * TAU / 22 + r() * 0.2, d = 330 + r() * 46; const x = X + Math.cos(a) * d, y = Y + Math.sin(a) * d; if (Math.hypot(x - 780, y - 400) < 190 || Math.hypot(x - 1170, y - 690) < 176 || Math.hypot(x - 1160, y - 380) < 164) continue; at(c, x, y, i, 0.9, () => { el(c, 4, 6, 24, 20, '#3a3a5a44'); for (let k = 0; k < 5; k++) at(c, 0, 0, k * TAU / 5, 1, () => P(c, 'M0 0C-14 -12 -12 -28 0 -33C12 -28 14 -12 0 0Z', i % 2 ? '#ffffff' : '#f0c8ec')); el(c, 0, 0, 7, 7, '#f8d84a'); }); } for (let i = 0; i < 20; i++) { const a = i * TAU / 20 + 0.1, k = Math.max(0, wave(t, 2, i * 0.37)) ** 3; gl(c, X + Math.cos(a) * 468, Y + Math.sin(a) * 468, 46 * k, '#ffffff', k); star(c, X + Math.cos(a) * 468, Y + Math.sin(a) * 468, 26 * k, 3 * k, 4, 0, '#ffffff'); } for (let i = 0; i < 26; i++) { const r = mulberry32(i + 500), k = Math.max(0, wave(t, 3, r())) ** 4, x = r() * W, y = r() * H; if (Math.hypot(x - X, y - Y) > 530) star(c, x, y, 17 * k, 3 * k, 4, 0, '#ffe8a8'); } vg(c, 0.4);
};
export const C0759HairTrimTray: React.FC = stage(bg, draw);
