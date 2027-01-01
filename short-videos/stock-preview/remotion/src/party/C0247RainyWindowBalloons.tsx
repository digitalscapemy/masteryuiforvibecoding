import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon di luar tingkap hujan | titisan mengalir, belon kabur terayun | bilik petang hujan | dari dalam | kaca basah bokeh | kelabu biru, merah, kuning | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const many = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const ST = many(520, 31, (r) => ({x: r() * W, y: r() * H, s: 2 + r() ** 3 * 15, q: 0.8 + r() * 0.5})), RN = many(26, 12, (r, i) => ({x: 40 + ((i + r()) / 26) * W, u: r(), s: 11 + r() * 9, k: 1 + Math.floor(r() * 2), p: r()}));
const BL = [[1120, 420, 200, '#d8343c'], [1420, 560, 220, '#f2c12e'], [1680, 380, 180, '#3f8fd0'], [900, 680, 170, '#e88aa8'], [1290, 800, 170, '#58b48c']] as [number, number, number, string][];
const drop = (g: CanvasRenderingContext2D, x: number, y: number, s: number, q = 1) => { const a = g.createLinearGradient(0, y - s * q, 0, y + s * q); a.addColorStop(0, 'rgba(20,34,48,.55)'); a.addColorStop(0.5, 'rgba(160,185,200,.28)'); a.addColorStop(1, 'rgba(240,250,255,.85)'); g.fillStyle = a; g.beginPath(); g.ellipse(x, y, s * 0.86, s * q, 0, 0, TAU); g.fill(); if (s > 5) { g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.ellipse(x - s * 0.3, y - s * q * 0.4, s * 0.16, s * 0.22, 0.5, 0, TAU); g.fill(); } };
const draw = (g: CanvasRenderingContext2D, t: number) => { lin(g, [[0, '#8ea3b3'], [0.55, '#6b8296'], [1, '#3e5266']]); blob(g, 500, 180, 900, '#d4e0e8', 0.5); for (let i = 0; i < 7; i++) blob(g, 120 + i * 300, 900 + (i % 2) * 90, 330, '#26404a', 0.5); BL.forEach(([x, y, r, c], i) => { const X = x + 26 * wave(t, 1, i * 0.23), Y = y + 20 * wave(t, 2, i * 0.31), q = g.createRadialGradient(X - r * 0.2, Y - r * 0.25, r * 0.2, X, Y, r * 1.12); q.addColorStop(0, rgba(mix(c, '#ffffff', 0.25), 0.95)); q.addColorStop(0.7, rgba(c, 0.92)); q.addColorStop(0.86, rgba(c, 0.5)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.beginPath(); g.arc(X, Y, r * 1.12, 0, TAU); g.fill(); blob(g, X - r * 0.35, Y - r * 0.4, r * 0.4, '#ffffff', 0.55); });
  g.fillStyle = 'rgba(225,236,242,.13)'; g.fillRect(0, 0, W, H); for (const d of ST) { let cut = false; for (const r of RN) { const u = md(r.u + t * r.k), y = -80 + 1240 * (u + 0.05 * Math.sin(u * TAU * 4)); if (Math.abs(d.x - r.x - Math.sin(y / 70 + r.p * 9) * 7) < r.s + d.s && d.y < y && d.y > y - 420) { cut = true; break; } } if (!cut) drop(g, d.x, d.y, d.s, d.q); }
  for (const r of RN) { const u = md(r.u + t * r.k), Y = (v: number) => -80 + 1240 * (v + 0.05 * Math.sin(v * TAU * 4)), y = Y(u), X = (v: number) => r.x + Math.sin(v / 70 + r.p * 9) * 7; g.lineCap = 'round'; for (let i = 0; i < 21; i++) { const v = y - i * 20; g.strokeStyle = `rgba(215,232,242,${0.3 * (1 - i / 21)})`; g.lineWidth = r.s * 1.1 * (1 - i / 30); g.beginPath(); g.moveTo(X(v), v); g.lineTo(X(v - 20), v - 20); g.stroke(); if (i % 4 === 3) drop(g, X(v) + Math.sin(i * 3) * 3, v, 2 + ((i * 7) % 4)); } drop(g, X(y), y, r.s, 1.35); }
  g.fillStyle = '#2b2f36'; g.fillRect(0, 1040, W, 40); g.fillStyle = '#4a515c'; g.fillRect(0, 1040, W, 6); };

export const C0247RainyWindowBalloons: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} s={1.5} /></AbsoluteFill>;
};
