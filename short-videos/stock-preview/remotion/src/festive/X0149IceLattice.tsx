import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

type N3 = {x: number; y: number; z: number};
const LAT = (() => { const a = 105, o: N3[] = [], b: number[][] = []; for (let l = -1; l <= 1; l++) for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) for (const s of [0, 1]) { const x = a * Math.sqrt(3) * (i + j / 2) + (s ? a * Math.sqrt(3) * 0.5 : 0) - a * 0.433 * 2 , z = a * 1.5 * j + (s ? a * 0.5 : 0) - 0, y = l * 150 + ((s ? 1 : -1) * (l % 2 ? -1 : 1)) * 20; if (Math.hypot(x, z) < 365) o.push({x, y, z}); } o.forEach((p, i) => o.forEach((q, j) => { if (j <= i) return; const d = Math.hypot(p.x - q.x, p.z - q.z), dy = Math.abs(p.y - q.y); if ((d < 112 && dy < 60 && d > 1) || (d < 2 && dy < 130)) b.push([i, j]); })); return {o, b}; })();
const draw = (c: CanvasRenderingContext2D, t: number) => {
  let g = c.createRadialGradient(960, 520, 60, 960, 540, 1150); g.addColorStop(0, '#1d4f86'); g.addColorStop(0.5, '#0e2b57'); g.addColorStop(1, '#050d24'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const A = (TAU * t) / 1, tx = 0.46 + 0.1 * wave(t, 1), P = (p: N3) => { const x = p.x * Math.cos(A) - p.z * Math.sin(A), z = p.x * Math.sin(A) + p.z * Math.cos(A), y = p.y * Math.cos(tx) - z * Math.sin(tx), Z = p.y * Math.sin(tx) + z * Math.cos(tx), k = (1.28 * 1150) / (1150 - Z); return [960 + x * k, 540 + y * k, Z, k]; };
  const Q = LAT.o.map(P); const it: {z: number; f: () => void}[] = [];
  LAT.b.forEach(([i, j], n) => { const a = Q[i], b = Q[j], z = (a[2] + b[2]) / 2, d = cl((z + 420) / 840), r = Math.hypot(LAT.o[i].x, LAT.o[i].z, LAT.o[i].y), e = pulse(t * 2 - Math.floor(t * 2), mod(r / 520 + 0.05), 0.07); it.push({z: z - 4, f: () => { c.lineCap = 'round'; c.strokeStyle = `rgba(150,214,255,${0.2 + 0.5 * d})`; c.lineWidth = (2 + 6 * d) * 1; c.setLineDash(LAT.o[i].x === LAT.o[j].x ? [10, 12] : []); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.setLineDash([]); if (e > 0.05) { c.strokeStyle = `rgba(255,255,255,${e * 0.9})`; c.lineWidth = 3 + 7 * d; c.stroke(); } const p = mod(t * 3 + n * 0.381); c.fillStyle = `rgba(255,255,255,${0.9 * d * Math.sin(p * Math.PI)})`; c.beginPath(); c.arc(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, 2 + 3.4 * d, 0, TAU); c.fill(); }}); });
  const ball = (x: number, y: number, r: number, a: string, b: string, al: number) => { const q = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); q.addColorStop(0, '#ffffff'); q.addColorStop(0.3, a); q.addColorStop(1, b); c.globalAlpha = al; c.fillStyle = q; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.globalAlpha = 1; };
  LAT.o.forEach((p, i) => { const q = Q[i], d = cl((q[2] + 420) / 840); it.push({z: q[2], f: () => ball(q[0], q[1], 22 * q[3], mix('#7f3f5a', '#ff7f6a', d), mix('#3a2146', '#b51f35', d), 0.55 + 0.45 * d)}); const nb = LAT.b.filter((b) => b[0] === i || b[1] === i).slice(0, 2); nb.forEach((b) => { const o = LAT.o[b[0] === i ? b[1] : b[0]], L = Math.hypot(o.x - p.x, o.y - p.y, o.z - p.z), w = 34 + 3 * wave(t, 6, i * 0.17), h = P({x: p.x + ((o.x - p.x) / L) * w, y: p.y + ((o.y - p.y) / L) * w, z: p.z + ((o.z - p.z) / L) * w}); it.push({z: h[2] + 0.5, f: () => ball(h[0], h[1], 11.5 * h[3], mix('#6f93c0', '#eaf6ff', d), mix('#2f4f80', '#6fb4ea', d), 0.55 + 0.45 * d)}); }); });
  it.sort((a, b) => a.z - b.z).forEach((q) => q.f());
  rg(5, 70, (r, i) => { const p = mod(r() + t * (i % 2 ? 1 : -1)), x = r() * W, k = 0.5 + 0.5 * wave(t, 2, r()); c.strokeStyle = `rgba(150,214,255,${0.16 + 0.24 * k})`; c.lineWidth = 2; const s = 6 + r() * 20, a = t * TAU * (1 / 6) * (i % 2 ? 1 : -1) * 1 + r() * 6; c.beginPath(); for (let j = 0; j <= 6; j++) { const b = a + (j * TAU) / 6; c[j ? 'lineTo' : 'moveTo'](x + Math.cos(b) * s, p * 1160 - 40 + Math.sin(b) * s); } c.stroke(); return 0; });
};
export const X0149IceLattice: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#0e2b57'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
