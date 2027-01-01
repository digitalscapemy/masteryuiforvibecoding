import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** terowong reben berpilin | terbang melalui lilitan reben | abstrak | POV | terowong canvas | pink, putih, merah | tengah */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#ff4f86', '#ffffff', '#d3123e', '#ffa9c6', '#ff7aa8', '#b80d3a'];
const draw = (g: CanvasRenderingContext2D, t: number) => { const q = g.createRadialGradient(960, 540, 0, 960, 540, 1100); q.addColorStop(0, '#fff2f4'); q.addColorStop(0.2, '#ffc4d4'); q.addColorStop(1, '#6a0828'); g.fillStyle = q; g.fillRect(0, 0, W, H); const N = 130, B = 6; const P = (i: number, a: number) => { const z = i / N, d = 0.2 * Math.exp(z * 3.3), cx = 960 + 150 * Math.sin(TAU * (t + d * 0.16)) * Math.min(1, d * 0.5), cy = 540 + 96 * Math.cos(TAU * (t + d * 0.13)) * Math.min(1, d * 0.5), r = 330 / d; return [cx + Math.cos(a) * r * 1.28, cy + Math.sin(a) * r]; };
  for (let i = N - 1; i >= 0; i--) { const z = i / N, u = i * 0.03 + t * 3, sh = Math.exp(-z * 1.6); for (let b = 0; b < B; b++) { const wd = 0.72 + 0.16 * Math.sin(TAU * (t * 2 + b / B - z)), a0 = (b / B) * TAU + u * 0.9 + t * 0 - t * 2.7 + TAU * t, a1 = a0 + (TAU / B) * wd, du = 0.03 * 0.9; const p = P(i, a0), r = P(i, a1), w2 = 0.72 + 0.16 * Math.sin(TAU * (t * 2 + b / B - (i + 1) / N)), a2 = a0 + du + (TAU / B) * w2, s = P(i + 1, a2), v = P(i + 1, a0 + du); const ca = Math.cos((a0 + a1) / 2 + 0.9), l = 0.5 + 0.5 * Math.sin(TAU * (z * 5 + t * 4 + b * 0.37)); let c = mix(C[b], '#5a0522', 0.1 + 0.3 * (0.5 - ca * 0.5)); c = mix(c, '#ffffff', l * l * 0.42); c = mix('#ffe3ea', c, 0.25 + 0.75 * sh); g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); const m = P(i, (a0 + a1) / 2), m2 = P(i + 1, (a0 + du + a2) / 2); g.quadraticCurveTo(m[0] * 2 - (p[0] + r[0]) / 2, m[1] * 2 - (p[1] + r[1]) / 2, r[0], r[1]); g.lineTo(s[0], s[1]); g.quadraticCurveTo(m2[0] * 2 - (s[0] + v[0]) / 2, m2[1] * 2 - (s[1] + v[1]) / 2, v[0], v[1]); g.fill(); g.strokeStyle = c; g.lineWidth = 1; g.stroke(); g.strokeStyle = 'rgba(90,5,34,.3)'; g.lineWidth = Math.max(0.5, 9 * (1 - z) ** 3); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(v[0], v[1]); g.stroke(); } } blob(g, 960, 540, 420, '#ffffff', 0.8); const r = mulberry32(6); for (let i = 0; i < 46; i++) { const a = r() * TAU, z = md(r() + t * 2), d = z ** 2.4 * 1250 + 30; g.fillStyle = `rgba(255,255,255,${Math.min(1, z * 2) * 0.85})`; g.beginPath(); g.arc(960 + Math.cos(a) * d, 540 + Math.sin(a) * d * 0.8, 1.5 + z * 9, 0, TAU); g.fill(); } };

export const C0300RibbonTunnel: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
