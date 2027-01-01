import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** gelang penuh belon | torus berputar condong | ruang gelap lembut | 3/4 | 3D unjuran canvas | mutiara, emas, biru malam | tengah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#f3ece2', '#d9a640', '#22356f', '#f3ece2', '#c9b9a8', '#e9c36a'];
const B = many(230, 23, (r, i) => ({a: (i / 230) * TAU * 1 + r() * 0.05, b: r() * TAU, s: 30 + r() ** 2 * 46, c: C[Math.floor(r() * 6)], d: 0.7 + r() * 0.5, p: r()}));
const spr: Record<string, HTMLCanvasElement> = {};
const ball = (c: string) => spr[c] ??= (() => { const k = document.createElement('canvas'); k.width = k.height = 320; const g = k.getContext('2d')!, q = g.createRadialGradient(112, 92, 6, 160, 156, 166); q.addColorStop(0, '#ffffff'); q.addColorStop(0.14, mix(c, '#ffffff', 0.55)); q.addColorStop(0.45, c); q.addColorStop(0.85, mix(c, '#060a24', 0.55)); q.addColorStop(1, mix(c, '#4a62b0', 0.45)); g.fillStyle = q; g.beginPath(); g.arc(160, 160, 157, 0, TAU); g.fill(); return k; })();
const bg = (g: CanvasRenderingContext2D) => { const q = g.createRadialGradient(960, 540, 60, 960, 540, 1150); q.addColorStop(0, '#31437f'); q.addColorStop(0.5, '#16204e'); q.addColorStop(1, '#070b22'); g.fillStyle = q; g.fillRect(0, 0, W, H); };
const draw = (g: CanvasRenderingContext2D, t: number) => { const ax = -0.5 + 0.1 * wave(t, 1), L = B.map((b) => { const a = b.a + TAU * t, q = b.b + TAU * t, R = 660 + Math.cos(q) * 96 * b.d, p = [Math.cos(a) * R, Math.sin(a) * R * 0.66, Math.sin(q) * 96 * b.d]; const y = p[1] * Math.cos(ax) - p[2] * Math.sin(ax), z = p[1] * Math.sin(ax) * 1.3 + p[2] * Math.cos(ax); return {x: p[0], y: y * 1.0, z, b}; }).sort((a, b) => a.z - b.z); for (const l of L) { const k = 1400 / (1400 - l.z), s = l.b.s * k * (1 + 0.03 * wave(t, 3, l.b.p)), x = 960 + l.x * k, y = 540 + l.y * k; g.drawImage(ball(l.b.c), x - s, y - s, s * 2, s * 2); const d = cl(-l.z / 420); if (d > 0.02) { g.fillStyle = `rgba(10,16,46,${d * 0.75})`; g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); } } const r = mulberry32(4); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * H, p = r(), s = 1.5 + r() * 2.5, o = Math.max(0, wave(t, 1 + (i % 3), p)); g.fillStyle = `rgba(255,226,160,${o * 0.8})`; g.beginPath(); g.arc(x, y + 20 * wave(t, 1, p), s, 0, TAU); g.fill(); } };

export const C0250BalloonRing: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={bg} /><Cv d={draw} t={t} /></AbsoluteFill>;
};
