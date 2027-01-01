import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas mozek: jubin tidak sekata berkilat membentuk daun; tompok hijau-kuning bertukar mengikut gelombang. */
const r = mulberry32(91), S = 19, TL: number[][] = []; const JX = R(106, () => R(62, () => [(r() - 0.5) * 7, (r() - 0.5) * 7])); const noi = (x: number, y: number) => Math.sin(x / 47 + 1.3 * Math.sin(y / 61)) + Math.sin(y / 39 + 1.1 * Math.sin(x / 73 + 2)) + 0.6 * Math.sin((x + y) / 29);
for (let j = 0; j < 59; j++) for (let i = 0; i < 103; i++) { const p = (a: number, b: number) => [a * S - 20 + JX[a][b][0], b * S - 20 + JX[a][b][1]], q = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], cx = (q[0][0] + q[2][0]) / 2, cy = (q[0][1] + q[2][1]) / 2, A = -0.62, dx = cx - 1180, dy = cy - 560, u = dx * Math.cos(A) + dy * Math.sin(A), v = -dx * Math.sin(A) + dy * Math.cos(A), un = (u + 560) / 1120, hw = un > 0 && un < 1 ? 330 * Math.sin(Math.PI * un ** 0.82) ** 0.85 : 0; const mid = Math.abs(v) < 17 && un > -0.24 && un < 0.99, vein = hw > 0 && Math.abs(v) < hw && Math.abs(((u - Math.abs(v) * 0.75) % 150 + 150) % 150 - 75) < 9; TL.push([...q.flat(), cx, cy, mid ? 3 : hw > 0 && Math.abs(v) < hw ? (vein ? 2 : 1) : Math.abs(v) < hw + 24 && hw > 0 ? 4 : 0, noi(u, v), r(), r()]); }
export const G0791MosaicLeafTiles: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#e9e2d0'; c.fillRect(0, 0, W, H);
    for (const q of TL) { const [cx, cy, k, n, a, b] = q.slice(8), w = Math.sin(TAU * (2 * t - cx / 1500 - cy / 1100)), gl = Math.max(0, Math.sin(TAU * (2 * t - cx / 2100 + cy / 1700) + b * 1.4)) ** 10; let h = 0, s = 0, l = 0; if (k === 1) { const m = Math.max(0, Math.min(1, (n + 1.25 * w) * 0.9 + 0.5)); h = mix(56, 128, m) + a * 9; s = mix(86, 52, m); l = mix(60, 30, m) + b * 9; } else if (k === 2) { h = 88; s = 50; l = 72 + b * 7; } else if (k === 3) { h = 64; s = 60; l = 90 + b * 7; } else if (k === 4) { h = 150; s = 46; l = 17 + b * 5; } else { h = a > 0.9 ? 24 : 196 + a * 16; s = a > 0.9 ? 62 : 32; l = a > 0.9 ? 66 : 74 + b * 14 + 3 * w; }
      const P = [0, 1, 2, 3].map((i) => [mix(cx, q[i * 2], 0.9), mix(cy, q[i * 2 + 1], 0.9)]); const pth = () => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); }; c.save(); c.translate(2, 2.5); pth(); c.fillStyle = 'rgba(90,76,50,.4)'; c.fill(); c.restore(); pth(); c.fillStyle = `hsl(${h},${s}%,${Math.min(97, l + 26 * gl)}%)`; c.fill(); c.strokeStyle = `rgba(255,255,255,${0.25 + 0.6 * gl})`; c.lineWidth = 2; c.beginPath(); c.moveTo(P[3][0], P[3][1]); c.lineTo(P[0][0], P[0][1]); c.lineTo(P[1][0], P[1][1]); c.stroke(); c.strokeStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.moveTo(P[1][0], P[1][1]); c.lineTo(P[2][0], P[2][1]); c.lineTo(P[3][0], P[3][1]); c.stroke(); }
  }} />;
};
