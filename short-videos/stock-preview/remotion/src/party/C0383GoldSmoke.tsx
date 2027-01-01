import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** helaian asap emas | asap berpintal naik | ruang hitam | depan | garis asap canvas | hitam, emas, wain | kiri */
const md = (v: number) => ((v % 1) + 1) % 1;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const draw = (g: CanvasRenderingContext2D, t: number) => { g.fillStyle = '#070406'; g.fillRect(0, 0, W, H); blob(g, 1330, 620, 900, '#5a1024', 0.55); g.globalCompositeOperation = 'lighter'; const T = TAU * t; for (const [x0, a0, c1, c2, k, tw] of [[1260, 0, '#ffd98a', '#d98a2a', 64, 1], [1420, 2.2, '#f0a050', '#a83a30', 52, -1], [1340, 4.1, '#fff0c0', '#c8883a', 42, 1]] as [number, number, string, string, number, number][]) for (let l = 0; l < k; l++) { const q = l / k - 0.5; g.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80, w = 24 + 250 * Math.pow(Math.sin(u * 2.6 + a0 - T * tw) * 0.5 + 0.5, 1.4) * (0.3 + u), f = Math.sin(u * 5.5 + a0 * 1.3 - T * 1), x = x0 + Math.sin(u * 4.2 + a0 - T) * (30 + u * 190) + q * w * f + Math.sin(u * 9 + q * 5 - 2 * T + a0) * 16 * u, y = 1100 - u * 1210 + q * 90 * Math.cos(u * 6 + a0 - T); i ? g.lineTo(x, y) : g.moveTo(x, y); } const gr = g.createLinearGradient(0, 1100, 0, -60); gr.addColorStop(0, rgba(c2, 0.02)); gr.addColorStop(0.25, rgba(c1, 0.19)); gr.addColorStop(0.65, rgba(c2, 0.14)); gr.addColorStop(1, rgba(c2, 0.01)); g.strokeStyle = gr; g.lineWidth = 2.2 + Math.abs(q) * 2; g.stroke(); } g.globalCompositeOperation = 'source-over'; const r = mulberry32(4); for (let i = 0; i < 90; i++) { const x = 800 + r() * 1050, u = md(r() + t), p = r(); g.fillStyle = rgba('#ffd98a', Math.sin(u * Math.PI) * 0.6); g.beginPath(); g.arc(x + Math.sin(TAU * (t + p)) * 50, 1080 - u * 1100, 1 + r() * 2.2, 0, TAU); g.fill(); } };

export const C0383GoldSmoke: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} /></AbsoluteFill>;
};
