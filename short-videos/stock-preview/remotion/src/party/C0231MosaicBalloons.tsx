import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, pulse, useT} from '../lib';

/** gugusan belon jubin mozek | jubin berkilau bergelombang | dinding | hadapan | mozek | nilam, emas, delima | kanan */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number) => ((v % 1) + 1) % 1;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const BL = [[620, 400, 190, '#c8152f', '#ff6b5e'], [380, 560, 165, '#1446b8', '#55a3ff'], [800, 640, 170, '#e0a01a', '#ffe08a']] as [number, number, number, string, string][];
type T = {p: number[][]; c: string; k: number; u: number};
const TL: T[] = (() => { const r = mulberry32(12), o: T[] = [], q = (x: number, y: number, a: number, w: number, h: number, c: string, u: number) => { const C = Math.cos(a), S = Math.sin(a); o.push({p: [[-w, -h], [w, -h], [w, h], [-w, h]].map(([i, j]) => { const e = i * (0.88 + r() * 0.14), f = j * (0.88 + r() * 0.14); return [x + e * C - f * S, y + e * S + f * C]; }), c: mix(c, r() > 0.5 ? '#ffffff' : '#061030', r() * 0.22), k: r(), u}); };
  const inside = (x: number, y: number) => BL.some((b) => Math.hypot((x - b[0]) / 1, (y - b[1]) / 1.14) < b[2] + 15);
  for (let R = 30; R < 1750; R += 27) { const n = Math.floor((TAU * R) / 29); for (let i = 0; i < n; i++) { const a = (i / n) * TAU + R, x = 600 + Math.cos(a) * R, y = 1010 + Math.sin(a) * R; if (x < -20 || x > W + 20 || y < -20 || y > H + 20 || inside(x, y)) continue; q(x, y, a, 12.4, 12.6, (Math.floor(R / 27) % 6 === 0) ? '#d9b65a' : ['#e9e2cf', '#dcd6c8', '#f4efe0', '#cfd6d4'][Math.floor(r() * 4)], x / W); } }
  for (const b of BL) for (let R = 8; R < b[2] + 4; R += 23) { const n = Math.max(1, Math.floor((TAU * R) / 24)); for (let i = 0; i < n; i++) { const a = (i / n) * TAU, x = b[0] + Math.cos(a) * R, y = b[1] + Math.sin(a) * R * 1.12; if (BL.slice(BL.indexOf(b) + 1).some((d) => Math.hypot(x - d[0], (y - d[1]) / 1.14) < d[2] + 14)) continue; const l = Math.hypot(x - b[0] + b[2] * 0.35, y - b[1] + b[2] * 0.4) / b[2]; q(x, y, a, 10.6, 10.4, l < 0.34 ? '#fff4e0' : mix(b[4], b[3], cl(l * 0.85)), x / W); } } return o; })();
const draw = (g: CanvasRenderingContext2D, t: number) => { g.fillStyle = '#5d5a58'; g.fillRect(0, 0, W, H); for (const q of TL) { const s = pulse(t, md(q.u * 0.55 + q.p[0][1] / 3600 + q.k * 0.03), 0.045) + 0.5 * pulse(t, md(q.k), 0.02); g.fillStyle = s > 0.02 ? mix(q.c, '#ffffff', Math.min(0.85, s * 0.75)) : q.c; g.beginPath(); q.p.forEach((a, i) => i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1])); g.fill(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(q.p[3][0], q.p[3][1]); g.lineTo(q.p[0][0], q.p[0][1]); g.lineTo(q.p[1][0], q.p[1][1]); g.stroke(); }
  g.lineWidth = 7; g.strokeStyle = '#8c6a1c'; for (const b of BL) { g.beginPath(); for (let i = 0; i <= 30; i++) { const u = i / 30, x = b[0] + (600 - b[0]) * u * u + Math.sin(u * 7 + b[0]) * 9 * (1 - u) + Math.sin(TAU * 2 * t + u * 5) * 5 * Math.sin(u * Math.PI), y = b[1] + b[2] * 1.15 + (1080 - b[1] - b[2]) * u; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } };

export const C0231MosaicBalloons: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} s={1.5} /></AbsoluteFill>;
};
