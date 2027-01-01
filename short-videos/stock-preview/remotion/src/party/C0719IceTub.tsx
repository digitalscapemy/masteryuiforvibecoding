import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Botol terapung dalam tab ais yang berkilau. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#ffb86a', '#ff9a5a', '#e8784a'); c.fillRect(0, 0, W, H); const r = mulberry32(3); bl(c, 24, (c) => { for (let i = 0; i < 40; i++) { const s = 30 + r() * 60; el(c, r() * W, r() * 620, s, s, al(['#ffe8b0', '#ffd08a', '#a8c86a'][i % 3], 0.2 + r() * 0.2)); } }); c.fillStyle = lg(c, 0, 800, 0, H, '#a8603a', '#6a3420'); c.fillRect(0, 800, W, 280); for (let i = 0; i < 6; i++) ln(c, 0, 806 + i * i * 9, W, 806 + i * i * 9, '#4a2012', 3 + i); bl(c, 20, (c) => el(c, 980, 1040, 800, 46, '#2a0f08bb')); };
const draw = (c: C, t: number) => {
  const BT: [number, number, number, string, string, number][] = [[430, 560, -0.24, '#3fa85a', '#c8f0a8', 0], [660, 500, 0.1, '#e8502f', '#ffc09a', 0.3], [900, 530, -0.08, '#f0a82e', '#fff0a8', 0.55], [1140, 490, 0.14, '#2f8ac0', '#b0e8f8', 0.2], [1370, 540, -0.12, '#c8407a', '#ffc0d8', 0.7], [1560, 570, 0.26, '#3fa85a', '#c8f0a8', 0.45]];
  const ice = (x: number, y: number, s: number, a: number, k: number) => { const b = 7 * wave(t, 2, k * 0.37), ra = a + 0.06 * wave(t, 2, k * 0.21); at(c, x, y + b, ra, s, () => { rr(c, -50, -50, 100, 100, 20, lg(c, -50, -50, 50, 50, '#ffffffee', '#cfeefaaa', '#8accec99', '#e8faffcc'), '#ffffffcc', 3); P(c, 'M-34 -30Q0 -44 34 -30M-34 -26Q-42 4 -32 32', null, '#ffffff', 6); P(c, 'M-14 8L10 -16L22 14L-4 26Z', '#ffffff55'); el(c, 20, -18, 5, 5, '#ffffff88'); const g = Math.max(0, wave(t, 3, k * 0.43)) ** 8; if (g > 0.03) { gl(c, -26, -30, 60, '#ffffff', g); ln(c, -26 - 32 * g, -30, -26 + 32 * g, -30, al('#ffffff', g), 3); ln(c, -26, -30 - 32 * g, -26, -30 + 32 * g, al('#ffffff', g), 3); } }); };
  for (let i = 0; i < 15; i++) { const r = mulberry32(i + 9); ice(310 + i * 96 + r() * 30, 660 + r() * 40, 0.9 + r() * 0.3, r() * 3, i); } BT.forEach(([x, y, a, q, l, p], k) => { const b = 11 * wave(t, 2, p), ra = a + 0.035 * wave(t, 1, p); at(c, x, y + b, ra, 1.05, () => { const d = 'M-25 -330H25V-240C25 -200 62 -180 62 -120V260H-62V-120C-62 -180 -25 -200 -25 -240Z'; P(c, d, lg(c, -62, 0, 62, 0, mix(q, '#10101a', 0.45), q, l, q, mix(q, '#10101a', 0.5))); rr(c, -31, -352, 62, 34, 6, lg(c, -31, 0, 31, 0, '#8a7a5a', '#fff3c8', '#a89060')); for (let i = 0; i < 9; i++) ln(c, -28 + i * 7, -348, -28 + i * 7, -322, '#6a5a3a66', 2); rr(c, -62, -60, 124, 150, 0, '#fff8e8'); el(c, 0, 14, 38, 38, q); star(c, 0, 14, 26, 11, 5, 0, '#fff8e8'); ln(c, -62, -46, 62, -46, q, 6); ln(c, -62, 76, 62, 76, q, 6); rr(c, -46, -130, 11, 360, 6, '#ffffff77'); for (let i = 0; i < 26; i++) { const r = mulberry32(i + k * 40), run = i % 6 === 0, u = fr(t * 1 + r()), X = -54 + r() * 108, Y = run ? -220 + u * 330 : -230 + r() * 440, s = run ? 7 : 3 + r() * 5; if (Math.abs(X) > 26 && Y < -180) continue; el(c, X, Y, s, s * (run ? 1.5 : 1.1), rg(c, X - s * 0.3, Y - s * 0.4, s * 1.5, '#ffffff', '#ffffff55', '#ffffff22')); if (run) ln(c, X, Y - 50 * u, X, Y, '#ffffff44', 4); } }); });
  [[560, 690, 0], [1260, 700, 1]].forEach(([x, y, k]) => at(c, x, y + 7 * wave(t, 2, k * 0.4), 0.2 * wave(t, 1, k * 0.3), 1, () => { el(c, 0, 0, 74, 66, '#ffc81f'); el(c, 0, 0, 65, 57, '#fff6c8'); for (let i = 0; i < 9; i++) at(c, 0, 0, i * TAU / 9, [1, 0.88], () => P(c, 'M0 -7L-17 -50Q0 -62 17 -50Z', '#ffdc4a')); })); for (let i = 0; i < 17; i++) { const r = mulberry32(i + 60); ice(280 + i * 88 + r() * 24, 742 + r() * 30, 0.95 + r() * 0.3, r() * 3, i + 20); }
  const M = lg(c, 200, 0, 1740, 0, '#5a6a74', '#c8d8e0', '#8a9ca8', '#eef6fa', '#a8bac4', '#d8e6ee', '#6a7c88'); P(c, 'M196 770H1744L1640 1050Q1630 1074 1590 1074H350Q310 1074 300 1050Z', M); P(c, 'M196 770H1744L1640 1050Q1630 1074 1590 1074H350Q310 1074 300 1050Z', lg(c, 0, 770, 0, 1074, '#ffffff22', '#00000000', '#1a2a3455')); [850, 990].forEach((y) => { const k = (y - 770) / 304, x0 = lp(196, 300, k), x1 = lp(1744, 1640, k); ln(c, x0, y, x1, y, '#5a6a7488', 9); ln(c, x0, y - 5, x1, y - 5, '#ffffff99', 4); }); rr(c, 180, 752, 1580, 32, 16, lg(c, 0, 752, 0, 784, '#ffffff', '#a8bac4', '#6a7c88')); [[240, 1], [1700, -1]].forEach(([x, s]) => { P(c, `M${x - s * 30} 800C${x - s * 130} 800 ${x - s * 130} 910 ${x - s * 6} 900`, null, '#5a6a74', 20); P(c, `M${x - s * 30} 797C${x - s * 126} 797 ${x - s * 126} 906 ${x - s * 6} 897`, null, '#e8f2f8', 8); }); for (let i = 0; i < 70; i++) { const r = mulberry32(i + 200), run = i % 5 === 0, u = fr(t * 2 + r()), x = 300 + r() * 1340, y = run ? 800 + u * 240 : 800 + r() * 240, s = 3 + r() * 7, o = run ? Math.sin(PI * u) : 1; el(c, x + 2, y + 3, s, s * 1.2, al('#2a3a44', 0.3 * o)); el(c, x, y, s, s * 1.2, al('#dff0f8', 0.8 * o)); el(c, x - s * 0.3, y - s * 0.4, s * 0.35, s * 0.35, al('#ffffff', o)); }
};
export const C0719IceTub: React.FC = stage(bg, draw);
