import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

/** belon lutsinar bertindih warna | melintas dan menghasilkan warna ketiga | cetakan | hadapan | risograph | pink, biru, kuning | atas */
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
const IN = {p: [255, 88, 140], b: [30, 118, 214], y: [255, 214, 40]} as Record<string, number[]>;
const B = [['p', 360, 760, 210, 0], ['b', 620, 690, 240, 0.3], ['y', 860, 800, 200, 0.55], ['p', 1120, 700, 250, 0.8], ['b', 1400, 790, 215, 0.15], ['y', 1620, 690, 225, 0.45], ['y', 200, 620, 150, 0.7], ['b', 1780, 850, 160, 0.95]] as [string, number, number, number, number][];
const SP = (() => { let c: HTMLCanvasElement | null = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!; const r = mulberry32(3); for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(253,246,232,${0.25 + r() * 0.6})`; g.fillRect(r() * W, r() * H, 1 + r() * 2, 1 + r() * 2); } return c; }; })();
const shape = (g: CanvasRenderingContext2D, x: number, y: number, r: number, a: number) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(r / 100, r / 100); g.beginPath(); g.moveTo(0, -106); g.bezierCurveTo(62, -106, 98, -58, 96, -4); g.bezierCurveTo(94, 54, 40, 100, 4, 116); g.lineTo(12, 130); g.lineTo(-12, 130); g.lineTo(-4, 116); g.bezierCurveTo(-40, 100, -94, 54, -96, -4); g.bezierCurveTo(-98, -58, -62, -106, 0, -106); g.fill(); g.restore(); };
const draw = (g: CanvasRenderingContext2D, t: number) => { g.globalCompositeOperation = 'source-over'; g.fillStyle = '#fdf6e8'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'multiply'; for (const [k, x, y, r, p] of B) { const c = IN[k], X = x + 120 * wave(t, 1, p), Y = y - 90 + 70 * wave(t, 1, p * 2 + 0.25), ox = k === 'p' ? 5 : k === 'b' ? -4 : 0, a = 0.1 * wave(t, 2, p); g.fillStyle = `rgb(${c})`; shape(g, X + ox, Y, r, a); g.strokeStyle = `rgb(${IN[k === 'y' ? 'p' : 'b']})`; g.lineWidth = 5; g.beginPath(); g.moveTo(X + ox - Math.sin(a) * r * 1.3, Y + r * 1.29); g.bezierCurveTo(X + 50 * wave(t, 2, p), Y + r * 1.29 + 130, X - 50 * wave(t, 2, p), Y + r * 1.29 + 230, X + 20, 1120); g.stroke(); g.fillStyle = 'rgba(30,118,214,.28)'; for (let i = 0; i < 26; i++) { const q = i * 2.4, d = Math.sqrt(i) * r * 0.1; g.beginPath(); g.arc(X + r * 0.42 + Math.cos(q) * d, Y + r * 0.36 + Math.sin(q) * d, r * 0.022, 0, TAU); g.fill(); } } g.globalCompositeOperation = 'source-over'; g.drawImage(SP(), 0, 0); };

export const C0235RisoOverlap: React.FC = () => {
  const t = useT();
return <AbsoluteFill><Cv d={draw} t={t} s={1.5} /></AbsoluteFill>;
};
