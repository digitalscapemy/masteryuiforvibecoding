import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Talam nasi kunyit kenduri di atas tikar mengkuang. */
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

const bg = (c: C) => { c.fillStyle = '#d8c890'; c.fillRect(0, 0, W, H); const S = 40; for (let j = 0; j < 28; j++) for (let i = 0; i < 49; i++) { const g = Math.abs((i % 12) - 6) + Math.abs((j % 12) - 6), q = g === 4 || g === 0 ? '#3f8a5a' : g === 2 ? '#c85a3a' : '#e4d6a0', h = (i + j) % 2; rr(c, i * S - 20, j * S - 20, S - 2, S - 2, 3, h ? lg(c, i * S - 20, 0, i * S + 20, 0, mix(q, '#ffffff', 0.16), q, mix(q, '#4a3a10', 0.2)) : lg(c, 0, j * S - 20, 0, j * S + 20, mix(q, '#ffffff', 0.16), q, mix(q, '#4a3a10', 0.2))); } bl(c, 34, (c) => el(c, 990, 580, 470, 450, '#2a1e0a88')); const X = 960, Y = 540; el(c, X, Y, 440, 440, lg(c, X - 400, Y - 400, X + 400, Y + 400, '#fff0b8', '#c8963a', '#f4d27a', '#a87424')); el(c, X, Y, 404, 404, '#8a5c1a'); el(c, X + 3, Y + 4, 396, 396, '#e4b85a'); for (let i = 0; i < 60; i++) at(c, X, Y, i * TAU / 60, 1, () => el(c, 421, 0, 8, 8, '#fff0b8', '#a87424', 3)); for (let i = 0; i < 9; i++) at(c, X, Y, i * TAU / 9 + 0.2, 1, () => { P(c, 'M0 -120L392 -66Q404 0 392 70L0 120Z', i % 2 ? '#3f9a4a' : '#4fae58'); ln(c, 0, 0, 394, 2, '#8ad07a', 7); for (let k = 0; k < 9; k++) { ln(c, 130 + k * 30, 0, 146 + k * 30, -84, '#2f7a3a66', 3); ln(c, 130 + k * 30, 0, 146 + k * 30, 84, '#2f7a3a66', 3); } }); el(c, X + 6, Y + 12, 250, 244, '#1a4a1a66'); el(c, X, Y, 244, 240, rg(c, X - 50, Y - 60, 330, '#ffe46a', '#f8c02e', '#d8901a')); const r = mulberry32(6); for (let i = 0; i < 1500; i++) { const a = r() * TAU, d = Math.sqrt(r()) * 238, x = X + Math.cos(a) * d, y = Y + Math.sin(a) * d * 0.98, l = 1 - Math.hypot(x - X + 60, y - Y + 70) / 330; at(c, x, y, r() * TAU, 1, () => { rr(c, -9, -3, 18, 7, 3.5, '#b8740f55'); rr(c, -9, -4, 18, 6.4, 3.2, mix('#f0a81e', '#fff4a8', cl(l * 0.9 + r() * 0.3 - 0.1))); }); } };
const draw = (c: C, t: number) => {
  const X = 960, Y = 540, A0 = TAU * t / 6; const egg = (x: number, y: number, a: number, s: number) => at(c, x, y, a, s, () => { el(c, 5, 8, 50, 38, '#7a4a0a55'); el(c, 0, 0, 50, 38, '#ffffff'); el(c, 5, 1, 24, 22, rg(c, 0, -4, 30, '#ffc84a', '#f08a1a')); el(c, -3, -6, 6, 4, '#fff4c8'); }); [0, 1, 2].forEach((i) => egg(X + Math.cos(i * 2.1 + 0.4) * 108, Y + Math.sin(i * 2.1 + 0.4) * 104, i * 2.1, 1)); for (let i = 0; i < 9; i++) { const a = i * TAU / 9; at(c, X + Math.cos(a) * 178, Y + Math.sin(a) * 174, a + 1.57, 1, () => { el(c, 3, 5, 25, 21, '#7a4a0a44'); el(c, 0, 0, 25, 21, '#c8ec9a', '#5aa83a', 6); el(c, 0, 0, 7, 5, '#f4ffe0'); }); } at(c, X, Y, 0.06 * wave(t, 1), 1, () => { for (let i = 0; i < 6; i++) at(c, 0, 0, i * TAU / 6, 1, () => P(c, 'M0 0C-13 -12 -18 -40 0 -62C18 -40 13 -12 0 0Z', i % 2 ? '#e8402e' : '#f0604a')); el(c, 0, 0, 13, 13, '#ffd86a'); });
  for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + A0, x = X + Math.cos(a) * 322, y = Y + Math.sin(a) * 322; el(c, x + 7, y + 11, 75, 75, '#0a2a0a66'); el(c, x, y, 73, 73, lg(c, x - 60, y - 60, x + 60, y + 60, '#ffffff', '#d8dce0')); el(c, x, y, 73, 73, null, '#3f7ab0', 4); const k = 0; void k; el(c, x, y, 57, 57, rg(c, x - 15, y - 18, 78, '#e8843a', '#b84a1a')); c.save(); c.beginPath(); c.arc(x, y, 56, 0, TAU); c.clip(); for (let j = 0; j < 4; j++) { const b = j * 1.7 + 0.4; at(c, x + Math.cos(b) * 25, y + Math.sin(b) * 25, b, 1, () => { rr(c, -20, -14, 40, 29, 11, '#6a2a10'); rr(c, -20, -17, 40, 28, 11, '#a8502a'); rr(c, -12, -12, 18, 7, 3, '#e89a6a'); }); } for (let j = 0; j < 7; j++) at(c, x + Math.cos(j * 2.4) * (12 + j * 5), y + Math.sin(j * 2.4) * (12 + j * 5), j, 1, () => P(c, 'M0 0q8 -10 16 0q-8 8 -16 0Z', '#5ab04a')); el(c, x - 24, y - 28, 15, 7, '#ffd8a066', null, 0, -0.7); c.restore(); }
  [[170, 200], [1750, 880], [180, 890], [1740, 190]].forEach(([x, y], i) => { const R = 124; el(c, x + 10, y + 16, R, R, '#2a1e0a66'); el(c, x, y, R, R, '#ffffff'); el(c, x, y, R - 12, R - 12, null, '#3f8a5a', 7); el(c, x, y, R - 34, R - 34, '#eef2ee'); at(c, x, y, (i % 2 ? -1 : 1) * 0.16 * wave(t, 1, i * 0.25), 1, () => { if (i === 0) for (let k = 0; k < 8; k++) at(c, Math.cos(k * 0.8) * 42, Math.sin(k * 0.8) * 42, k * 0.8, 1, () => { P(c, 'M-32 14A34 34 0 0 1 32 14Z', '#ff5a4a'); P(c, 'M-32 14A34 34 0 0 1 32 14', null, '#4aa84a', 9); }); else if (i === 1) { el(c, 0, 0, 78, 78, rg(c, -20, -24, 100, '#e8402e', '#a81a14')); for (let k = 0; k < 26; k++) el(c, Math.cos(k * 2.4) * k * 2.7, Math.sin(k * 2.4) * k * 2.7, 5, 3.4, '#ffd88a', null, 0, k); } else if (i === 2) for (let k = 0; k < 9; k++) at(c, (k % 3 - 1) * 44, (Math.floor(k / 3) - 1) * 44, 0.2, 1, () => { rr(c, -19, -17, 40, 40, 5, '#1a5a2a55'); rr(c, -20, -20, 40, 38, 5, k % 2 ? '#ffffff' : '#8ad07a'); rr(c, -20, 2, 40, 16, 5, k % 2 ? '#8ad07a' : '#4aa85a'); }); else { for (let k = 0; k < 7; k++) at(c, -44 + k * 15, 8 - Math.abs(k - 3) * 5, 0.4, 1, () => { P(c, 'M-14 -60Q20 -40 14 54Q-4 64 -14 50Q-4 -10 -14 -60Z', k % 2 ? '#ffe04a' : '#f8cc2e', '#b8862a', 2.5); }); } }); });
  for (let i = 0; i < 12; i++) { const u = fr(t * 2 + i / 12), a = i * 2.39996, d = 40 + (i % 4) * 46, x = X + Math.cos(a) * d + 30 * Math.sin(u * 6 + i), y = Y + Math.sin(a) * d - 170 * u; gl(c, x, y, 60 + 100 * u, '#ffffff', 0.3 * Math.sin(PI * u), false); } vg(c, 0.2);
};
export const C0762FeastPlatter: React.FC = stage(bg, draw);
