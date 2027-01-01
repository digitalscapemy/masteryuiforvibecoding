import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** gunung spektrogram bunyi; rabung bergerak ke depan. Teknik: garis rabung. */
const BG = (c: any) => { fill(c, '#08080c'); c.fillStyle = rad(c, 960, 300, 1000, al('#5a1020', 0.35), al('#08080c', 0)); c.fillRect(0, 0, W, H); circ(c, 960, 330, 190, lin(c, 0, 140, 0, 520, '#ff4a3a', '#a01030')); for (let i = 0; i < 9; i++) { c.fillStyle = '#0a070c'; c.fillRect(760, 350 + i * 20, 400, 3 + i * 1.2); } };
const DR = (c: any, t: number) => {
  const NR = 40, hgt = (x: number, row: number) => { const r = mulberry32(((row % NR) + NR) % NR * 13 + 5), rr_ = ((row % NR) + NR) % NR / NR * TAU; let s = 0; for (let k = 0; k < 6; k++) { const c0 = 0.12 + k * 0.155 + 0.05 * Math.sin(rr_ * (1 + k % 3) + k), am = (0.4 + 0.6 * Math.abs(Math.sin(rr_ * (2 + k % 4) + k * 1.7))) * (k === 1 ? 1.3 : 0.75); s += am * Math.exp(-(((x - c0) / 0.028) ** 2)); } return s + r() * 0.04 + 0.05 * Math.abs(Math.sin(x * 90 + row * 3)) * s; };
  const sc = t * NR; for (let i = NR; i >= 0; i--) { const d = (i - fr(sc)) / NR, row = Math.floor(sc) + i; if (d < 0 || d > 1) continue; const z = 1 / (0.18 + d * 1.5), y = 500 + z * 118, half = 300 + z * 260, A = z * 62, p: any[] = []; for (let q = 0; q <= 150; q++) { const u = q / 150, e = Math.sin(u * Math.PI) ** 0.5; p.push([960 + (u - 0.5) * 2 * half, y - hgt(u, row) * A * e]); } c.beginPath(); p.forEach((m, k) => (k ? c.lineTo(m[0], m[1]) : c.moveTo(m[0], m[1]))); c.lineTo(960 + half, y + 400); c.lineTo(960 - half, y + 400); c.closePath(); c.fillStyle = '#08080c'; c.fill(); const a = ss(1, 0.8, d); for (let w = 0; w < 1; w++) line(c, p, al(row % 8 === 0 ? '#ff4a3a' : '#f4f1ea', a * (0.35 + 0.65 * (1 - d))), 1.2 + z * 0.55); }
};
export const Z0463SpectrogramRidge: React.FC = () => <Scene bg={BG} draw={DR} />;
