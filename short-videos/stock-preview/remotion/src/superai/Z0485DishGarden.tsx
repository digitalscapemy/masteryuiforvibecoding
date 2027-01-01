import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** piring radar mekar seperti bunga mengikut langit; piring menoleh serentak. Teknik: low-poly. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#5a4a8a', [0.4, '#d8709a'], [0.62, '#f8b88a'], '#f8d8a0')); const r = mulberry32(3); for (let i = 0; i < 60; i++) poly(c, ngon(r() * W, r() * 330, 4, 1.5 + r() * 3), al('#ffffff', 0.7)); for (const [y, n, a, h1, h2] of [[640, 9, 190, '#b85a88', '#8a4478'], [740, 7, 150, '#7a5a8a', '#5a4476']] as any[]) for (let i = 0; i <= n; i++) { const x = (i * W) / n + (r() - 0.5) * 80, h = a * (0.6 + r() * 0.7), w = (W / n) * 0.85; poly(c, [[x - w, y + 60], [x - 10, y - h], [x + 20, y + 60]], h1); poly(c, [[x - 10, y - h], [x + w, y + 60], [x + 20, y + 60]], h2); } const g = 12; for (let j = 0; j < 7; j++) for (let i = 0; i < g; i++) { const P = (a: number, b: number) => [(a / g) * (W + 300) - 150 + (b % 2) * 50, 700 + b * 60 + 20 * Math.sin(a * 1.7 + b * 2.1)]; const k = mix('#6fa85a', '#2f6a4a', j / 7); poly(c, [P(i, j), P(i + 1, j), P(i, j + 1)], mix(k, '#ffffff', ((i * 7 + j * 3) % 5) * 0.03)); poly(c, [P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], mix(k, '#1a3a3a', ((i * 5 + j * 2) % 4) * 0.05)); } };
const DR = (c: any, t: number) => {
  const sx = 960 + 700 * wave(t, 1), sy = 150 + 50 * wave(t, 2, 0.25); const DS = [[300, 760, 0.6], [820, 750, 0.55], [1290, 760, 0.62], [1700, 780, 0.66], [560, 860, 0.9], [1080, 880, 0.95], [1560, 900, 1.0], [250, 950, 1.15], [880, 1010, 1.25]] as any[];
  // satelit melintas
  at(c, sx, sy, 0.2 * wave(t, 1, 0.25), 1, () => { glow(c, 0, 0, 130, '#fff0c0', 0.7); for (const s of [-1, 1]) { poly(c, [[s * 26, -20], [s * 104, -26], [s * 104, 18], [s * 26, 20]], '#4a5ac0'); poly(c, [[s * 26, -20], [s * 104, -26], [s * 65, 0]], '#7a8ae8'); } poly(c, ngon(0, 0, 6, 32), '#f4f0ff'); poly(c, ngon(0, 0, 6, 32).slice(0, 4), '#c8c0e0'); });
  DS.forEach(([x, y, s], i) => { const by = y - 150 * s, dx = sx - x, dy = sy - by, a = Math.atan2(dy, dx), op = 0.86 + 0.14 * wave(t, 2, i / 9), R = 104 * s, sq = 0.42 + 0.2 * Math.abs(Math.cos(a)), nx = Math.cos(a), ny = Math.sin(a); sh(c, x + 10, y + 6, 76 * s, 18 * s, 0.35, '#1a2a2a'); poly(c, [[x - 10 * s, y], [x + 10 * s, y], [x + 5 * s, by], [x - 5 * s, by]], '#4f9a5a'); poly(c, [[x, y], [x + 10 * s, y], [x + 5 * s, by], [x, by]], '#2f6a4a'); for (const q of [-1, 1]) { poly(c, [[x, y - 26 * s], [x + q * 62 * s, y - 66 * s], [x + q * 46 * s, y - 26 * s]], q < 0 ? '#6fc07a' : '#3f8a5a'); }
    const n = 12, P = (k: number, q: number) => { const u = (k / n) * TAU, e = Math.cos(u) * R * sq * q, f = Math.sin(u) * R * op * q; return [x + e * nx - f * ny - nx * R * 0.2 * (1 - q) * 1.6, by + e * ny + f * nx - ny * R * 0.2 * (1 - q) * 1.6]; }; for (let k = 0; k < n; k++) { const tip = P(k + 0.5, 1.26); poly(c, [P(k, 1), tip, P(k + 1, 1)], k % 2 ? '#f48ab0' : '#e0608f'); } for (let k = 0; k < n; k++) { const L = 0.5 + 0.5 * Math.sin((k / n) * TAU + a + 1); poly(c, [P(k, 1), P(k + 1, 1), P(k + 1, 0.5), P(k, 0.5)], mix('#a8a0c8', '#ffffff', L)); poly(c, [P(k, 0.5), P(k + 1, 0.5), P(0, 0)], mix('#8880b0', '#f4f0ff', L * 0.85)); } const f0 = [x + nx * R * 0.52, by + ny * R * 0.52]; for (const k of [1, 5, 9]) line(c, [P(k, 0.9), f0], '#e8e4f8', 4 * s); circ(c, f0[0], f0[1], 10 * s, '#ffd04a'); const u = fr(t * 4 + i / 9), m = [lerp(sx, f0[0], u), lerp(sy, f0[1], u)]; circ(c, m[0], m[1], 7 * Math.sin(u * Math.PI), '#fff6c8'); });
};
export const Z0485DishGarden: React.FC = () => <Scene bg={BG} draw={DR} />;
