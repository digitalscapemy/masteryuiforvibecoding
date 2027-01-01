import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {lerp, ss, mix, rnd, arr, camera, Cv, render3, tube, glow, vig, vgrad, V3, Face} from './bm';

export const P0510StringFilamentCore: React.FC = () => {
  const draw = (c: CanvasRenderingContext2D, t: number) => {
    const cam = camera([-3.2, -4.4, 2.1], [0.35, 0.0, 0.0], 44); c.fillStyle = vgrad(c, [[0, '#0f2450'], [0.6, '#1d3f80'], [1, '#081430']]); c.fillRect(0, 0, W, H); glow(c, 700, 420, 900, '#6fa0ff', 0.3); for (let i = 0; i < 24; i++) { const q = rnd(i + 2); glow(c, q() * W, q() * H, 60 + q() * 140, '#a9c8ff', 0.07 + 0.04 * wave(t, 1, q())); } const f: Face[] = [], tw = t * TAU, AX = (x: number): V3 => [x, 0.1 * Math.sin(x * 0.7), 0.08 * Math.sin(x * 0.9 + 1)];
    const str = (a0: number, R: number, r: number, c1: string, x0: number, x1: number, k: number, n = 7) => { const M = 34; f.push(...tube(arr(M, (i) => { const u = i / (M - 1), x = lerp(x0, x1, u), sp = ss(-0.4, -2.2, x) , a = a0 + x * k + tw, RR = R * (1 + 1.5 * sp), b = AX(x); return [b[0], b[1] + Math.cos(a) * RR, b[2] + Math.sin(a) * RR] as V3; }), r, c1, n, 2)); };
    for (let i = 0; i < 6; i++) str((i / 6) * TAU, 0.26, 0.1, mix('#dfe9fb', '#9fb8e6', i % 2), -2.3, 1.2, 0.9, 12); str(0, 0.0, 0.12, '#f4f8ff', -2.3, 1.2, 0.9); for (let i = 0; i < 14; i++) str((i / 14) * TAU, 0.5, 0.085, i % 3 === 0 ? '#3f86f0' : mix('#e9f0fc', '#a9c0ea', (i % 2) * 0.7), -1.7, 1.3, 1.0, 11);
    const sl = arr(20, (i) => { const x = lerp(0.9, 7, i / 19), b = AX(x); return b; }); f.push(...tube(sl, 0.66, (i) => '#2f6fe0', 30, 2)); for (let k = 0; k < 5; k++) f.push(...tube(arr(50, (i) => { const x = lerp(0.95, 7, i / 49), a = (k / 5) * TAU + x * 1.7 + tw, b = AX(x); return [b[0], b[1] + Math.cos(a) * 0.675, b[2] + Math.sin(a) * 0.675] as V3; }), 0.03, '#a9ccff', 5, 2)); const rim = AX(0.9); f.push(...tube(arr(30, (i) => [rim[0], rim[1] + Math.cos((i / 30) * TAU) * 0.63, rim[2] + Math.sin((i / 30) * TAU) * 0.63] as V3), 0.045, '#cfe2ff', 6, 2, true));
    render3(c, cam, f, {amb: 0.42, sky: '#050e26', light: [-0.5, -0.5, 1]}); vig(c, 0.5, '#030a1c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
