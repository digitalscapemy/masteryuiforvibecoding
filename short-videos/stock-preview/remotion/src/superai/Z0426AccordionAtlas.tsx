import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** atlas lipatan akordion terbuka jadi gunung; lipatan buka tutup, awan kertas. Teknik: kertas pop-up. */
const PN = 8, CO = [['#bfe3d6', '#8fcdbb'], ['#f8d7a8', '#f0b877'], ['#f6b6a8', '#e88f80'], ['#cfd6ef', '#a3aedb']];
const BG = (c: any) => { fill(c, rad(c, 960, 520, 1200, '#fdf3ea', '#e9cdbd')); c.fillStyle = lin(c, 0, 700, 0, H, '#e5bfae', '#d3a493'); c.beginPath(); c.moveTo(0, 690); c.lineTo(W, 690); c.lineTo(W, H); c.lineTo(0, H); c.fill(); c.fillStyle = lin(c, 0, 640, 0, 720, al('#fdf3ea', 1), al('#fdf3ea', 0)); c.fillRect(0, 640, W, 90); };
const DR = (c: any, t: number) => {
  const op = 0.5 + 0.42 * Math.sin(TAU * t - 0.7), w = 110 + 100 * op, f = (1 - op) * 92 + 26, X = (i: number) => 960 + (i - PN / 2) * w, Yf = (i: number) => 870 + (i % 2 ? f : -f) * 0.55;
  sh(c, 960, 900, (PN * w) / 2 + 120, 110, 0.35, '#6a3a2a');
  // alas lipatan
  for (let i = 0; i < PN; i++) { const a = [X(i), Yf(i)], b = [X(i + 1), Yf(i + 1)], up = 150; poly(c, [a, b, [b[0], b[1] - up], [a[0], a[1] - up]], lin(c, a[0], 0, b[0], 0, i % 2 ? '#fffaf1' : '#f3dfcd', i % 2 ? '#f6e6d6' : '#fffaf1'), '#e0bfa8', 2); for (let k = 0; k < 4; k++) line(c, [[lerp(a[0], b[0], 0.14), lerp(a[1], b[1], 0.14) - 30 - k * 24], [lerp(a[0], b[0], 0.86 - (k % 3) * 0.16), lerp(a[1], b[1], 0.86 - (k % 3) * 0.16) - 30 - k * 24]], ['#e88f80', '#a3aedb', '#8fcdbb'][(i + k) % 3], 7); line(c, [a, [a[0], a[1] - up]], '#d8b39b', 3); }
  // gunung pop-up setiap panel: naik bila terbuka
  drop(c, 0.22, 16, 6, 6, '#6a3a2a');
  for (let i = PN - 1; i >= 0; i--) { const j = (i * 3) % PN, mx = (X(j) + X(j + 1)) / 2, my = (Yf(j) + Yf(j + 1)) / 2 - 140, k = ss(0.1, 0.9, op + 0.14 * wave(t, 1, j / 8)), h = (330 + ((j * 67) % 250)) * k + 20, hw = w * 0.95, [A, B] = CO[j % 4]; poly(c, [[mx - hw, my + 14], [mx, my - h], [mx, my + 14]], A); poly(c, [[mx, my - h], [mx + hw, my + 14], [mx, my + 14]], B); undrop(c); poly(c, [[mx - hw * 0.28, my - h * 0.7], [mx, my - h], [mx + hw * 0.28, my - h * 0.7], [mx + hw * 0.1, my - h * 0.62], [mx, my - h * 0.72], [mx - hw * 0.12, my - h * 0.6]], '#ffffff'); drop(c, 0.22, 16, 6, 6, '#6a3a2a'); if (j % 2 === 0) for (const q of [-0.5, 0.46]) { const x = mx + q * hw, y = my + 24, s = k * 0.9 + 0.1; poly(c, [[x - 24, y], [x, y - 92 * s], [x + 24, y]], '#5fae97'); poly(c, [[x - 18, y - 36 * s], [x, y - 116 * s], [x + 18, y - 36 * s]], '#74c3ab'); } else if (j === 3) { rr(c, mx - 30, my - 84 * k, 60, 100 * k + 10, 2, '#fffaf1'); poly(c, [[mx - 42, my - 80 * k], [mx, my - 130 * k], [mx + 42, my - 80 * k]], '#d8503f'); } }
  // kulit depan belakang
  for (const [i, s] of [[0, -1], [PN, 1]]) { const a = [X(i), Yf(i)]; poly(c, [a, [a[0] + s * (40 + 60 * op), a[1] + 34], [a[0] + s * (40 + 60 * op), a[1] - 130], [a[0], a[1] - 160]], '#d8503f', '#b13a2c', 2); } undrop(c);
  for (let i = 0; i < 4; i++) { const x = 330 + i * 420 + 34 * wave(t, 1, i / 4), y = 210 + (i % 2) * 90 - 30 * op; drop(c, 0.18, 14, 4, 10, '#6a3a2a'); path(c, `M${x - 110} ${y + 26} Q${x - 104} ${y - 10} ${x - 62} ${y - 8} Q${x - 44} ${y - 50} ${x} ${y - 42} Q${x + 44} ${y - 56} ${x + 62} ${y - 10} Q${x + 108} ${y - 12} ${x + 110} ${y + 26}Z`, '#ffffff'); undrop(c); }
};
export const Z0426AccordionAtlas: React.FC = () => <Scene bg={BG} draw={DR} />;
