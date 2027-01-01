import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu malam menayang bintang berputar di bilik bayi. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 830, '#4a4270', '#5f5688', '#756a9a'); c.fillRect(0, 0, W, 840); for (let i = 0; i < 24; i++) rr(c, i * 84, 0, 42, 840, 0, '#ffffff07'); rr(c, 0, 816, W, 30, 0, '#8a80ac'); rr(c, 0, 846, W, 240, 0, lg(c, 0, 846, 0, H, '#4a3f66', '#332b4e')); for (let j = 0; j < 4; j++) ln(c, 0, 880 + j * 54, W, 880 + j * 54, '#2a2342', 3); el(c, 960, 990, 620, 62, '#6a5f8e'); el(c, 960, 990, 580, 54, null, '#8a80ac', 5); rr(c, 1560, 220, 250, 330, 14, '#8a80ac'); rr(c, 1576, 236, 218, 298, 8, lg(c, 0, 236, 0, 534, '#1f1c48', '#3a3a72')); el(c, 1716, 310, 27, 27, '#f8ecc0'); el(c, 1705, 303, 23, 23, '#25224f'); for (let i = 0; i < 14; i++) { const r = mulberry32(i); el(c, 1590 + r() * 190, 250 + r() * 260, 2, 2, '#ffffffcc'); } rr(c, 1678, 236, 13, 298, 0, '#8a80ac'); rr(c, 1576, 380, 218, 12, 0, '#8a80ac'); };
const draw = (c: C, t: number) => {
  const LX = 1010, LY = 760, CX = 1010, CY = 330; c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, LX, LY - 40, 980, al('#ffd88a', 0.42), al('#ffcf7a', 0.13), al('#ffcf7a', 0)); c.beginPath(); c.moveTo(LX, LY - 30); c.arc(LX, LY - 30, 1100, PI + 0.1, TAU - 0.1); c.closePath(); c.fill(); for (let i = 0; i < 14; i++) { const a = PI + 0.15 + fr(i / 14 + t / 14 * 2) * (PI - 0.3), w = 0.034, e = Math.sin((a - PI)); pl(c, [[LX, LY - 30], [LX + Math.cos(a - w) * 1100, LY - 30 + Math.sin(a - w) * 1100], [LX + Math.cos(a + w) * 1100, LY - 30 + Math.sin(a + w) * 1100]], rg(c, LX, LY, 1000, al('#ffe8a8', 0.24 * e), al('#ffe8a8', 0))); } c.restore(); for (let i = 0; i < 74; i++) { const r = mulberry32(i + 3), ring = i % 5, R = 190 + ring * 190 + r() * 110, n = ring % 2 ? -1 : 1, a = r() * TAU + TAU * t * n, x = CX + Math.cos(a) * R * 1.1, y = CY + Math.sin(a) * R * 0.66, o = 1 - ss(640, 800, y), s = (0.55 + r() * 0.85) * (0.75 + ring * 0.13), tw = 0.72 + 0.28 * wave(t, 3, r()); if (o <= 0 || x < -80 || x > W + 80) continue; gl(c, x, y, 62 * s, '#ffd88a', 0.42 * o * tw); at(c, x, y, a * 1 + r() * 6, s, () => { const q = al(i % 3 ? '#ffe9a8' : '#fff6d8', 0.92 * o * tw); if (i % 7 === 0) P(c, 'M8 -32A34 34 0 1 0 30 14A27 27 0 1 1 8 -32Z', q); else star(c, 0, 0, i % 4 ? 25 : 15, i % 4 ? 11 : 6.4, 5, 0, q); }); }
  const K = '#e8dcf4', KD = '#b4a4d0'; el(c, 480, 964, 360, 20, '#1f1a3488'); rr(c, 176, 640, 604, 74, 24, '#f8d8e0'); rr(c, 196, 620, 150, 62, 28, '#ffffff'); P(c, `M330 ${690}C360 ${632 + 5 * wave(t, 2)} 520 ${640 + 6 * wave(t, 2)} 780 680V740H330Z`, '#a89ae0'); for (let i = 0; i < 9; i++) star(c, 400 + i * 42, 690 + (i % 2) * 20, 9, 4, 5, 0, '#ffe9a8'); for (let i = 0; i < 13; i++) rr(c, 184 + i * 48, 580, 16, 300, 6, lg(c, 184 + i * 48, 0, 200 + i * 48, 0, K, KD)); rr(c, 160, 560, 640, 30, 14, K); rr(c, 160, 560, 640, 9, 5, '#ffffff'); rr(c, 160, 866, 640, 36, 10, KD); [160, 772].forEach((x) => { rr(c, x, 510, 32, 450, 10, lg(c, x, 0, x + 32, 0, '#f4ecfb', KD)); el(c, x + 16, 502, 21, 21, '#ffe9a8'); }); P(c, 'M480 -10V120', null, KD, 4); at(c, 480, 130, 0, 1, () => { el(c, 0, 0, 130, 17, null, K, 9); for (let i = 0; i < 5; i++) { const a = i * TAU / 5 + TAU * t, x = Math.cos(a) * 130, y = Math.sin(a) * 17, L = 74 + (i % 2) * 24; ln(c, x, y, x, y + L, KD, 3); at(c, x, y + L + 20, 0.1 * wave(t, 2, i * 0.2), 0.9 + 0.12 * Math.sin(a), () => i % 2 ? star(c, 0, 0, 29, 14, 5, 0, '#ffe9a8', '#e0b85a', 3) : P(c, 'M-34 14C-44 14 -44 -6 -30 -6C-28 -26 2 -28 8 -12C24 -20 40 -4 32 8C34 14 30 16 24 16Z', '#ffffff')); } }); rr(c, 870, 800, 280, 26, 8, '#c49a7a'); rr(c, 870, 800, 280, 8, 4, '#e4c0a0'); [[888, 0], [1116, 0]].forEach(([x]) => rr(c, x, 824, 17, 150, 5, '#a87c5c')); rr(c, 896, 886, 230, 16, 4, '#a87c5c'); for (let i = 0; i < 5; i++) rr(c, 912 + i * 24, 840 + (i % 2) * 8, 20, 46 - (i % 2) * 8, 3, ['#f0a8b8', '#a89ae0', '#ffe9a8', '#8ac0c8', '#f8d8c0'][i]); gl(c, LX, LY - 20, 240, '#ffe08a', 0.8 + 0.06 * wave(t, 3)); P(c, `M${LX - 62} 800Q${LX - 66} 770 ${LX - 54} 756H${LX + 54}Q${LX + 66} 770 ${LX + 62} 800Z`, lg(c, LX - 62, 0, LX + 62, 0, '#ffffff', '#c8bce0')); c.beginPath(); c.arc(LX, 758, 55, PI, TAU); c.fillStyle = rg(c, LX, 752, 62, '#fffdf0', '#ffe49a', '#f0b85a'); c.fill(); for (let i = 0; i < 7; i++) { const u = fr(i / 7 + t * 2 / 7), a = PI + u * PI, e = Math.sin(u * PI); star(c, LX - Math.cos(u * PI) * 42, 754 - 24 * e - (i % 2) * 13 * e, 9 * e, 4 * e, 5, 0, '#ffffff'); void a; } rr(c, LX - 60, 754, 120, 9, 4, '#f4ecfb'); at(c, 1400, 970, 0, 1, () => { const F = '#9a8cc0', g = (x: number, y: number, rx: number, ry: number, q = F) => el(c, x, y, rx, ry, rg(c, x - rx * 0.5, y - ry * 0.5, Math.max(rx, ry) * 1.8, mix(q, '#ffe8b8', 0.5), q, mix(q, '#2a2048', 0.34))); el(c, 0, 0, 130, 15, '#1f1a3488'); const br = 2 * wave(t, 2); [-1, 1].forEach((d) => g(d * 66, -24, 42, 30)); g(0, -74, 76, 80 + br); el(c, 0, -64, 46, 54, '#d8ccec'); [-1, 1].forEach((d) => { g(d * 72, -92, 24, 46); at(c, d * 34, -220 - br, d * 0.14 + 0.03 * wave(t, 2, 0.2), 1, () => { g(0, -46, 21, 62); el(c, 0, -40, 10, 46, '#f0b8c8'); }); }); g(0, -182 - br, 70, 60); [-1, 1].forEach((d) => { P(c, `M${d * 26 - 10} ${-186 - br}q10 10 20 0`, null, '#2a2048', 5); el(c, d * 42, -168 - br, 12, 8, '#f0a8b877'); }); el(c, 0, -170 - br, 7, 5, '#f0a8b8'); }); vg(c, 0.42);
};
export const C0797StarProjector: React.FC = stage(bg, draw);
