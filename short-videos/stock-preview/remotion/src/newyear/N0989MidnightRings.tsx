import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** cincin riak tengah malam: cincin merebak dari tengah. */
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
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

export const N0989MidnightRings: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#070d24'}}>
      <Cv d={(c) => {
rg(c, 960, 540, 1120, [[0, '#1d2f6e'], [0.45, '#101b46'], [1, '#060a1c']]);
for (let i = 0; i < 15; i++) {
  const k = (i + t * 3) / 15, r = 130 + k * 1050, a = ss(0, 0.12, k) * (1 - k); c.strokeStyle = `rgba(214,226,255,${a * 0.85})`; c.lineWidth = 2 + 20 * k * k; c.beginPath(); c.arc(960, 540, r, 0, TAU); c.stroke();
  c.strokeStyle = `rgba(6,10,30,${a * 0.6})`; c.lineWidth = 3 + 12 * k; c.beginPath(); c.arc(960, 540, r + 10 + 18 * k, 0, TAU); c.stroke();
}
for (const s of rnd(17, 240)) { const a = TAU * s[0] + Math.sin(TAU * (t + s[3])) * 0.03, d = 160 + Math.sqrt(s[1]) * 1000, w = Math.sin(TAU * ((d - 130) / 70 - t * 3)); const x = 960 + Math.cos(a) * (d + w * 7), y = 540 + Math.sin(a) * (d + w * 7); c.fillStyle = `rgba(235,240,255,${0.25 + 0.6 * Math.max(0, w)})`; c.beginPath(); c.arc(x, y, 1.2 + s[2] * 2.4 + Math.max(0, w), 0, TAU); c.fill(); }
for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 - Math.PI / 2, p = pulse(t, i / 12, 0.05); c.strokeStyle = mix('#8fa0d8', '#ffffff', p); c.lineWidth = i % 3 ? 3 : 7; c.beginPath(); c.moveTo(960 + Math.cos(a) * 108, 540 + Math.sin(a) * 108); c.lineTo(960 + Math.cos(a) * (122 + 14 * p), 540 + Math.sin(a) * (122 + 14 * p)); c.stroke(); }
      }} />
    </AbsoluteFill>
  );
};
