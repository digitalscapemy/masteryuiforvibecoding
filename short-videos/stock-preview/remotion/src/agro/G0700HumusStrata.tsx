import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Canvas: 15 jalur gradient berlapis beralun perlahan, kilau emas menyusur tepi. */
const N = 15, r = mulberry32(100), Q = R(N, (i) => ({a: 30 + r() * 44, b: 12 + r() * 20, l: 420 + r() * 520, m: 180 + r() * 180, p: r() * 9, d: i % 2 ? 1 : -1}));
const C = ['#fbe8b8', '#f0cd82', '#dfae58', '#c98f3e', '#b0752f', '#965c28', '#7f4a24', '#6b3b20', '#58301c', '#472618', '#391e14', '#2d1710', '#22110c', '#190c09', '#110806'];
export const G0700HumusStrata: React.FC = () => {
  const t = useT();
  return <Cv d={(c) => {
    const g0 = c.createLinearGradient(0, 0, W, 300); g0.addColorStop(0, '#fff6dc'); g0.addColorStop(1, '#f6d796'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
    for (let i = 0; i < N; i++) { const q = Q[i], y0 = 40 + i * 72, f = (x: number) => y0 + (x - 960) * 0.1 + q.a * Math.sin(x / q.l + q.p + q.d * TAU * t) + q.b * Math.sin(x / q.m + q.p * 2 + 0.9 * Math.sin(TAU * t + q.p)) + 24 * Math.sin(x / 700 - TAU * t + i * 0.34);
      c.beginPath(); c.moveTo(-10, H + 10); for (let x = -10; x <= W + 10; x += 8) c.lineTo(x, f(x)); c.lineTo(W + 10, H + 10); c.closePath(); c.save(); c.shadowColor = 'rgba(20,8,2,.5)'; const g = c.createLinearGradient(0, y0 - 90, W * 0.25, y0 + 190); g.addColorStop(0, C[Math.max(0, i - 2)]); g.addColorStop(0.32, C[i]); g.addColorStop(1, C[Math.min(N - 1, i + 2)]); c.fillStyle = g; c.fill(); c.restore();
      // bayang bawah tepi atas lapisan (jalur lembut) dan garis halus
      for (let k = 1; k < 7; k++) { c.beginPath(); for (let x = -10; x <= W + 10; x += 10) { const y = f(x) + k * 9 + 3 * Math.sin(x / 90 + k); x < 0 ? c.moveTo(x, y) : c.lineTo(x, y); } c.strokeStyle = k % 2 ? 'rgba(255,226,160,.13)' : 'rgba(20,8,2,.13)'; c.lineWidth = 2.4; c.stroke(); }
      const e = c.createLinearGradient(0, 0, W, 0), s = fr(t + i * 0.13); for (let k = 0; k <= 12; k++) { const u = k / 12, d = Math.min(Math.abs(u - s), 1 - Math.abs(u - s)); e.addColorStop(u, `rgba(255,236,178,${0.12 + 0.85 * Math.exp(-((d / 0.11) ** 2))})`); } c.strokeStyle = e; c.lineWidth = 4; c.beginPath(); for (let x = -10; x <= W + 10; x += 8) x < 0 ? c.moveTo(x, f(x)) : c.lineTo(x, f(x)); c.stroke(); }
  }} />;
};
