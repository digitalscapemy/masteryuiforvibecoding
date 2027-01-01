import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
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
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bilah apertur membuka kepada galaksi; bilah buka tutup, galaksi berputar. Teknik: fotorealistik gradient. */
const BG = (c: any) => { fill(c, '#05040d'); };
const gal = (c: any, t: number) => { fill(c, rad(c, 960, 540, 620, '#4a2a8a', [0.5, '#1c1450'], '#07051a')); for (let i = 0; i < 1500; i++) { const r = mulberry32(Math.floor(i / 3) + 2), d = r() ** 0.7 * 560, arm = i % 3, a = (arm * TAU) / 3 + d * 0.0105 + (r() - 0.5) * (1.1 - d / 900) + t * TAU * (1 / 3) * 1, x = Math.cos(a) * d, y = Math.sin(a) * d * 0.72; const q = d / 560; circ(c, 960 + x * 0.96 - y * 0.25, 540 + y * 0.96 + x * 0.2, 0.9 + r() * 3.1 * (1 - q * 0.5), al(mix(mix('#fff0d0', '#c08aff', q * 1.6), '#5ab8ff', clamp(q * 2 - 1)), 0.5 + r() * 0.5)); } glow(c, 960, 540, 260, '#ffe8c0', 0.95); glow(c, 960, 540, 520, '#a060ff', 0.28); };
const DR = (c: any, t: number) => {
  const op = 0.5 + 0.5 * Math.cos(TAU * t), R = 490, n = 9, ap = 70 + 330 * op; clip(c, () => { c.beginPath(); c.arc(960, 540, R + 4, 0, TAU); }, () => { gal(c, t);
    // bilah: setiap satu menutup separuh satah luar garis singgung
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU + op * 0.9, nx = Math.cos(a), ny = Math.sin(a), tx = -ny, ty = nx, P = (d: number, s: number) => [960 + nx * d + tx * s, 540 + ny * d + ty * s], k = 0.5 + 0.5 * Math.sin(a * 1 - 0.8); c.beginPath(); const q = [P(ap, -ap * Math.tan(Math.PI / n) - 6), P(ap, 900), P(900, 900), P(900, -60)]; q.forEach((m, j) => (j ? c.lineTo(m[0], m[1]) : c.moveTo(m[0], m[1]))); c.closePath(); const A = P(ap, 0), B = P(R, 0); paint(c, lin(c, A[0], A[1], B[0], B[1], mix('#3a3e4a', '#c8ced8', k), [0.5, mix('#23262f', '#8a92a0', k)], '#1a1c24')); line(c, [q[0], P(ap, ap * Math.tan(Math.PI / n) + 30)], al('#f0f4fa', 0.35 + 0.5 * k), 3); for (let j = 1; j < 9; j++) line(c, [P(ap + j * 26, -40), P(ap + j * 26, 700)], al('#ffffff', 0.035), 2); } });
  // laras kanta
  for (let i = 0; i < 9; i++) circ(c, 960, 540, R + 12 + i * 15, null, lin(c, 400, 0, 1520, H, ['#565c68', '#1b1d24'][i % 2], ['#1b1d24', '#3a3e48'][i % 2], ['#8a92a0', '#0e0f14'][i % 2]), 15.5); for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU + 0.9 * op, r0 = R + 78, r1 = R + 112; line(c, [[960 + Math.cos(a) * r0, 540 + Math.sin(a) * r0], [960 + Math.cos(a) * r1, 540 + Math.sin(a) * r1]], al('#05040d', 0.75), 9); } for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; circ(c, 960 + Math.cos(a) * (R + 40), 540 + Math.sin(a) * (R + 40), i % 3 ? 4 : 8, i % 3 ? '#9aa2b0' : '#a070ff'); } c.beginPath(); c.arc(960, 540, R - 24, -2.5, -1.7); paint(c, null, al('#ffffff', 0.16), 26); glow(c, 960 + 250, 540 + 250, 120, '#8a7aff', 0.25 * op);
};
export const Z0464ApertureGalaxy: React.FC = () => <Scene bg={BG} draw={DR} />;
