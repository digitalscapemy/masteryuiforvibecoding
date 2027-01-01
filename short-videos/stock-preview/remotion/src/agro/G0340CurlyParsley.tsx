import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const mix = (a: string, b: string, k: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), p = h(a), q = h(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{draw: (g: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = r.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.save(); draw(g); g.restore(); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const ball = (g: CanvasRenderingContext2D, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const q = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); q.addColorStop(0, hi); q.addColorStop(0.45, mid); q.addColorStop(1, lo); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };

export const G0340CurlyParsley: React.FC = () => {
  const t = useT();
  const draw = (g: CanvasRenderingContext2D) => {
    const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#dfe7e4'); b.addColorStop(1, '#c3cfcc'); g.fillStyle = b; g.fillRect(0, 0, W, H); g.fillStyle = 'rgba(70,90,86,.28)'; g.beginPath(); g.arc(700, 584, 510, 0, TAU); g.fill(); ball(g, 680, 540, 505, '#ffffff', '#fbfcfb', '#d5dedb'); g.strokeStyle = 'rgba(150,170,164,.5)'; g.lineWidth = 3; g.beginPath(); g.arc(680, 540, 402, 0, TAU); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.arc(680, 544, 402, 0, TAU); g.stroke();
    g.lineCap = 'round'; const hd = [[680, 860, -1.57, 0.5], [520, 620, -2.4, 0.76], [850, 620, -0.75, 0.78], [590, 440, -2.0, 0.82], [800, 410, -1.1, 0.84], [690, 300, -1.57, 0.86], [690, 560, -1.57, 1.0]];
    hd.slice(1).forEach(([x, y]) => { g.strokeStyle = '#4f8a3a'; g.lineWidth = 15; g.beginPath(); g.moveTo(690, 900); g.quadraticCurveTo(690, 720, x, y); g.stroke(); g.strokeStyle = '#a5d06a'; g.lineWidth = 5; g.beginPath(); g.moveTo(686, 896); g.quadraticCurveTo(686, 720, x - 2, y); g.stroke(); });
    hd.slice(1).forEach(([x, y, , s], n) => { for (let l = 0; l < 7; l++) { const R0 = (176 - l * 23) * s, lobes = 7, N = 420, P: number[][] = []; for (let i = 0; i <= N; i++) { const a = (i / N) * TAU, e = 1 + 0.17 * Math.sin(a * lobes + n + l * 0.9) + 0.1 * Math.sin(a * 23 + Math.sin(a * 5 + TAU * t) * 1.6 + l * 1.7 + TAU * t) + 0.055 * Math.sin(a * 61 - TAU * 2 * t + n * 2 + l) + 0.03 * Math.sin(a * 117 + TAU * 3 * t); P.push([x + Math.cos(a) * R0 * e, y - l * 7 * s + Math.sin(a) * R0 * e * 0.9]); } g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0] + 5, p[1] + 9) : g.moveTo(p[0] + 5, p[1] + 9))); g.fillStyle = l ? 'rgba(10,44,16,.34)' : 'rgba(40,70,50,.25)'; g.fill(); g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); const q = g.createRadialGradient(x - 30, y - l * 7 * s - 30, R0 * 0.1, x, y - l * 7 * s, R0 * 1.25), k = l / 6; q.addColorStop(0, mix('#1c5a26', '#4f9a34', k)); q.addColorStop(0.6, mix('#2f7a30', '#6fb840', k)); q.addColorStop(1, mix('#58a83c', '#b2e06a', k)); g.fillStyle = q; g.fill(); g.strokeStyle = mix('#8fce58', '#e2f9a0', k); g.lineWidth = 2.3; g.stroke(); g.strokeStyle = 'rgba(206,240,150,.3)'; g.lineWidth = 1.8; for (let i = 0; i < 14; i++) { const p = P[i * 30]; g.beginPath(); g.moveTo(x, y - l * 7 * s); g.quadraticCurveTo((x + p[0]) / 2 + Math.sin(i) * 8, (y + p[1]) / 2, lerp(x, p[0], 0.92), lerp(y - l * 7 * s, p[1], 0.92)); g.stroke(); } } });
    for (let i = 0; i < 12; i++) { const a = i * 2.4, q = 410 + (i * 37) % 60, x = 680 + Math.cos(a) * q, y = 540 + Math.sin(a) * q; g.fillStyle = 'rgba(40,70,50,.25)'; g.beginPath(); g.ellipse(x + 3, y + 5, 12, 7, a, 0, TAU); g.fill(); g.fillStyle = i % 2 ? '#4f9a34' : '#8fce58'; g.beginPath(); for (let j = 0; j < 9; j++) g.lineTo(x + Math.cos(j * 0.7 + a) * (j % 2 ? 7 : 14), y + Math.sin(j * 0.7 + a) * (j % 2 ? 5 : 10)); g.fill(); }
  };
  return <Cv draw={draw} />;
};
