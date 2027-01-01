import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** labah-labah pelompat robot dengan lapan kanta; kanta berputar dan memfokus. Teknik: gouache. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#f4b04a', [0.45, '#e86a5a'], '#8a2f7a')); const r = mulberry32(4); for (let i = 0; i < 170; i++) ell(c, r() * W, r() * H, 60 + r() * 200, 14 + r() * 46, -0.35 + r() * 0.2, al(['#ffd27a', '#d8406a', '#5a1f6a', '#ff9a5a'][i % 4], 0.14)); for (let i = 0; i < 16; i++) circ(c, r() * W, r() * 700, 30 + r() * 90, al('#fff0b8', 0.1)); };
const DR = (c: any, t: number) => {
  const X = 960, Y = 640 + 7 * wave(t, 2), M = '#1a3f5a', T1 = '#1fa8a8', T2 = '#5fe0d0'; path(c, `M-20 960 Q480 880 960 930 Q1500 980 ${W + 20} 880 L${W + 20} 1000 Q1480 1090 960 1040 Q460 1000 -20 1070Z`, '#4a2038'); path(c, `M-20 968 Q480 890 960 940 Q1500 990 ${W + 20} 890`, null, '#8a4a5a', 12); for (const [x, y, a] of [[220, 930, -0.6], [1700, 920, -2.4], [1560, 960, 0.6]]) at(c, x, y, a + 0.05 * wave(t, 1, x), 1, () => { path(c, 'M0 0 Q70 -50 170 0 Q70 50 0 0Z', '#2f8a5a'); line(c, [[0, 0], [160, 0]], '#1a5a3a', 4); });
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const ph = 0.06 * wave(t, 2, i * 0.25 + (s > 0 ? 0.5 : 0)), a0 = [-0.75, -0.35, 0.05, 0.4][i] + ph, k = [X + s * (180 + Math.cos(a0) * 190), Y - 40 + i * 20 + Math.sin(a0) * 230 - 60], f = [X + s * ([560, 510, 420, 300][i]), 950 + [-26, -8, 6, 10][i]], m = [lerp(k[0], f[0], 0.55) + s * 30, lerp(k[1], f[1], 0.5)]; for (const [w, h] of [[44, M], [26, T1], [8, T2]] as any[]) { line(c, [[X + s * 110, Y + 30], k, m, f], h, w); } circ(c, k[0], k[1], 30, M); circ(c, k[0], k[1], 18, '#f0c04a'); circ(c, m[0], m[1], 22, M); circ(c, m[0], m[1], 12, '#f0c04a'); }
  ell(c, X, Y - 40, 300, 210, 0, M); ell(c, X, Y - 54, 286, 196, 0, T1); for (let i = 0; i < 90; i++) { const r = mulberry32(i + 7), a = r() * TAU, d = Math.sqrt(r()); const x = X + Math.cos(a) * d * 270, y = Y - 60 + Math.sin(a) * d * 180; ell(c, x, y, 20 + r() * 26, 5 + r() * 6, a * 0.2, al(r() > 0.5 ? T2 : M, 0.22)); } path(c, `M${X - 180} ${Y - 200} Q${X} ${Y - 270} ${X + 180} ${Y - 200} Q${X} ${Y - 220} ${X - 180} ${Y - 200}Z`, '#f0c04a');
  const eye = (x: number, y: number, R: number, k: number) => { const fx = 0.34 * R * wave(t, 1, k * 0.13), fy = 0.16 * R * wave(t, 2, k * 0.2), z = 0.5 + 0.12 * wave(t, 3, k / 8); circ(c, x, y + R * 0.08, R * 1.16, al('#0a1a28', 0.5)); circ(c, x, y, R * 1.12, '#f0c04a'); circ(c, x, y, R, '#0c1c2a'); at(c, x, y, TAU * t * (k % 2 ? 1 : -1), 1, () => { for (let i = 0; i < 16; i++) { c.rotate(TAU / 16); rr(c, -R * 0.035, R * 0.8, R * 0.07, R * 0.16, 2, '#f0c04a'); } }); circ(c, x + fx * 0.4, y + fy * 0.4, R * 0.76, rad(c, x + fx * 0.5, y + fy * 0.5, R * 0.8, '#ff5fae', [0.5, '#8a2f9a'], '#1a1040')); circ(c, x + fx, y + fy, R * z * 0.72, '#07080f'); circ(c, x + fx, y + fy, R * z * 0.72, null, '#5fe0ff', R * 0.05); ell(c, x - R * 0.34, y - R * 0.4, R * 0.24, R * 0.15, -0.6, al('#ffffff', 0.9)); circ(c, x + R * 0.34, y + R * 0.36, R * 0.08, al('#ffffff', 0.7)); };
  eye(X - 92, Y - 50, 86, 0); eye(X + 92, Y - 50, 86, 1); eye(X - 222, Y - 76, 50, 2); eye(X + 222, Y - 76, 50, 3); eye(X - 140, Y - 176, 30, 4); eye(X + 140, Y - 176, 30, 5); eye(X - 66, Y - 196, 22, 6); eye(X + 66, Y - 196, 22, 7); for (const s of [-1, 1]) { const q = 0.16 * wave(t, 4, s > 0 ? 0.4 : 0); at(c, X + s * 46, Y + 76, s * (0.1 + q), 1, () => { path(c, `M-30 0 Q-34 70 ${s * -6} 106 Q34 70 30 0Z`, M); path(c, `M-20 4 Q-24 60 ${s * -4} 86 Q22 60 20 4Z`, T2); poly(c, [[s * -16, 98], [s * 8, 98], [s * -8, 132]], '#f0c04a'); }); }
};
export const Z0469SpiderEightEyes: React.FC = () => <Scene bg={BG} draw={DR} />;
