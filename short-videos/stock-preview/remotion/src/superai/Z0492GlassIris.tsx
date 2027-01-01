import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** iris mata kaca warna berputar; panel iris berputar, pupil mengembang. Teknik: kaca warna. */
const ld = (c: any, p: any[], k: string, g: number) => { const x = p.reduce((a, q) => a + q[0], 0) / p.length, y = p.reduce((a, q) => a + q[1], 0) / p.length, R = Math.max(...p.map((q) => Math.hypot(q[0] - x, q[1] - y))) + 1; poly(c, p, rad(c, x, y, R, mix(k, '#ffffff', 0.3 + g * 0.55), [0.65, mix(k, '#ffffff', g * 0.35)], mix(k, '#04030a', 0.4 - g * 0.3)), '#07070c', 8); };
const BG = (c: any) => { fill(c, rad(c, 960, 540, 1150, '#1c2034', '#06070d')); for (let i = 0; i < 300; i++) { const r = mulberry32(i); ell(c, r() * W, r() * H, 20 + r() * 80, 10 + r() * 40, r() * 3, al(r() > 0.5 ? '#2a3050' : '#05060a', 0.2)); } glow(c, 960, 540, 760, '#3f8fe0', 0.28); };
const DR = (c: any, t: number) => {
  const X = 960, Y = 540, pu = 92 + 34 * wave(t, 1), EN = (a: number) => [X + Math.cos(a) * 820, Y + Math.sin(a) * 400 * Math.abs(Math.sin(a)) ** 0.12]; c.save(); c.beginPath(); const almond: any[] = []; for (let i = 0; i <= 60; i++) { const u = i / 60; almond.push([X - 850 + 1700 * u, Y - 440 * Math.sin(u * Math.PI) ** 0.85]); } for (let i = 60; i >= 0; i--) { const u = i / 60; almond.push([X - 850 + 1700 * u, Y + 400 * Math.sin(u * Math.PI) ** 0.85]); } void EN; almond.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.clip();
  const sweep = (a: number) => pulse(t * 2, fr(a / TAU), 0.09); // luar iris: gading dan emas
  for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) { const a = ((i + (r % 2) * 0.5) / 26) * TAU, b = a + TAU / 26, r0 = 372 + r * 130, r1 = r0 + 130; ld(c, [[a, r0], [b, r0], [b, r1], [a, r1]].map(([q, d]) => [X + Math.cos(q) * d, Y + Math.sin(q) * d]), r === 0 ? '#e8dcc0' : r === 1 ? (i % 2 ? '#d8c8a0' : '#f4ecd8') : i % 2 ? '#e0a040' : '#c87a2a', 0.25 * sweep(a)); }
  const rings = [[200, 24, '#1f5fc0', '#2f8fe0', 1], [262, 24, '#1fa070', '#3fd0a0', -1], [318, 24, '#1f4fa0', '#5a7ae8', 1], [372, 24, '#e0a83a', '#1f8fb0', -1]] as any[]; rings.slice().reverse().forEach(([R, n, h1, h2, d], ri) => { const idx = 3 - ri, r0 = idx ? rings[idx - 1][0] : pu, rot = (d * t * TAU) / 6; for (let i = 0; i < n; i++) { const a = (i / n) * TAU + rot, b = a + TAU / n, m = (a + b) / 2; if (idx === 1 || idx === 3) { ld(c, [[a, r0], [b, r0], [m, R]].map(([q, e]) => [X + Math.cos(q) * e, Y + Math.sin(q) * e]), i % 2 ? h1 : h2, sweep(a + TAU)); ld(c, [[b, r0], [m, R], [m + TAU / n, R]].map(([q, e]) => [X + Math.cos(q) * e, Y + Math.sin(q) * e]), i % 2 ? h2 : mix(h1, '#08203a', 0.3), sweep(a + TAU)); } else ld(c, [[a, r0], [b, r0], [b, R], [a, R]].map(([q, e]) => [X + Math.cos(q) * e, Y + Math.sin(q) * e]), i % 4 === 0 ? '#e0a83a' : i % 2 ? h1 : h2, sweep(a + TAU)); } });
  circ(c, X, Y, pu, rad(c, X, Y, pu, '#2a1a5a', [0.7, '#0e0a2a'], '#05040e'), '#07070c', 12); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU - (TAU * t) / 8; poly(c, [[X + Math.cos(a) * pu * 0.3, Y + Math.sin(a) * pu * 0.3], [X + Math.cos(a + 0.24) * pu * 0.86, Y + Math.sin(a + 0.24) * pu * 0.86], [X + Math.cos(a - 0.24) * pu * 0.86, Y + Math.sin(a - 0.24) * pu * 0.86]], mix('#4a3ac0', '#9affff', 0.3 + 0.3 * wave(t, 2, i / 8)), '#07070c', 5); } circ(c, X, Y, pu * 0.24, '#fff6d0', '#07070c', 5); glow(c, X, Y, pu * 1.6, '#9affff', 0.35); poly(c, [[X - 130, Y - 190], [X - 70, Y - 220], [X - 50, Y - 160], [X - 110, Y - 140]], al('#ffffff', 0.75), '#07070c', 7); c.restore(); poly(c, almond, null, '#07070c', 34); poly(c, almond, null, '#c89a4a', 9);
};
export const Z0492GlassIris: React.FC = () => <Scene bg={BG} draw={DR} />;
