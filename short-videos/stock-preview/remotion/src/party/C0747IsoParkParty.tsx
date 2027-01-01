import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Diorama taman isometrik berpesta. */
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
const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
/** Kotak isometrik: x,y tapak, z bawah, saiz, warna atas/kiri/kanan. */
const box = (c: C, I: (x: number, y: number, z?: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, t: string, l: string, r: string) => { pl(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], l, l, 0.8); pl(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], r, r, 0.8); pl(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], t, t, 0.8); };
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

const I = iso(960, 250, 52), N = 11;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#c8f4e4', '#a8e4d4'); c.fillRect(0, 0, W, H); el(c, 960, 560, 760, 440, '#d8f8ec'); bl(c, 30, (c) => pl(c, [I(0.6, 0.6, -3), I(N + 0.6, 0.6, -3), I(N + 0.6, N + 0.6, -3), I(0.6, N + 0.6, -3)], '#3a8a7a55')); box(c, I, 0, 0, -1.4, N, N, 0.7, '#b87a5a', '#a86a4c', '#8a5440'); box(c, I, 0, 0, -0.7, N, N, 0.7, '#7ad09a', '#5ab480', '#46986a'); const pv = (a: number[][], q: string) => pl(c, a.map(([x, y]) => I(x, y, 0.01)), q); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if ((i + j) % 2) pv([[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], '#82d8a2'); pv([[4.8, 0], [6.2, 0], [6.2, N], [4.8, N]], '#ffe8d0'); pv([[0, 4.8], [N, 4.8], [N, 6.2], [0, 6.2]], '#ffe8d0'); pl(c, Array.from({length: 40}, (_, i) => I(5.5 + Math.cos(i * TAU / 40) * 2.3, 5.5 + Math.sin(i * TAU / 40) * 2.3, 0.02)), '#ffe8d0'); };
const draw = (c: C, t: number) => {
  const ob: [number, () => void][] = [], add = (x: number, y: number, f: () => void) => ob.push([x + y, f]), cyl = (x: number, y: number, z: number, r: number, h: number, a: string, b: string) => { const g = (zz: number) => Array.from({length: 32}, (_, i) => I(x + Math.cos(i * TAU / 32) * r, y + Math.sin(i * TAU / 32) * r, zz)), B = g(z), T = g(z + h), xs = B.map((p) => p[0]), l = Math.min(...xs), R = Math.max(...xs); pl(c, [...B.filter((p) => p[1] >= I(x, y, z)[1] - 1).sort((p, q) => p[0] - q[0]), [R, I(x, y, z + h)[1]], [l, I(x, y, z + h)[1]]], lg(c, l, 0, R, 0, mix(b, '#ffffff', 0.15), b, mix(b, '#1a4a4a', 0.2))); pl(c, T, a); };
  add(5.5, 5.5, () => { cyl(5.5, 5.5, 0, 1.75, 0.4, '#ffffff', '#e8d8d0'); cyl(5.5, 5.5, 0.32, 1.5, 0.02, '#6ad0e0', '#6ad0e0'); for (let i = 0; i < 2; i++) { const u = fr(t * 2 + i / 2); pl(c, Array.from({length: 30}, (_, k) => I(5.5 + Math.cos(k * TAU / 30) * 1.45 * u, 5.5 + Math.sin(k * TAU / 30) * 1.45 * u, 0.36)), null, al('#ffffff', 1 - u), 3); } cyl(5.5, 5.5, 0.34, 0.24, 1.1, '#ffffff', '#e8d8d0'); cyl(5.5, 5.5, 1.4, 0.75, 0.14, '#8ae0ec', '#e8d8d0'); for (let i = 0; i < 90; i++) { const r = mulberry32(i), a = (i % 18) * TAU / 18, u = fr(t * 5 + r()), out = i % 3 === 0, R = (out ? 0.7 : 1.35) * u, h = out ? 1.5 + 4.4 * u * (1 - u) * 0.9 : 1.5 + 5.6 * u * (1 - u) * 0.8 - 1.15 * u, p = I(5.5 + Math.cos(a) * R, 5.5 + Math.sin(a) * R, h); el(c, p[0], p[1], 3.6, 4.4, '#ffffffdd'); } });
  const tree = (x: number, y: number, s: number, q: string, p: number) => add(x, y, () => { const b = I(x, y, 0); el(c, b[0] + 12, b[1] + 6, 36 * s, 16 * s, '#2a7a5a44'); const w = 3 * wave(t, 1, p); rr(c, b[0] - 5 * s, b[1] - 50 * s, 10 * s, 52 * s, 3, '#a8704f'); el(c, b[0] + w * 0.5, b[1] - 76 * s, 40 * s, 42 * s, q); el(c, b[0] - 10 * s + w, b[1] - 88 * s, 25 * s, 25 * s, mix(q, '#ffffff', 0.25)); for (let i = 0; i < 6; i++) { const k = 0.5 + 0.5 * wave(t, 4, i * 0.3 + p), a = i * 1.05; gl(c, b[0] + w + Math.cos(a) * 27 * s, b[1] - 76 * s + Math.sin(a) * 28 * s, 15, '#fff0a0', k, false); } }); [[1, 1], [2.6, 0.9], [0.9, 2.8], [9.9, 1], [1, 9.9], [10, 10], [8.3, 0.9], [0.8, 8.2], [10.1, 8.3], [8.4, 10.1]].forEach(([x, y], i) => tree(x, y, 1 + (i % 3) * 0.14, ['#3fb07a', '#ff9a8a', '#5ac48a', '#ffc46a'][i % 4], i * 0.17));
  add(3, 3.2, () => { const x = 2.9, y = 2.9; cyl(x, y, 0, 1.45, 0.34, '#fff4e8', '#f0d8c8'); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + 0.3, p = I(x + Math.cos(a) * 1.25, y + Math.sin(a) * 1.25, 0.34), q = I(x + Math.cos(a) * 1.25, y + Math.sin(a) * 1.25, 2.3); ln(c, p[0], p[1], q[0], q[1], '#ffffff', 7); } const sp = I(x, y, 0.34); rr(c, sp[0] - 26, sp[1] - 34, 22, 34, 3, '#3a5a6a'); el(c, sp[0] - 15, sp[1] - 14, 7, 7, '#ffc46a'); rr(c, sp[0] + 6, sp[1] - 26, 30, 24, 8, '#ff7a6a'); const ap = I(x, y, 4), rg2 = Array.from({length: 12}, (_, i) => I(x + Math.cos(i * TAU / 12) * 1.6, y + Math.sin(i * TAU / 12) * 1.6, 2.3)); for (let i = 0; i < 12; i++) { const k = (i + 6) % 12; void k; } Array.from({length: 12}, (_, i) => i).sort((a, b) => rg2[a][1] + rg2[(a + 1) % 12][1] - rg2[b][1] - rg2[(b + 1) % 12][1]).forEach((i) => pl(c, [ap, rg2[i], rg2[(i + 1) % 12]], i % 2 ? '#ff8a7a' : '#fff4e8', al('#8a3a3a', 0.1), 1)); rg2.forEach((p, i) => { const k = 0.5 + 0.5 * Math.cos(TAU * (5 * t - i / 4)); gl(c, p[0], p[1] + 4, 32, '#ffd86a', k, false); el(c, p[0], p[1] + 4, 5, 5, mix('#e8a03a', '#fffbe0', k)); }); el(c, ap[0], ap[1], 7, 7, '#ffc46a'); });
  const pic = (x: number, y: number, q: string) => add(x + 0.9, y + 0.5, () => { const B = (a: number, b: number, z: number, w: number, d: number, h: number, k: string) => box(c, I, a, b, z, w, d, h, mix(k, '#ffffff', 0.2), mix(k, '#1a4a4a', 0.1), mix(k, '#1a4a4a', 0.26)); B(x, y - 0.5, 0.25, 1.8, 0.3, 0.1, '#d8a07a'); B(x + 0.2, y + 0.1, 0, 0.14, 0.7, 0.6, '#b8805a'); B(x + 1.4, y + 0.1, 0, 0.14, 0.7, 0.6, '#b8805a'); B(x, y + 0.05, 0.6, 1.8, 0.8, 0.1, q); B(x + 0.3, y + 0.3, 0.7, 0.3, 0.3, 0.24, '#ffffff'); B(x + 0.9, y + 0.25, 0.7, 0.4, 0.3, 0.14, '#ffc46a'); B(x, y + 1.15, 0.25, 1.8, 0.3, 0.1, '#d8a07a'); }); pic(7.3, 2, '#ff8a7a'); pic(7.9, 3.6, '#6ac8d8'); pic(1.6, 7.3, '#ffc46a'); pic(7.4, 7.6, '#ff8a7a'); pic(2.4, 8.9, '#6ac8d8'); const bal = (x: number, y: number, p: number) => add(x, y, () => { const b = I(x, y, 0), Q = ['#ff7a6a', '#ffc46a', '#6ac8d8', '#ff9ac0', '#ffffff']; rr(c, b[0] - 7, b[1] - 9, 14, 11, 2, '#5a7a8a'); for (let i = 0; i < 5; i++) { const sx = 13 * wave(t, 2, p), X = b[0] + (i - 2) * 20 + sx, Y = b[1] - 120 - Math.sin((i + 0.5) / 5 * PI) * 36 + 4 * wave(t, 3, i * 0.2 + p); P(c, `M${b[0]} ${b[1] - 6}Q${b[0] + (X - b[0]) * 0.2} ${b[1] - 60} ${X} ${Y + 18}`, null, '#5a7a8a88', 2); el(c, X, Y, 17, 20, Q[(i + Math.round(p * 10)) % 5]); el(c, X - 6, Y - 7, 4, 6, '#ffffff99'); } }); bal(4.4, 1.4, 0); bal(6.6, 9.6, 0.3); bal(9.6, 6.7, 0.6); bal(1.3, 4.4, 0.8); bal(6.6, 4, 0.5);
  [[4.5, 8.2], [6.5, 1.2], [2, 6.5], [8.8, 4.5]].forEach(([x, y], k) => add(x, y, () => { const a = I(x, y, 0), b = I(x, y, 2.2); ln(c, a[0], a[1], b[0], b[1], '#3a5a6a', 5); gl(c, b[0], b[1], 50, '#fff0a0', 0.7 + 0.2 * wave(t, 3, k * 0.3), false); el(c, b[0], b[1], 9, 9, '#fff8d8', '#3a5a6a', 3); })); ob.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f()); for (let i = 0; i < 26; i++) { const u = fr(t * 2 + i * 0.618), x = 360 + ((i * 271) % 1200), y = 80 + u * 800, k = Math.sin(PI * u); at(c, x, y, i + u * 9, [k, k * Math.cos(u * 18 + i)], () => rr(c, -10, -7, 20, 14, 3, ['#ff7a6a', '#ffc46a', '#6ac8d8', '#ffffff'][i % 4])); }
};
export const C0747IsoParkParty: React.FC = stage(bg, draw);
