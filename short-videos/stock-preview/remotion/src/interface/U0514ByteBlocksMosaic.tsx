// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const col = (a: string, b: string, k: number) => { const p = hx(a), q = hx(b); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join()})`; };

const TS = 36, MX = 54, MY = 30, MO = (() => { const o = []; for (let j = 0; j < MY; j++) for (let i = 0; i < MX; i++) { const r = mulberry32(i * 97 + j * 13 + 5), a = r(), b = r(), cx = i - 26.5, cy = j - 14.5; let c, k = 0; const inR = (x0, x1) => i >= x0 && i <= x1 && j >= 3 && j <= 26; const rk = inR(17, 36); if (rk) { const e = i === 17 || i === 36 || j === 3 || j === 26, u = (j - 4) % 4; c = e ? ['#d9a53a', '#f0c75a', '#c48a22'][Math.floor(a * 3)] : u === 3 ? ['#0b2236', '#0f2b44'][Math.floor(a * 2)] : i < 28 ? (i % 2 ? '#5f8fb3' : '#33597a') : i > 30 && i < 35 && u === 1 ? '#L' : ['#8fb6d1', '#a9cbe0', '#7ba6c4'][Math.floor(a * 3)]; if (c === '#L') { k = 1 + (i % 4); c = '#1a3a54'; } } else { const d = Math.hypot(cx, cy * 1.05), ring = Math.floor(d / 2.6) % 2; c = ring ? ['#1d5f8f', '#236f9f', '#184f7a'][Math.floor(a * 3)] : ['#14466d', '#103a5b', '#185683'][Math.floor(a * 3)]; if (d > 15 && a > 0.94) c = '#e6b84a'; } o.push([i, j, c, k, a, b]); } return o; })();

/** rak pelayan daripada jubin mozek | jubin lampu berkelip ikut gelombang | dinding | depan | mozek | biru, emas | tepi */
export const U0514ByteBlocksMosaic: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#0a1c2c'; c.fillRect(0, 0, W, H);
    for (const [i, j, c0, k, a, b] of MO) { const x = i * TS - 12, y = j * TS, r = (a - 0.5) * 0.16, s = TS - 4 - b * 2.5; let f = c0; const d = Math.hypot(i - 26.5, j - 14.5); let gl = 0.16 * Math.sin(TAU * (d / 9 - t * 2 + 0)) + (a - 0.5) * 0.12; if (k) { const v = 0.5 + 0.5 * Math.sin(TAU * (j / 9 + k * 0.19 - t * 3)); f = col('#1a3a54', ['#7dffb0', '#ffd45c', '#7fe0ff', '#ff9f6b'][k - 1], v * v); gl = 0; }
      c.save(); c.translate(x + TS / 2, y + TS / 2); c.rotate(r); c.fillStyle = f; c.beginPath(); c.roundRect(-s / 2, -s / 2, s, s, 4); c.fill(); c.fillStyle = gl > 0 ? `rgba(255,255,255,${gl})` : `rgba(0,0,0,${-gl})`; c.fill(); c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(-s / 2 + 3, -s / 2 + 3, s - 8, 3); c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(-s / 2 + 3, s / 2 - 5, s - 6, 3); c.restore(); }
  });
  return (
    <AbsoluteFill style={{background: '#123a5c'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
