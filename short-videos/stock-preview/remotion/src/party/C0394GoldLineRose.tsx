import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

/** garis emas tunggal membentuk ros dan gelas | garis dilukis mengalir | kertas hitam | hadapan | line art | hitam, emas | kiri */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (v: number) => { const k = cl(v); return k * k * (3 - 2 * k); };
/** 0 ke 1 licin antara fasa a dan b. */
const seg = (t: number, a: number, b: number) => ez((t - a) / (b - a));
/** Naik a-b, tahan, turun c-d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const md = (v: number) => ((v % 1) + 1) % 1;
const rgba = (c: string, a: number) => `rgba(${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)},${a})`;
/** Cahaya lembut pada canvas. */
const blob = (g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string, a: number, k = 1) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.5)); q.addColorStop(0.65, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0)); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
/** Kanvas 2D deterministik; still = lukis sekali sahaja. */
const Cv: React.FC<{d: (g: CanvasRenderingContext2D, t: number) => void; t?: number; s?: number}> = ({d, t = 0, s = 2}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(s, 0, 0, s, 0, 0); g.clearRect(0, 0, W, H); d(g, t); }, [t]); return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />; };
/** Butir kertas halus. */
const grain = (g: CanvasRenderingContext2D, n: number, a: number, c = '#000000', seed = 5) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { g.fillStyle = rgba(c, a * r()); g.fillRect(r() * W, r() * H, 1 + r() * 2.5, 1 + r() * 2.5); } };
const LP = (() => { const K: number[][] = [[760, 930], [900, 938], [1010, 900], [1060, 800], [1078, 690], [1070, 600], [1010, 560], [930, 480], [920, 370], [980, 300], [1010, 360], [1060, 430], [1140, 430], [1190, 350], [1180, 270], [1110, 240], [1050, 280], [1046, 350], [1100, 390], [1150, 350], [1136, 300], [1096, 300], [1094, 340], [1120, 346], [1150, 400], [1240, 330], [1250, 420], [1210, 520], [1120, 590], [1076, 640], [1080, 740], [1140, 690], [1230, 680], [1280, 720], [1200, 770], [1110, 780], [1082, 800], [1090, 880], [1180, 936], [1320, 940], [1450, 938], [1540, 924], [1500, 906], [1480, 880], [1478, 780], [1478, 690], [1470, 650], [1390, 600], [1360, 500], [1366, 390], [1374, 320], [1440, 306], [1520, 306], [1586, 320], [1594, 400], [1598, 500], [1568, 600], [1490, 650], [1484, 700], [1486, 800], [1490, 890], [1540, 920], [1620, 934], [1760, 930], [1980, 910]]; const o: number[][] = []; const q = (i: number) => K[Math.max(0, Math.min(K.length - 1, i))]; for (let i = 0; i < K.length - 1; i++) for (let k = 0; k < 16; k++) { const u = k / 16, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2), f = (m: number) => 0.5 * (2 * b[m] + (c[m] - a[m]) * u + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * u * u + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * u * u * u); o.push([f(0), f(1)]); } return o; })();
const bg = (g: CanvasRenderingContext2D) => { g.fillStyle = '#0c0b0d'; g.fillRect(0, 0, W, H); blob(g, 1250, 560, 900, '#4a3418', 0.45); grain(g, 15000, 0.07, '#ffffff', 6); };
const draw = (g: CanvasRenderingContext2D, t: number) => { const N = LP.length - 1, a = seg(t, 0.52, 1) * N * 0 + cl((t - 0.58) / 0.42) * N, b = cl(t / 0.5) * N; g.lineCap = g.lineJoin = 'round'; for (const [w, c, o] of [[16, '#c8882a', 0.13], [7, '#e0ac48', 1], [2.5, '#fff6d4', 0.8]] as [number, string, number][]) { g.strokeStyle = rgba(c, o); g.lineWidth = w; g.beginPath(); let s = 0; for (let i = Math.ceil(a); i <= Math.floor(b); i++) { s++ ? g.lineTo(LP[i][0], LP[i][1]) : g.moveTo(LP[i][0], LP[i][1]); } g.stroke(); } for (const q of [b, a]) if (q > 0 && q < N) { const i = Math.floor(q), f = q - i, x = LP[i][0] + (LP[i + 1][0] - LP[i][0]) * f, y = LP[i][1] + (LP[i + 1][1] - LP[i][1]) * f; blob(g, x, y, 110, '#ffdf9a', 0.9); g.fillStyle = '#fffbe8'; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); } const r = mulberry32(5), fo = hold(t, 0.1, 0.4, 0.6, 0.9); for (let i = 0; i < 60; i++) { const q = LP[Math.floor(r() * N)], u = md(r() + t * 2), p = r(); g.fillStyle = rgba('#ffe0a0', Math.sin(u * Math.PI) * 0.7 * fo); g.beginPath(); g.arc(q[0] + Math.sin(TAU * (t + p)) * 20, q[1] - u * 90, 1.5 + p * 2.5, 0, TAU); g.fill(); } };

export const C0394GoldLineRose: React.FC = () => {
  const t = (useT() + 0.45) % 1;
return <AbsoluteFill><Cv d={bg} /><Cv d={draw} t={t} /></AbsoluteFill>;
};
