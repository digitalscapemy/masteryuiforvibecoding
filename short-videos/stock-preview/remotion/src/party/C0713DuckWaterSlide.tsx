import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Itik getah meluncur di gelongsor air berpusing. */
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

const I = iso(1230, 620, 46), SP = (u: number) => { const k = cl(u), a = -0.6 + k * TAU * 1.75, R = 4.6; return [Math.cos(a) * R, Math.sin(a) * R * 1, 12.5 - 11.9 * k ** 1.06, a]; };
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#8adcf4', '#6ac8ec'); c.fillRect(0, 0, W, H); [[220, 180, 1], [560, 90, 0.7], [1760, 150, 0.9]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { rr(c, -120, 0, 240, 46, 23, '#ffffffbb'); el(c, -30, 0, 52, 46, '#ffffffbb'); el(c, 40, 4, 40, 34, '#ffffffbb'); })); box(c, I, -10.5, -10.5, -1.6, 21, 21, 1, '#8ad86a', '#5aae4a', '#4a9440'); for (let i = 0; i < 26; i++) { const r = mulberry32(i), p = I(-9.5 + r() * 19, -9.5 + r() * 19, -0.6); for (let k = 0; k < 5; k++) el(c, p[0] + Math.cos(k * TAU / 5) * 6, p[1] + Math.sin(k * TAU / 5) * 4, 4.5, 3.6, ['#ffffff', '#ffb0d0', '#ffe27a'][i % 3]); } };
const duck = (c: C, x: number, y: number, s: number, f: number) => at(c, x, y, 0, [s * f, s], () => { P(c, 'M-46 0C-56 -30 -40 -36 -26 -24C0 -36 34 -34 44 -12C50 14 20 26 -4 26C-28 26 -44 20 -46 0Z', rg(c, 4, -14, 60, '#fff6a8', '#ffd52e', '#f0a81f')); P(c, 'M-20 -12C-2 -22 18 -14 14 2C4 12 -16 10 -20 -12Z', '#ffc21f'); el(c, 26, -38, 25, 24, rg(c, 20, -46, 34, '#fff6a8', '#ffd52e', '#f4b420')); P(c, 'M46 -40C60 -44 66 -34 60 -30C52 -26 46 -30 44 -32Z', '#ff8a2a'); el(c, 34, -44, 4.6, 5.6, '#1a1a2a'); el(c, 35.5, -46, 1.7, 1.7, '#fff'); });
const draw = (c: C, t: number) => {
  const pw = (r: number, z: number, n = 40) => Array.from({length: n}, (_, i) => I(2.6 + Math.cos(i * TAU / n) * r, 3.4 + Math.sin(i * TAU / n) * r, z)); const pool = (r: number, z: number, q: string) => pl(c, pw(r, z), q); pool(7.3, -0.6, '#4a9440'); for (let k = 0; k < 8; k++) pool(6.9, -0.6 + k * 0.2, k % 4 < 2 ? '#ff6f7a' : '#ffffff'); pool(6.4, 0.9, '#2fa8d8'); pool(6.2, 0.82, '#5fd0ec'); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4); c.globalAlpha = (1 - u) * 0.7; pl(c, Array.from({length: 30}, (_, k) => I(SP(1)[0] + 0.6 + Math.cos(k * TAU / 30) * (0.5 + u * 3.2), SP(1)[1] + 1 + Math.sin(k * TAU / 30) * (0.5 + u * 3.2), 0.85)), null, '#ffffff', 4); c.globalAlpha = 1; }
  const items: [number, () => void][] = []; const N = 84; for (let i = 0; i < N; i++) { const u = i / N, v = (i + 1.08) / N, A = SP(u), B = SP(v), w = 1.15; const e = (p: number[], k: number, z: number) => I(p[0] * (1 + k * w / 4.6), p[1] * (1 + k * w / 4.6), p[2] + z); items.push([A[0] + A[1] + A[2] * 0.02 - 0.2, () => { if (i % 14 === 7) { const a = e(A, 0, -0.2), b = I(A[0], A[1], -0.6); ln(c, a[0], a[1], b[0], b[1], '#e8eef4', 13); ln(c, a[0] + 3, a[1], b[0] + 3, b[1], '#b8c8d8', 4); } const q = Math.floor(i / 6) % 2 ? '#ff9a3a' : '#ff7a4a'; pl(c, [e(A, -1, 0.75), e(B, -1, 0.75), e(B, -0.8, 0), e(A, -0.8, 0)], mix(q, '#8a1f2a', 0.3), null); pl(c, [e(A, -0.8, 0), e(B, -0.8, 0), e(B, 0.8, 0), e(A, 0.8, 0)], '#4fc0e8', null); const fl = fr(u * 26 - t * 12); pl(c, [e(A, -0.5, 0.05), e(B, -0.5, 0.05), e(B, 0.5, 0.05), e(A, 0.5, 0.05)], al('#ffffff', 0.15 + 0.5 * (fl > 0.62 ? 1 : 0)), null); pl(c, [e(A, 0.8, 0), e(B, 0.8, 0), e(B, 1, 0.75), e(A, 1, 0.75)], mix(q, '#ffffff', 0.18), null); pl(c, [e(A, 0.8, -0.3), e(B, 0.8, -0.3), e(B, 1, 0.75), e(A, 1, 0.75)], mix(q, '#ffffff', A[0] + A[1] > 0 ? 0.1 : 0.3), null); const r1 = e(A, 1, 0.78), r2 = e(B, 1, 0.78); ln(c, r1[0], r1[1], r2[0], r2[1], '#fff3e0', 6); const r3 = e(A, -1, 0.78), r4 = e(B, -1, 0.78); ln(c, r3[0], r3[1], r4[0], r4[1], '#fff3e0', 5); }]); }
  for (let d = 0; d < 5; d++) { const u = fr(t * 2 + d / 5), sl = u / 0.8; if (sl < 1) { const k = sl ** 1.25, P = SP(k), Q = SP(k + 0.01), p = I(P[0], P[1], P[2] + 0.55), q = I(Q[0], Q[1], Q[2]); items.push([P[0] + P[1] + P[2] * 0.02 + 0.1, () => duck(c, p[0], p[1] + 2 * Math.sin(sl * 50), 0.8 * ss(0, 0.05, sl), q[0] > p[0] - 4 ? 1 : -1)]); } }
  items.sort((a, b) => a[0] - b[0]); const tower = () => { const T0 = [3.2, -3.6]; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const p = I(T0[0] + a, T0[1] + b, -0.6), q = I(T0[0] + a, T0[1] + b, 12); ln(c, p[0], p[1], q[0], q[1], '#8a5ad0', 12); }); for (let i = 0; i < 15; i++) { const p = I(T0[0] + 1, T0[1] - 0.5, i * 0.8), q = I(T0[0] + 1, T0[1] + 0.6, i * 0.8); ln(c, p[0], p[1], q[0], q[1], '#ffe27a', 7); } box(c, I, T0[0] - 1.5, T0[1] - 1.5, 11.6, 3, 3, 0.5, '#b08af0', '#8a5ad0', '#7044b8'); }; tower(); items.forEach(([, f]) => f());
  for (let d = 0; d < 5; d++) { const u = fr(t * 2 + d / 5), v = (u - 0.8) / 0.2; if (v > 0) { const E = SP(1), p = I(E[0] + 1.0 * v, E[1] + 2.2 * v, 0.9), h = 50 * Math.sin(PI * Math.min(1, v * 1.5)) * (1 - v); for (let i = 0; i < 18; i++) { const a = -PI * (0.08 + 0.84 * i / 17), dd = v * (80 + (i * 37) % 60); el(c, p[0] + Math.cos(a) * dd, p[1] + Math.sin(a) * dd + 130 * v * v, 8 * (1 - v) + 2, 9 * (1 - v) + 2, al('#ffffff', 1 - v)); } c.globalAlpha = 1 - ss(0.7, 1, v); duck(c, p[0], p[1] - h, 0.8, 1); c.globalAlpha = 1; } } for (let i = 0; i < 3; i++) { const a = TAU * t + i * TAU / 3, p = I(2.6 + Math.cos(a) * 4.4, 4.6 + Math.sin(a) * 2.9, 0.95); el(c, p[0], p[1] + 18, 34, 10, '#1f8ab866'); duck(c, p[0], p[1] + 3 * wave(t, 6, i * 0.3), 0.7, -Math.sin(a) - Math.cos(a) * 0.3 > 0 ? 1 : -1); } pl(c, pw(6.9, 0.8), null, '#ffffff88', 5);
};
export const C0713DuckWaterSlide: React.FC = stage(bg, draw);
