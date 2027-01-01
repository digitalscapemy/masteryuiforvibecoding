import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** carta bintang ilmu, objek dihubung garis; cincin carta berputar, bintang berkelip. Teknik: ukiran tembaga. */
const Gd = '#e2bd6a', ink = '#0d1a38';
const ic = (c: any, k: number) => { const g = (d: string) => path(c, d, al('#16294f', 0.9), Gd, 3); if (k === 0) { g('M-46 30 Q-24 14 0 28 Q24 14 46 30 L46 -26 Q24 -40 0 -26 Q-24 -40 -46 -26Z'); line(c, [[0, -26], [0, 28]], Gd, 3); } else if (k === 1) { g('M-34 40 L34 40 L10 -10 L10 -44 L-10 -44 L-10 -10Z'); line(c, [[-22, 18], [22, 18]], Gd, 3); } else if (k === 2) { circ(c, 0, 0, 34, al('#16294f', 0.9), Gd, 3); ell(c, 0, 0, 14, 34, 0, null, Gd, 2); line(c, [[-34, 0], [34, 0]], Gd, 2); } else if (k === 3) { g('M-8 46 L8 46 L8 20 L24 -6 A28 28 0 1 0 -24 -6 L-8 20Z'); } else if (k === 4) { g('M-40 40 L-30 -20 L-10 10 L0 -44 L10 10 L30 -20 L40 40Z'); } else if (k === 5) { g('M-44 44 L-4 -10 L10 6 Z'); g('M-4 -10 Q20 -50 44 -44 Q48 -18 10 6Z'); } else if (k === 6) { poly(c, gear(0, 0, 10, 42, 10), al('#16294f', 0.9), Gd, 3); circ(c, 0, 0, 14, null, Gd, 3); } else { g('M0 44 C-60 0 -40 -44 0 -18 C40 -44 60 0 0 44Z'); } };
const BG = (c: any) => { fill(c, rad(c, 960, 540, 1200, '#1a3260', [0.6, '#101f42'], '#070e22')); const r = mulberry32(8); for (let i = 0; i < 420; i++) { const s = r() * 2.4; circ(c, r() * W, r() * H, s, al(Gd, 0.2 + r() * 0.6)); } for (const q of [1, -1]) for (let i = 0; i < 9; i++) { const y = 540 + q * (470 + i * 6); line(c, [[40, y], [W - 40, y]], al(Gd, 0.12), 1); } rr(c, 26, 26, W - 52, H - 52, 6, null, Gd, 4); rr(c, 42, 42, W - 84, H - 84, 4, null, al(Gd, 0.6), 1.5); };
const DR = (c: any, t: number) => {
  const X = 960, Y = 540; at(c, X, Y, (TAU / 24) * 2 * t * 1, 1, () => { for (const R of [500, 470]) circ(c, 0, 0, R, null, Gd, R === 500 ? 4 : 2); for (let i = 0; i < 360; i += 3) { const a = (i / 360) * TAU, l = i % 15 === 0 ? 30 : 12; line(c, [[Math.cos(a) * 500, Math.sin(a) * 500], [Math.cos(a) * (500 - l), Math.sin(a) * (500 - l)]], Gd, i % 15 ? 1.5 : 3); } });
  at(c, X, Y, -TAU * t, 1, () => { ell(c, 60, 0, 400, 400, 0, null, al(Gd, 0.35), 2); ell(c, -60, 30, 330, 330, 0, null, al(Gd, 0.22), 2); for (let i = 0; i < 3; i++) circ(c, 60 + Math.cos(i * 2.1) * 400, Math.sin(i * 2.1) * 400, 9, Gd); });
  const P = Array.from({length: 8}, (_, i) => { const a = (i / 8) * TAU + 0.05 * wave(t, 1, i / 8), R = i % 2 ? 390 : 318; return [X + Math.cos(a) * R * 1.02, Y + Math.sin(a) * R]; }), E = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0], [0, 2], [4, 6], [2, 4], [6, 0]];
  E.forEach(([a, b], k) => { const A = P[a], B = P[b]; line(c, [A, B], al(Gd, 0.5), 2); for (let j = 1; j < 4; j++) { const q = [lerp(A[0], B[0], j / 4), lerp(A[1], B[1], j / 4)], s = 5 + 5 * pulse(t * 2, fr(k / 12 + j / 4), 0.14); poly(c, star(q[0], q[1], 4, s * 2, s * 0.5), '#fff0c4'); } const u = fr(t * 2 + k / 12), q = [lerp(A[0], B[0], u), lerp(A[1], B[1], u)]; glow(c, q[0], q[1], 30 * Math.sin(u * Math.PI), '#ffe9a8', 0.9); });
  P.forEach((p, i) => { circ(c, p[0], p[1], 72, ink, Gd, 3); circ(c, p[0], p[1], 64, null, al(Gd, 0.4), 1.5); at(c, p[0], p[1], 0.07 * wave(t, 2, i / 8), 0.95, () => ic(c, i)); });
  for (const s of [-1, 1]) at(c, 960 + s * 770, 540, 0, 1, () => { const sun = s < 0; for (let i = 0; i < 16; i++) at(c, 0, 0, (i * TAU) / 16 + (s * t * TAU) / 8, 1, () => { if (sun) path(c, `M-14 -84 Q${i % 2 ? 16 : 0} -120 0 -150 Q${i % 2 ? 24 : 0} -116 14 -84Z`, null, Gd, 2.5); else circ(c, 0, -116, i % 2 ? 3 : 6, Gd); }); circ(c, 0, 0, 74, '#16294f', Gd, 4); if (sun) for (let k = 1; k < 7; k++) circ(c, 0, 0, k * 10.5, null, al(Gd, 0.5), 1.5); else { c.beginPath(); c.arc(0, 0, 74, 0.5, 5.2); c.arc(26, -8, 58, 4.9, 0.75, true); c.closePath(); paint(c, Gd); } });
};
export const Z0415CelestialIndex: React.FC = () => <Scene bg={BG} draw={DR} />;
