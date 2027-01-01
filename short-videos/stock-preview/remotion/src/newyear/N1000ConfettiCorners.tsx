import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** confetti tersembur dari dua sudut: confetti naik dan jatuh. */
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
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const C = ['#d9a441', '#f2cf7a', '#1f7a5a', '#4fb08a', '#f0e2c0', '#ffffff', '#b9822b'];
const D = rnd(77, 620, 8).map((s, i) => { const l = i % 2 ? 1 : -1, a = -1.2 + (s[1] - 0.5) * 0.95; return {l, vx: Math.cos(a) * (620 + s[2] * 1150), vy: Math.sin(a) * (1500 + s[2] * 1050), p: s[0], k: Math.floor(s[3] * 7), z: 9 + s[4] * 15, f: 2 + Math.floor(s[5] * 4), q: s[6], r: s[7]}; });

export const N1000ConfettiCorners: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#fff8ec'}}>
      <Cv d={(c) => {
bg(c, ['#fffaf0', '#fbeecf']); rg(c, 960, 520, 900, [[0, 'rgba(255,255,255,.9)'], [1, 'rgba(255,255,255,0)']]);
for (const d of D) {
  const u = md(t + d.p), T = u * 2.6, dr = (1 - Math.exp(-1.5 * T)) / 1.5, x = (d.l < 0 ? -30 : W + 30) - d.l * d.vx * dr + Math.sin(TAU * (u * 3 + d.q)) * 22 * u, y = H + 40 + d.vy * dr + 330 * T * T * 0.62 + 60 * T; if (y > H + 40) continue;
  const w = Math.cos(TAU * (u * d.f + d.q)); c.save(); c.translate(x, y); c.rotate(TAU * (d.r + u * 2)); c.scale(1, 0.25 + 0.75 * Math.abs(w)); c.fillStyle = w > 0 ? C[d.k] : lit(C[d.k], -0.22);
  if (d.k === 5) { c.strokeStyle = '#e3cd98'; c.lineWidth = 1; } if (d.r < 0.3) { c.beginPath(); c.arc(0, 0, d.z * 0.6, 0, TAU); c.fill(); if (d.k === 5) c.stroke(); } else if (d.r < 0.8) { c.fillRect(-d.z, -d.z * 0.45, d.z * 2, d.z * 0.9); if (d.k === 5) c.strokeRect(-d.z, -d.z * 0.45, d.z * 2, d.z * 0.9); } else { c.strokeStyle = c.fillStyle; c.lineWidth = 5; c.beginPath(); for (let i = 0; i <= 12; i++) c.lineTo(-d.z * 1.5 + i * d.z * 0.25, Math.sin(i * 1.1) * 7); c.stroke(); }
  c.restore();
}
      }} />
    </AbsoluteFill>
  );
};
