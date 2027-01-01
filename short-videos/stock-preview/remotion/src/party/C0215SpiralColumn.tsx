import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

/** tiang belon berpilin | tiang berputar, jalur naik | dewan putih | depan | 3D unjuran canvas | emas, putih, hijau zamrud | kiri */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Isi seluruh kanvas dengan gradien menegak. */
const lin = (g: CanvasRenderingContext2D, s: [number, string][], a = [0, 0, 0, H]) => { const q = g.createLinearGradient(a[0], a[1], a[2], a[3]); s.forEach((v) => q.addColorStop(v[0], v[1])); g.fillStyle = q; g.fillRect(0, 0, W, H); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const C = ['#0f8f63', '#ffffff', '#d8a433', '#ffffff'], RO = 17, PR = 8;
const spr: Record<string, HTMLCanvasElement> = {};
const ball = (c: string) => spr[c] ??= (() => { const k = document.createElement('canvas'); k.width = k.height = 400; const g = k.getContext('2d')!, w = c === '#ffffff', q = g.createRadialGradient(150, 120, 8, 200, 195, 205); q.addColorStop(0, mix(c, '#ffffff', 0.7)); q.addColorStop(0.35, w ? '#f6f4ef' : c); q.addColorStop(0.8, mix(c, '#33405a', w ? 0.3 : 0.4)); q.addColorStop(1, mix(c, '#33405a', w ? 0.16 : 0.2)); g.fillStyle = q; g.beginPath(); g.arc(200, 200, 196, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(128, 104, 24, 40, 0.7, 0, TAU); g.fill(); return k; })();
const bg = (g: CanvasRenderingContext2D) => { lin(g, [[0, '#eef2ee'], [0.76, '#dfe7e1'], [0.765, '#cfd9d1'], [1, '#f2f5f1']]); blob(g, 700, 380, 900, '#ffffff', 0.9); for (let i = 0; i < 5; i++) { g.fillStyle = 'rgba(120,150,135,.16)'; g.fillRect(40 + i * 230, 120, 150, 700); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.moveTo(56 + i * 230, 810); g.lineTo(56 + i * 230, 260); g.arc(115 + i * 230, 260, 59, Math.PI, 0); g.lineTo(174 + i * 230, 810); g.fill(); } blob(g, 1440, 1000, 420, '#2a4a3c', 0.5, 0.14); };
const draw = (g: CanvasRenderingContext2D, t: number) => { const L: number[][] = []; for (let r = 0; r < RO; r++) for (let i = 0; i < PR; i++) { const a = (i / PR) * TAU + t * TAU / 1 * 1 + (r % 2) * (TAU / PR / 2); L.push([Math.cos(a) * 118, r, Math.sin(a), ((i + Math.floor(r / 2) * 1) % 4)]); } L.sort((a, b) => a[2] - b[2]); g.fillStyle = '#b98b2c'; g.fillRect(1434, 60, 12, 900); for (const [x, r, z, c] of L) { const s = 62 * (1 + z * 0.13) * (1 + 0.015 * wave(t, 3, r * 0.1)); const y = 950 - r * 53 - z * 12; g.drawImage(ball(C[c]), 1440 + x - s, y - s, s * 2, s * 2); if (z < 0) { g.fillStyle = `rgba(40,60,70,${-z * 0.3})`; g.beginPath(); g.arc(1440 + x, y, s, 0, TAU); g.fill(); } } const s = 128; g.save(); g.translate(1440, 30 + 10 * wave(t, 2)); g.drawImage(ball('#d8a433'), -s, -s, s * 2, s * 2); g.restore(); };

export const C0215SpiralColumn: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={bg} /><Cv d={draw} t={t} /></AbsoluteFill>;
};
