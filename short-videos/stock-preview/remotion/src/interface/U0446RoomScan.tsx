// @ts-nocheck
import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

const CL = (() => { const o = [], r = mulberry32(8), R = (x, y, z, w, d, h, n) => { const f = [w * d, w * h, d * h, w * h, d * h], s = f.reduce((a, b) => a + b); for (let i = 0; i < n; i++) { let q = r() * s, k = 0; while (q > f[k]) q -= f[k++]; const a = r(), b = r(); o.push(k === 0 ? [x + a * w, y + b * d, z + h] : k === 1 ? [x + a * w, y, z + b * h] : k === 2 ? [x, y + a * d, z + b * h] : k === 3 ? [x + a * w, y + d, z + b * h] : [x + w, y + a * d, z + b * h]); } };
  for (let i = 0; i < 2600; i++) o.push([(r() - 0.5) * 8, (r() - 0.5) * 6, 0]); for (let i = 0; i < 1700; i++) { const x = (r() - 0.5) * 8, z = r() * 3.2; if (!(Math.abs(x - 1.8) < 1 && z > 1.1 && z < 2.6)) o.push([x, -3, z]); } for (let i = 0; i < 1300; i++) o.push([-4, (r() - 0.5) * 6, r() * 3.2]);
  R(-1.6, -2.8, 1, 3, 1.3, 0.08, 1100); [[-1.5, -2.7], [1.3, -2.7], [-1.5, -1.65], [1.3, -1.65]].forEach(([x, y]) => R(x, y, 0, 0.09, 0.09, 1, 90)); R(-0.8, -2.6, 1.3, 1.4, 0.08, 0.85, 700); R(-0.2, -2.6, 1.08, 0.2, 0.2, 0.24, 90); R(-0.5, -1, 0.6, 0.9, 0.9, 0.12, 420); R(-0.5, -0.15, 0.7, 0.9, 0.1, 1.1, 420); R(-0.1, -0.6, 0.1, 0.1, 0.1, 0.5, 90); R(-3.9, -1.6, 0, 0.5, 2.2, 2.3, 1100); R(1.9, 0.4, 0, 1.3, 2.4, 0.5, 900); R(2.9, 0.4, 0.5, 0.35, 2.4, 0.6, 500); for (let i = 0; i < 500; i++) { const a = r() * TAU, b = r() * Math.PI; o.push([3.2 + 0.5 * Math.sin(b) * Math.cos(a), -2.2 + 0.5 * Math.sin(b) * Math.sin(a), 1.35 + 0.65 * Math.cos(b)]); } R(3, -2.4, 0, 0.4, 0.4, 0.6, 220); return o; })();

/** bilik diimbas jadi titik | garis imbas menyapu titik | bilik kerja | orbit | titik awan | hijau, hitam | atas */
export const U0446RoomScan: React.FC = () => {
  const t = useT();
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.fillStyle = '#020604'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(960, 660, 50, 960, 660, 900); g.addColorStop(0, '#0f4228'); g.addColorStop(1, '#02060400'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const a = 0.62 + 0.34 * Math.sin(TAU * t), ca = Math.cos(a), sa = Math.sin(a), sw = -5.2 + 10.4 * (0.5 - 0.5 * Math.cos(TAU * t * 2)), e = 0.5, ce = Math.cos(e), se = Math.sin(e);
    for (let i = 0; i < CL.length; i++) { const [x, y, z] = CL[i], X = x * ca - y * sa, Y = x * sa + y * ca, d = 13 - (Y * ce + (z - 1.2) * se), s = 1900 / d, px = 960 + X * s, py = 640 - ((z - 1.2) * ce - Y * se) * s, h = Math.exp(-((x - sw) ** 2) * 9), b = 0.6 + 0.4 * cl((15 - d) / 6); c.globalAlpha = Math.min(1, b + h); c.fillStyle = h > 0.25 ? '#eaffea' : z > 2 ? '#7dffb0' : z > 0.9 ? '#3ddc84' : z > 0.02 ? '#23b36a' : '#157a4a'; const q = 4.4 + 2.6 * h + (d < 10 ? 1 : 0); c.fillRect(px - q / 2, py - q / 2, q, q); }
    c.globalAlpha = 1;
  });
  return (
    <AbsoluteFill style={{background: '#020604'}}>
      <canvas ref={ref} width={3840} height={2160} style={{position: 'absolute', width: W, height: H}} />
    </AbsoluteFill>
  );
};
