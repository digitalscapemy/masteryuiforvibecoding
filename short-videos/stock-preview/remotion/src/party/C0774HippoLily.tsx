import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Anak badak air tidur di kolam teratai, papercut. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const sh = (c: C, f: () => void, d = 11, o = 0.3) => { c.save(); c.shadowColor = `rgba(20,16,50,${o})`; c.shadowBlur = d * 2.4; c.shadowOffsetX = d * 1.2; c.shadowOffsetY = d * 2; f(); c.restore(); };
const bg = (c: C) => { c.fillStyle = '#c8d8ec'; c.fillRect(0, 0, W, H); sh(c, () => el(c, 1480, 230, 118, 118, '#fdf0d4')); sh(c, () => P(c, 'M-60 560C200 380 420 420 640 500S1200 360 1500 440S1900 420 1980 480V1100H-60Z', '#a8bcd8')); sh(c, () => P(c, 'M-60 640C300 520 620 580 960 600S1600 520 1980 600V1100H-60Z', '#8aa89c')); sh(c, () => P(c, 'M-60 690C300 640 900 660 1200 680S1800 650 1980 680V1100H-60Z', '#4f8a8c')); };
const draw = (c: C, t: number) => {
  const reed = (x: number, h: number, k: number, q: string) => at(c, x, 730, 0.05 * wave(t, 2, k), 1, () => { P(c, `M-7 0Q${-16} ${-h * 0.5} ${8} ${-h}Q12 ${-h * 0.5} 7 0Z`, q); if (k > 0.4) rr(c, -4, -h - 40, 24, 92, 12, '#8a5a44'); }); [60, 120, 170, 220, 1700, 1750, 1810, 1870].forEach((x, i) => reed(x, 240 + (i * 67) % 130, fr(i * 0.37), i % 2 ? '#4a8a5c' : '#6aa870')); const br = wave(t, 2), X = 930, Y = 690 + 7 * br; for (let L = 0; L < 3; L++) sh(c, () => { let d = `M-60 1120V${730 + L * 100}`; for (let x = -60; x <= 1980; x += 40) d += `L${x} ${730 + L * 100 + 13 * Math.sin(x / 2040 * TAU * (3 + L) + TAU * t * (L % 2 ? 1 : -1))}`; if (L === 0) { P(c, d + 'V1120Z', '#5fa0a4'); return; } if (L === 1) hippo(c, t, X, Y, br); P(c, d + 'V1120Z', L === 1 ? '#4a8e9a' : '#397a8a'); }, 7, 0.24);
  for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); el(c, X - 20, 872, 420 + 330 * u, 46 + 40 * u, null, al('#c8ecec', 0.5 * (1 - u) * ss(0, 0.2, u)), 6); } [[240, 870, 1.1, 0], [520, 980, 1.3, 0.3], [1330, 1000, 1.35, 0.5], [1640, 880, 1.15, 0.7], [1010, 1040, 0.8, 0.2], [1850, 1010, 0.9, 0.9], [80, 1010, 0.8, 0.6]].forEach(([x, y, s, k], i) => at(c, x + 10 * wave(t, 1, k), y + 5 * wave(t, 2, k), 0.03 * wave(t, 2, k), [s, s], () => { sh(c, () => P(c, 'M0 0L118 -26C96 -60 20 -70 -50 -54C-120 -36 -130 20 -60 44C10 64 100 50 124 8Z', i % 2 ? '#7cc07c' : '#5aa868'), 7, 0.34); [-2.9, -2.4, 2.6, 1.9, 1.2].forEach((a) => ln(c, 0, 0, Math.cos(a) * 88, Math.sin(a) * 40, '#ffffff40', 4)); if (i < 4) { for (let L = 0; L < 3; L++) for (let k2 = 0; k2 < 7 - L * 2; k2++) { const n = 6 - L * 2, a = (k2 - n / 2) * (0.4 - L * 0.04); at(c, -6, -14 - L * 3, a, 1 - L * 0.14, () => sh(c, () => P(c, 'M0 0C-25 -26 -22 -76 0 -98C22 -76 25 -26 0 0Z', ['#e8a4cc', '#f4c4de', '#fdE4f0'][L]), 2.5, 0.26)); } el(c, -6, -26, 11, 9, '#ffd06a'); } })); at(c, 1640 + 10 * wave(t, 1, 0.7), 820 + 5 * wave(t, 2, 0.7) - 6, 0, 1, () => {});
  for (let i = 0; i < 3; i++) { const u = fr(t + i / 3), s = Math.sin(PI * u); at(c, 1190 + u * 130 + 20 * Math.sin(u * 9), 560 - u * 330, 0.2 * Math.sin(u * 8), 0.5 + u * 0.8, () => { c.globalAlpha = s; sh(c, () => el(c, 0, 0, 38, 38, '#ffffff'), 5, 0.2); el(c, -12, -12, 10, 7, '#c8d8ec'); c.globalAlpha = 1; }); } [0, 1].forEach((i) => { const a = TAU * (t + i / 2), x = 560 + Math.sin(a) * 300, y = 360 + Math.sin(a * 2) * 80; at(c, x, y, 0.4 * Math.cos(a), 1, () => { [-1, 1].forEach((d) => [0.5, -0.1].forEach((b, j) => at(c, 0, j * 12, d * (1.2 + b * 0.4) + 0.24 * wave(t, 30, i * 0.3) * d, 1, () => P(c, 'M0 0C-11 -20 -9 -60 0 -68C9 -60 11 -20 0 0Z', '#ffffffbb')))); rr(c, -5, -14, 10, 70, 5, i ? '#8a6ac0' : '#e88aac'); el(c, 0, -18, 9, 9, '#5a4a8a'); }); });
};
const hippo = (c: C, t: number, X: number, Y: number, br: number) => { const A = '#9a8cb0', B = '#b4a6c8', D = '#7c6e96'; sh(c, () => P(c, `M${X - 400} 960C${X - 430} ${Y + 10} ${X - 250} ${Y - 130 - 8 * br} ${X - 60} ${Y - 120 - 8 * br}C${X + 120} ${Y - 116} ${X + 200} ${Y} ${X + 200} 960Z`, A), 10, 0.36); at(c, X + 170, Y + 4, 0.02 * br, 1, () => { [-1, 1].forEach((d, i) => at(c, d * 76 - 20, -126, d * 0.35 + 0.36 * Math.max(0, wave(t, 3 + i, i * 0.3)) ** 6, 1, () => { sh(c, () => el(c, 0, -14, 34, 40, D), 5, 0.3); el(c, 0, -12, 19, 25, '#f0b4c4'); })); sh(c, () => P(c, 'M-150 10C-160 -90 -90 -140 -10 -140C80 -140 130 -90 130 -10C130 120 60 200 -20 200C-100 200 -146 110 -150 10Z', B), 9, 0.34); sh(c, () => P(c, 'M-140 100C-130 20 -50 4 20 8C110 12 176 50 172 120C166 210 90 240 10 240C-90 240 -146 190 -140 100Z', '#c8bcd8'), 8, 0.3); [[-40, 62], [86, 66]].forEach(([x, y]) => el(c, x, y, 17 + 2.5 * br, 12 + 2 * br, D)); P(c, 'M-80 150Q20 200 120 148', null, D, 8); [-84, 62].forEach((x) => P(c, `M${x - 26} -40Q${x} -18 ${x + 26} -40`, null, '#4a3e66', 9)); [-112, 104].forEach((x) => el(c, x, 2, 24, 15, '#f0a4b877')); for (let k = 0; k < 5; k++) { const a = k * TAU / 5; el(c, -86 + Math.cos(a) * 20, -128 + Math.sin(a) * 20, 17, 17, '#ffffff'); } el(c, -86, -128, 12, 12, '#ffd06a'); }); };
export const C0774HippoLily: React.FC = stage(bg, draw);
