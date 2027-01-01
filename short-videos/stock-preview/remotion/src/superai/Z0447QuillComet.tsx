import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** pena bulu meluncur sebagai komet; ekor dakwat bintang beralun. Teknik: gradient fantasi. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#120a33', [0.5, '#2b1458'], '#5a1f66')); for (let i = 0; i < 26; i++) { const r = mulberry32(i + 3); const x = r() * W, y = r() * H; c.fillStyle = rad(c, x, y, 360, al(['#5a3fd0', '#c0409a', '#2a5ad0'][i % 3], 0.13), al('#000000', 0)); c.fillRect(x - 360, y - 360, 720, 720); } const r = mulberry32(8); for (let i = 0; i < 520; i++) circ(c, r() * W, r() * H, 0.6 + r() * r() * 3, al('#fff4e0', 0.25 + r() * 0.7)); };
const DR = (c: any, t: number) => {
  for (let i = 0; i < 26; i++) { const r = mulberry32(i + 90), x = r() * W, y = r() * H, g = Math.max(0, wave(t, 1 + (i % 3), r())) ** 3, s = 16 + r() * 14; line(c, [[x - s * g, y], [x + s * g, y]], al('#fff4e0', g), 2); line(c, [[x, y - s * g], [x, y + s * g]], al('#fff4e0', g), 2); }
  const hx = 1330 + 24 * wave(t, 1), hy = 330 + 22 * wave(t, 1, 0.25), N = 240, TP = (u: number, o: number) => { const L = u * 1900; return [hx - L * 0.93, hy + L * 0.42 + Math.sin(u * 7 - TAU * t * 2 + o) * 70 * u + o * 46 * u]; };
  c.lineCap = 'butt'; for (let k = -3; k <= 3; k++) { const p: any[] = []; for (let i = 0; i <= 70; i++) p.push(TP(i / 70, k)); for (let i = 0; i < 70; i++) { const u = i / 70, w = (7 - Math.abs(k)) * 5 * (1 - u) * Math.min(1, u * 8 + 0.2); line(c, [p[i], p[i + 1]], al(['#ff7ac0', '#ffb36a', '#ffe08a', '#fff6d8', '#ffe08a', '#c98aff', '#8a7aff'][k + 3], 0.62 * (1 - u) ** 1.1), w * 1.5); } }
  c.lineCap = 'round'; for (let i = 0; i < N; i++) { const r = mulberry32(i + 300), u = fr(t * (1 + (i % 2)) + r()), p = TP(u, (r() - 0.5) * 9), g = (1 - u) * Math.min(1, u * 12), s = (2 + r() * 6) * g; if (i % 4 === 0) poly(c, star(p[0], p[1], 4, s * 2.4, s * 0.7, u * 4), al('#fff0b8', g)); else circ(c, p[0], p[1], s * 0.7, al(i % 3 ? '#ffd27a' : '#ff9ad0', g)); }
  glow(c, hx + 60, hy - 10, 330, '#ffd890', 0.75);
  // pena bulu: mata pena di depan kanan atas
  at(c, hx, hy, -0.42 + 0.03 * wave(t, 2), 1, () => { const B: any[] = [], D: any[] = []; for (let i = 0; i <= 26; i++) { const u = i / 26, x = -560 + u * 620, h = 92 * Math.sin(Math.min(1, u * 1.12 + 0.06) * Math.PI) ** 0.7; B.push([x, -h + 10 * Math.sin(u * 9 - TAU * t * 2)]); D.push([x + 16, h * 0.8 + 8 * Math.sin(u * 8 - TAU * t * 2)]); } path(c, '', null); poly(c, [...B, ...D.slice().reverse()], lin(c, -560, 0, 80, 0, '#c98aff', [0.5, '#ffc0dc'], '#fff6e4')); for (let i = 1; i < 26; i++) { const x = -560 + (i / 26) * 620; line(c, [[x + 40, 0], B[i]], al('#8a3f9a', 0.4), 2); line(c, [[x + 40, 2], D[i]], al('#8a3f9a', 0.4), 2); } for (const i of [6, 13, 19]) poly(c, [B[i], [B[i][0] + 34, B[i][1] * 0.35], [B[i][0] + 14, B[i][1]]], '#4a2370'); path(c, 'M-590 6 Q-200 -14 130 -2 L130 8 Q-200 8 -590 6Z', '#fffaf0'); path(c, 'M120 -9 L170 -13 L262 2 L170 15 L120 11Z', '#f0b840'); line(c, [[190, 1], [258, 2]], '#7a4a10', 3); circ(c, 186, 1, 5, '#7a4a10'); circ(c, 264, 2, 6, '#ffffff'); }); const e = [hx + Math.cos(-0.42) * 262, hy + Math.sin(-0.42) * 262]; glow(c, e[0], e[1], 130 + 20 * wave(t, 4), '#fff4c0', 1); const s = 60 + 14 * wave(t, 4); poly(c, star(e[0], e[1], 4, s, 7), '#ffffff');
};
export const Z0447QuillComet: React.FC = () => <Scene bg={BG} draw={DR} />;
