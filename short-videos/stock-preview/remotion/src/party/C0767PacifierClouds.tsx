import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Puting bayi terapung atas awan lavender. */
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#d4c4f4', '#e8dcfc', '#fce8f4', '#e4dcfc'); c.fillRect(0, 0, W, H); el(c, 680, 480, 430, 430, '#ffffff33'); el(c, 680, 480, 330, 330, '#ffffff3a'); };
const puff = (c: C, x: number, y: number, s: number, seed: number, q: string) => { const r = mulberry32(seed), N = 11, B: number[][] = []; for (let i = 0; i < N; i++) { const u = i / (N - 1); B.push([x + (u - 0.5) * 520 * s, y - Math.sin(u * PI) * 80 * s * (0.5 + r()) + r() * 20 * s, (62 + 56 * Math.sin(u * PI) * (0.6 + r() * 0.5)) * s]); } B.sort((a, b) => a[1] - b[1]).forEach(([a, b, d]) => el(c, a, b, d, d, rg(c, a - d * 0.3, b - d * 0.45, d * 1.7, '#ffffff', mix(q, '#ffffff', 0.75), q, mix(q, '#8a6ac8', 0.3)))); };
const st3 = (c: C, x: number, y: number, s: number, a: number, q: string) => at(c, x, y, a, s, () => { c.lineJoin = 'round'; const p = (R: number, r: number) => { c.beginPath(); for (let i = 0; i < 10; i++) { const b = i * PI / 5 - PI / 2, d = i % 2 ? r : R; c.lineTo(Math.cos(b) * d, Math.sin(b) * d); } c.closePath(); }; p(40, 21); c.strokeStyle = mix(q, '#8a5ac0', 0.22); c.lineWidth = 24; c.stroke(); c.save(); c.translate(-2, -4); p(38, 20); c.fillStyle = c.strokeStyle = lg(c, -30, -40, 30, 40, mix(q, '#ffffff', 0.7), q); c.lineWidth = 17; c.stroke(); c.fill(); c.restore(); el(c, -15, -15, 9, 6, '#ffffffcc', null, 0, -0.7); });
const draw = (c: C, t: number) => {
  [[200, 200, 0.8, '#ffe49a'], [1060, 170, 0.7, '#ffc4dc'], [1180, 470, 0.45, '#c4e4fc'], [120, 560, 0.5, '#ffc4dc'], [420, 90, 0.4, '#c4e4fc'], [1560, 150, 0.42, '#ffe49a'], [1780, 380, 0.5, '#ffc4dc']].forEach(([x, y, s, q], i) => { const Y = (y as number) + 16 * wave(t, 1 + i % 2, i * 0.23); ln(c, x as number, -20, x as number, Y - 40 * (s as number), '#ffffff99', 3); st3(c, x as number, Y, s as number, 0.2 * wave(t, 1, i * 0.3), q as string); }); puff(c, 1180 + 14 * wave(t, 1), 830, 0.9, 5, '#dccdf8'); puff(c, 180 + 14 * wave(t, 1, 0.4), 800, 1, 6, '#e0d0f8'); const Y = 480 + 24 * wave(t, 2), a = -0.24 + 0.08 * wave(t, 2, 0.2); bl2(c, 700, 820, 250 - 20 * wave(t, 2)); at(c, 680, Y, a, 1.1, () => {
    at(c, 0, 0, 0.1 * wave(t, 2, 0.1), 1, () => { c.beginPath(); c.arc(0, 168, 112, 0, TAU); c.strokeStyle = '#b48ad8'; c.lineWidth = 42; c.stroke(); c.strokeStyle = lg(c, -110, 60, 110, 280, '#fff0fa', '#f0b4dc', '#c88ad4'); c.lineWidth = 35; c.stroke(); c.beginPath(); c.arc(-3, 165, 118, 2.5, 4.2); c.strokeStyle = '#ffffffcc'; c.lineWidth = 9; c.stroke(); }); el(c, 0, -176, 66, 80, rg(c, -22, -206, 124, '#ffffff', '#fff0dc', '#f4cca4', '#d8a07c')); P(c, 'M-44 -130H44L54 -60H-54Z', lg(c, -50, 0, 50, 0, '#f4d4b4', '#fff8ec', '#e0b494')); el(c, -24, -206, 12, 25, '#ffffffdd', null, 0, 0.4); const S = 'M0 -96C70 -104 210 -110 222 -18C232 70 130 92 76 76C40 64 -40 64 -76 76C-130 92 -232 70 -222 -18C-210 -110 -70 -104 0 -96Z'; c.save(); c.translate(0, 15); P(c, S, '#8a68c8'); c.restore(); P(c, S, rg(c, -70, -80, 340, '#ffffff', '#d8c4fc', '#b094ec', '#9474dc')); P(c, 'M-176 -56Q-130 -86 -50 -80', null, '#ffffffcc', 13); [-1, 1].forEach((d) => { el(c, d * 146, 0, 19, 25, '#8a68c8'); el(c, d * 146, 4, 17, 21, '#e8dcfc'); }); el(c, 0, 8, 74, 60, '#9474dc'); el(c, 0, -2, 72, 58, rg(c, -22, -28, 110, '#ffffff', '#ffd4ea', '#f0a0cc')); P(c, 'M0 26C-46 -4 -28 -36 0 -16C28 -36 46 -4 0 26Z', '#ffffff'); });
  puff(c, 760 + 20 * wave(t, 1, 0.2), 960, 1.35, 11, '#e4d6fa'); puff(c, 240 + 20 * wave(t, 1, 0.6), 1010, 1.3, 12, '#dccdf8'); puff(c, 1340 + 20 * wave(t, 1, 0.8), 1020, 1.3, 13, '#e0d0f8'); puff(c, 1830 + 20 * wave(t, 1, 0.5), 1000, 1.15, 14, '#dccdf8'); for (let i = 0; i < 34; i++) { const r = mulberry32(i), u = fr(t + r()), k = Math.sin(PI * u), x = r() * W, y = 1000 - u * 900 * (0.6 + r() * 0.4); if (i % 3) el(c, x + 20 * Math.sin(u * 6 + i), y, 6 + r() * 11, 6 + r() * 11, al('#ffffff', 0.28 * k), al('#ffffff', 0.7 * k), 2); else star(c, x, y, 15 * k, 3.6 * k, 4, 0, '#ffffff'); }
};
const bl2 = (c: C, x: number, y: number, r: number) => { c.save(); c.translate(x, y); c.scale(1, 0.22); c.fillStyle = rg(c, 0, 0, r, al('#7a5ab8', 0.35), al('#7a5ab8', 0)); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.restore(); };
export const C0767PacifierClouds: React.FC = stage(bg, draw);
