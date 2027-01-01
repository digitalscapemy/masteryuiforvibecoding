import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas titik: beribu sapuan warna; gandum beralun, jalur bunga melengkung, awan dan serangga titik cahaya. */
const r = mulberry32(85), SK2 = R(2600, () => [r() * W, r() * 400, r(), r()]), FD = R(11500, () => { const y = r() ** 0.72; return [r() * 1.06 - 0.03, y, r(), r()]; }).sort((a, b) => a[1] - b[1]), BU = R(46, () => [r(), r(), r(), 1 + Math.floor(r() * 2)]);
const FC = ['#e8342c', '#ff6f4a', '#4f6fe8', '#8f5fe0', '#ffffff', '#ffd23c', '#f28fc4', '#ffe9b0'];
export const G0785FlowerStrip: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#bfdcea'; c.fillRect(0, 0, W, H); c.lineCap = 'round';
    for (const s of SK2) { const cl = Math.sin(s[0] / 210 + TAU * t + Math.sin(s[1] / 60) * 1.4) + Math.sin(s[0] / 97 - TAU * t + s[1] / 40) * 0.5 - Math.abs(s[1] - 190) / 190, w = cl > 0.35; c.fillStyle = w ? ['#fffaf0', '#fff0dc', '#ffe3d0', '#f2ecf5'][Math.floor(s[2] * 4)] : ['#8fc4e6', '#a9d3ec', '#7ab4de', '#c9e3ef', '#b9c9ee'][Math.floor(s[2] * 5)]; c.beginPath(); c.ellipse(s[0] + 6 * Math.sin(TAU * (t + s[3])), s[1], 13 + 9 * s[3], 7 + 4 * s[3], -0.2, 0, TAU); c.fill(); }
    c.fillStyle = '#dcae3c'; c.fillRect(0, 405, W, H);
    for (let k = 0; k < 3; k++) for (let i = 0; i < 150; i++) { const x = i * 13.2, y = 392 + k * 15 - 34 * Math.abs(Math.sin(x / (190 + k * 60) + k)) - 7 * Math.sin(i * 7.3), h = (i * 37) % 5; c.fillStyle = [['#8fa9c4', '#a3b9cc', '#7f9ab8', '#9ab0c4', '#8aa3bd'], ['#6f9a86', '#84ab8f', '#5f8a78', '#7aa284', '#93b596'], ['#4f7f4a', '#6a9650', '#3f6f44', '#5a8a4a', '#7fa654']][k][h]; c.beginPath(); c.ellipse(x, y, 16, 11, 0, 0, TAU); c.fill(); }
    for (const f of FD) { const d = f[1], y = 420 + d * 690, per = 0.16 + d * 1.1, cx = 960 + 300 * Math.sin(d * 2.6 + 0.4) * (1 - d * 0.3) - 130 + 200 * d, hw = 60 + 270 * d, x = 960 + (f[0] * 2 - 1) * 1060, dist = (x - cx) / hw, wv2 = Math.sin(TAU * (2 * t - x / 620 / (0.5 + d) - d * 2)), z = (4 + 13 * per) * (0.7 + 0.6 * f[2]);
      if (Math.abs(dist) < 1 + 0.15 * (f[3] - 0.5)) { const fl = f[2] > 0.4; if (fl) { const b = Math.floor(fr(f[3] * 7.7 + Math.sin(x / 170 + d * 9) * 0.22 + 1) * 8); c.fillStyle = FC[b]; c.beginPath(); c.ellipse(x + 6 * per * wv2, y - z * 0.6, z * 0.8, z * 0.62, 0, 0, TAU); c.fill(); if (z > 9) { c.fillStyle = b === 5 ? '#c97a1c' : '#ffe27a'; c.beginPath(); c.arc(x + 6 * per * wv2, y - z * 0.6, z * 0.2, 0, TAU); c.fill(); } } else { c.strokeStyle = ['#3f7f3c', '#5f9f44', '#2f6a44', '#86b84f'][Math.floor(f[3] * 4)]; c.lineWidth = z * 0.36; c.beginPath(); c.moveTo(x, y + z * 0.6); c.lineTo(x + 7 * per * wv2, y - z); c.stroke(); } }
      else { const l = 0.5 + 0.5 * wv2; c.strokeStyle = f[3] > 0.93 ? '#b0642c' : `hsl(${40 + 8 * f[3] - 5 * l},${72 + 14 * f[2]}%,${46 + 15 * f[3] + 13 * l}%)`; c.lineWidth = z * 0.42; c.beginPath(); c.moveTo(x, y + z * 0.5); c.lineTo(x + 9 * per * wv2 + 2, y - z * 1.1); c.stroke(); } }
    for (const b of BU) { const u = fr(b[0] + t * b[3]), x = mix(-60, W + 60, u), y = 500 + b[1] * 460 + 50 * Math.sin(TAU * (u * 3 + b[2])), q = 5 + 5 * b[2], f = Math.abs(Math.sin(TAU * (18 * t + b[2] * 3))); c.fillStyle = b[2] > 0.5 ? 'rgba(255,255,255,.95)' : 'rgba(255,176,60,.95)'; c.beginPath(); c.ellipse(x - q * 0.7, y - q * 0.5, q * (0.3 + 0.8 * f), q * 1.2, -0.5, 0, TAU); c.ellipse(x + q * 0.7, y - q * 0.5, q * (0.3 + 0.8 * f), q * 1.2, 0.5, 0, TAU); c.fill(); c.fillStyle = '#4a2c1c'; c.beginPath(); c.ellipse(x, y, q * 0.3, q * 0.9, 0, 0, TAU); c.fill(); }
  }} />;
};
