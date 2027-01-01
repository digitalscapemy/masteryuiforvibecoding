import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** padang bulu deria yang melentur oleh bunyi; gelombang melentur bulu, hujung menyala. Teknik: 3D canvas. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#071a3a', [0.5, '#123a63'], '#0a1f3c')); glow(c, 1300, 250, 800, '#3f8fd8', 0.3); };
const DR = (c: any, t: number) => {
  for (let k = 0; k < 5; k++) { const u = fr(t * 2 + k / 5), x = -200 + u * 2400; c.beginPath(); c.ellipse(-300, 330, x + 300, (x + 300) * 0.5, 0, -0.55, 0.42); paint(c, null, al('#8fd8ff', 0.3 * Math.sin(u * Math.PI)), 5); }
  const F: any[] = []; for (let j = 0; j < 17; j++) for (let i = 0; i < 44; i++) { const r = mulberry32(j * 97 + i), X = (i - 21.5 + (j % 2) * 0.5) * 0.42 + (r() - 0.5) * 0.14, Z = (j - 3) * 0.52 + (r() - 0.5) * 0.16; F.push([X, Z, r(), r()]); }
  F.sort((a, b) => b[1] - a[1]).forEach(([X, Z, r1, r2]) => { const V = (x: number, y: number, z: number) => { const k = 980 / (3.4 + z); return [960 + x * k, 400 - (y - 1.55) * k * 0.96, k]; }; const d = Math.hypot(X + 8, Z * 0.9), w = Math.sin(TAU * (d / 5.2 - t * 2)), e = Math.max(0, w) ** 2, bend = 0.1 + e * 0.95 + 0.03 * Math.sin(TAU * (t * 3 + r1)), L = 1.05 + r2 * 0.5, fog = clamp(Z / 9), b = V(X, 0, Z), col = mix(mix('#b8682f', '#ffb25a', e), '#1a4470', fog * 0.8); const p: any[] = []; for (let q = 0; q <= 8; q++) { const u = q / 8, a = bend * u * 1.15; p.push(V(X + (Math.sin(a) * L * u) * 0.95, Math.cos(a) * L * u, Z)); }
    const wd = b[2] * 0.028; for (let q = 0; q < 8; q++) line(c, [p[q], p[q + 1]], mix(mix('#3a1c18', '#16365c', fog), col, (q + 2) / 9), wd * (1.25 - q * 0.09)); const tp = p[8], rs = b[2] * (0.045 + 0.03 * e); if (e > 0.25) glow(c, tp[0], tp[1], rs * 5, '#7fe0ff', 0.75 * e * (1 - fog * 0.6)); circ(c, tp[0], tp[1], rs, mix(mix('#ffcf8a', '#e8fbff', e), '#3a6a98', fog * 0.7)); circ(c, b[0], b[1], wd * 1.4, mix('#2a1414', '#16365c', fog)); });
};
export const Z0452HairCellMeadow: React.FC = () => <Scene bg={BG} draw={DR} />;
