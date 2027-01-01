import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas pointilisme: dunia daripada titik; span di tali berdenyut, titik air keluar dari osculum. */
const r = mulberry32(6), SPG = [[250, 560, 130], [600, 590, 165], [980, 600, 150], [1350, 585, 175], [1710, 560, 135]], DT = R(11000, () => [r() * W, r() * H, r(), r()]), SD2 = SPG.map(([x, y, s]) => R(900, () => { const a = r() * TAU, q = Math.sqrt(r()); return [Math.cos(a) * q, Math.sin(a) * q, r(), r()]; })), JT = R(620, () => ({n: Math.floor(r() * 5), h: Math.floor(r() * 4), p: r(), o: r() - 0.5, k: 2 + Math.floor(r() * 2), c: r()}));
const OS = [[-0.42, -0.62], [0.08, -0.84], [0.5, -0.56], [-0.05, -0.34]];
export const G0706SpongeLine: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    c.fillStyle = '#1f9fb0'; c.fillRect(0, 0, W, H); const Q = (x: number, y: number, s: number, f: string) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); };
    const ry = (x: number) => 430 + 46 * Math.sin((x / W) * Math.PI) + 5 * Math.sin(TAU * t + x / 400);
    for (const d of DT) { const [x, y, a, b] = d, fl = 830 + 34 * Math.sin(x / 210) + 14 * Math.sin(x / 70); let h, s, l; if (y > fl) { h = 38 + a * 16; s = 64; l = 58 + b * 24 - (y - fl) * 0.05; } else { const ray = Math.max(0, Math.sin((x + y * 0.45) / 120 + 0.7 * Math.sin(TAU * t))) ** 3; h = 178 + (y / 900) * 26 + (a - 0.5) * 34; s = 66; l = 68 - (y / 900) * 32 + (b - 0.5) * 18 + ray * 15; if (b > 0.96) { h = 50; l = 84; } } Q(x + 3 * Math.sin(TAU * (t + a)), y + 3 * Math.cos(TAU * (t + b)), 7 + a * 5, `hsl(${h},${s}%,${l}%)`); }
    // tali
    for (let x = -10; x < W + 20; x += 11) { const y = ry(x); Q(x, y, 8, (x / 11) % 2 < 1 ? '#fff3cf' : '#b8743c'); Q(x + 4, y + 7, 5, '#7a4526'); }
    SPG.forEach(([x, y, s], n) => { const br = 1 + 0.035 * wave(t, 2, n * 0.2), y0 = ry(x) + s * 0.92; for (let k = 0; k < 5; k++) Q(x - 14 + k * 7, ry(x) + 10 + k * 3, 6, '#fff3cf');
      for (const [a, b, q, e] of SD2[n]) { const w = 1 + 0.12 * Math.sin(Math.atan2(b, a) * 5 + n * 2), X = x + a * s * w * br, Y = y0 + b * s * 0.88 * w * br, li = -a * 0.5 - b * 0.7; Q(X, Y, 6 + q * 6, e > 0.93 ? '#e0623c' : `hsl(${38 + li * 10 + q * 10},${84}%,${48 + li * 22 + (e - 0.5) * 18}%)`); }
      for (const [a, b] of OS) { const X = x + a * s * 0.8 * br, Y = y0 + b * s * 0.72 * br; for (let k = 0; k < 16; k++) { const e = (k / 16) * TAU; Q(X + Math.cos(e) * s * 0.11, Y + Math.sin(e) * s * 0.07, 6, '#ffe9a0'); } for (let k = 0; k < 9; k++) Q(X + Math.cos(k * 2.4) * k * s * 0.009, Y + Math.sin(k * 2.4) * k * s * 0.006, 7, '#6b3a14'); } });
    for (const j of JT) { const [x, , s] = SPG[j.n], [a, b] = OS[j.h], y0 = ry(x) + s * 0.92, u = fr(t * j.k + j.p), X = x + a * s * 0.8 + (j.o * (20 + 130 * u)) + a * 60 * u + 12 * Math.sin(u * 9 + j.p * 9), Y = y0 + b * s * 0.72 - 300 * u; c.globalAlpha = hp(u) * 0.95; Q(X, Y, 4 + 5 * (1 - u), j.c > 0.6 ? '#ffffff' : j.c > 0.3 ? '#bff5f0' : '#ffe08a'); } c.globalAlpha = 1;
    // ikan titik kecil
    for (let f = 0; f < 4; f++) { const u = fr(t + f / 4), x = -100 + 2120 * u, y = 250 + f * 46 + 20 * Math.sin(u * 9 + f); for (let k = 0; k < 15; k++) { const a = k / 14, w = Math.sin(Math.PI * Math.min(1, a * 1.25)) * 13; Q(x - a * 76, y + w, 6, '#ff6f4a'); Q(x - a * 76, y - w, 6, '#ffb03c'); } Q(x - 10, y - 2, 4, '#1f2c4a'); }
  }} />;
};
