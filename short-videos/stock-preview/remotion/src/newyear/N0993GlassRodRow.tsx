import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** batang kaca menegak membias warna: warna bergerak di belakang kaca. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const C = ['#2f5fd0', '#f7e2c4', '#f2a7a0', '#e8b25a', '#7fa9e8', '#fbeee0', '#d96a72'];

export const N0993GlassRodRow: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f0c9b4'}}>
      <Cv d={(c) => {
const col = (u: number) => { const v = md(u, 7), i = Math.floor(v); return mix(C[i], C[(i + 1) % 7], ss(0, 1, v - i)); };
for (let i = 0; i < 24; i++) {
  const x = i * 80; for (let y = 0; y < 1; y++) {
    const g = c.createLinearGradient(x, 0, x + 80, 0); for (let q = 0; q <= 10; q++) { const n = (q / 10) * 2 - 1, w = Math.asin(n * 0.96) * 1.35, k = Math.pow(Math.abs(n), 5); g.addColorStop(q / 10, mix(col(i * 0.34 - w * 0.75 + Math.sin(TAU * (t + i * 0.05)) * 1.2 + t * 7), n > 0 ? '#5b2a3a' : '#ffffff', k * 0.6)); }
    c.fillStyle = g; c.fillRect(x, 0, 80.5, H);
    c.fillStyle = `rgba(255,255,255,${0.5})`; c.fillRect(x + 17, 0, 5, H); c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 26, 0, 13, H);
  }
}
const s = c.createLinearGradient(0, 0, 0, H); s.addColorStop(0, 'rgba(255,244,230,.55)'); s.addColorStop(0.35, 'rgba(255,244,230,0)'); s.addColorStop(0.75, 'rgba(70,20,40,0)'); s.addColorStop(1, 'rgba(70,20,40,.4)'); c.fillStyle = s; c.fillRect(0, 0, W, H);
for (let i = 0; i < 24; i++) { const y = H * (0.5 + 0.62 * Math.sin(TAU * (t + i / 24))); rg(c, i * 80 + 20, y, 120, [[0, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,0)']]); }
      }} />
    </AbsoluteFill>
  );
};
