import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const kf = (t: number, k: number[][]) => { const x = fr(t); let i = k.length - 1; for (let j = 0; j < k.length; j++) if (x >= k[j][0]) i = j; if (x < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length], s = fr(b[0] - a[0]) || 1, u = fr(x - a[0]) / s; return a[1] + (b[1] - a[1]) * u * u * (3 - 2 * u); };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mata mesin diurai kepada kanta, penapis dan sensor; komponen berpisah, sinar lalu. Teknik: exploded view. */
const BG = (c: any) => { fill(c, rad(c, 960, 500, 1200, '#ffffff', '#dfe4e8')); sh(c, 960, 900, 900, 80, 0.3, '#1a2a30'); };
const DR = (c: any, t: number) => {
  const op = kf(t + 0.35, [[0, 0.12], [0.28, 1], [0.66, 1], [0.94, 0.12]]), Y = 500; const X = (k: number) => 960 + (k - 4) * (44 + 150 * op);
  c.setLineDash([16, 8, 3, 8]); line(c, [[120, Y], [1800, Y]], al('#2a3a44', 0.4), 2.5); c.setLineDash([]); const glas = (x: number, ry: number, l: number, r: number, h: string) => { const d = `M${x} ${Y - ry} Q${x + r} ${Y} ${x} ${Y + ry} Q${x + l} ${Y} ${x} ${Y - ry}Z`; sh(c, x, 900, 70, 16, 0.25); path(c, d, lin(c, x + l, 0, x + r, 0, al(h, 0.65), [0.45, al('#ffffff', 0.55)], al(h, 0.8)), mix(h, '#0a2a2a', 0.5), 4); path(c, `M${x + l * 0.2} ${Y - ry * 0.7} Q${x + l * 0.5} ${Y} ${x + l * 0.2} ${Y + ry * 0.7}`, null, al('#ffffff', 0.85), 7); };
  const ring = (x: number, ro: number, ri: number, w: number, k: string) => { sh(c, x, 900, 90, 18, 0.3); c.beginPath(); c.ellipse(x + w, Y, ro * 0.3, ro, 0, -Math.PI / 2, Math.PI / 2); c.lineTo(x, Y + ro); c.ellipse(x, Y, ro * 0.3, ro, 0, Math.PI / 2, -Math.PI / 2, true); c.closePath(); paint(c, lin(c, 0, Y - ro, 0, Y + ro, mix(k, '#ffffff', 0.35), [0.3, k], [0.7, mix(k, '#000000', 0.5)], mix(k, '#ffffff', 0.1))); for (let i = 0; i < 16; i++) { const a = -1.5 + i * 0.2; line(c, [[x + Math.cos(a) * ro * 0.3, Y + Math.sin(a) * ro], [x + w + Math.cos(a) * ro * 0.3, Y + Math.sin(a) * ro]], al('#000000', 0.35), 4); } ell(c, x, Y, ro * 0.3, ro, 0, lin(c, x - ro * 0.3, Y - ro, x, Y + ro, mix(k, '#ffffff', 0.5), k)); ell(c, x, Y, ri * 0.3, ri, 0, '#10161a', al('#ffffff', 0.25), 3); };
  // sinar cahaya sebelum optik
  const sx = X(8) - 10; for (let i = -4; i <= 4; i++) { const y0 = Y + i * 40, k = ['#ff5a4a', '#ffb02a', '#3ac06a', '#3a8aff', '#9a5aff'][Math.abs(i)], p = [[60, y0], [X(1), y0], [X(3), Y + i * 27], [X(5), Y + i * 31], [X(6), Y + i * 20], [sx, Y - i * 7]]; line(c, p, al(k, 0.55), 5); for (let q = 0; q < 3; q++) { const m = along(p, fr(t * 3 + q / 3 + i * 0.05)); circ(c, m[0], m[1], 7, k); } }
  // belakang ke hadapan (kanan dahulu)
  sh(c, X(8), 900, 110, 20, 0.3); at(c, X(8), Y, 0, 1, () => { c.transform(0.42, 0.12, 0, 1, 0, 0); rr(c, -190, -190, 380, 380, 20, '#1f8a5a', '#0a3a26', 5); for (let i = 0; i < 10; i++) { rr(c, -184, -160 + i * 34, 26, 14, 2, '#f0c04a'); rr(c, 158, -160 + i * 34, 26, 14, 2, '#f0c04a'); } rr(c, -130, -130, 260, 260, 8, '#14181e', '#c8d0d8', 6); for (let a = 0; a < 8; a++) for (let b = 0; b < 8; b++) rr(c, -116 + a * 29.5, -116 + b * 29.5, 26, 26, 2, mix(['#ff5a4a', '#3ac06a', '#3ac06a', '#3a8aff'][(a % 2) + (b % 2) * 2], '#14181e', 0.55 - 0.5 * Math.max(0, wave(t, 2, (a + b) / 16)))); });
  sh(c, X(7), 900, 60, 14, 0.25); at(c, X(7), Y, 0, 1, () => { c.transform(0.34, 0.1, 0, 1, 0, 0); rr(c, -150, -150, 300, 300, 14, al('#ff7a8a', 0.4), '#b84a5a', 5); rr(c, -120, -130, 60, 260, 10, al('#ffffff', 0.35)); }); glas(X(6), 150, -26, 46, '#7fd8c0'); glas(X(5), 170, 44, 74, '#8fe0d0');
  ring(X(4), 210, 92 + 24 * wave(t, 2), 18, '#3a424c'); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + 0.5 * wave(t, 2), r0 = 92 + 24 * wave(t, 2); poly(c, [[X(4) + Math.cos(a) * r0 * 0.3, Y + Math.sin(a) * r0], [X(4) + Math.cos(a + 1.1) * 196 * 0.3, Y + Math.sin(a + 1.1) * 196], [X(4) + Math.cos(a + 1.9) * 196 * 0.3, Y + Math.sin(a + 1.9) * 196], [X(4) + Math.cos(a + 0.95) * r0 * 0.3, Y + Math.sin(a + 0.95) * r0]], al(mix('#20262e', '#5a646e', i / 7), 0.95), '#0a0d10', 2); } glas(X(3), 190, -60, 10, '#7fd8c0'); glas(X(2), 216, -40, 76, '#8fe0d0'); glas(X(1), 244, -96, 40, '#9fe8d8'); ring(X(0) - 20, 282, 244, 60, '#e8ecef');
};
export const Z0477LensExploded: React.FC = () => <Scene bg={BG} draw={DR} />;
