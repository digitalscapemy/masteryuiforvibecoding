import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** lengkung garis berangkai bernafas: lengkung membesar berselang. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};

export const N0999LinkedArches: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0c1740'}}>
      <Cv d={(c) => {
bg(c, ['#0a1336', '#16296b'], 90); const g = c.createLinearGradient(0, 0, W, 0); ['#8fb2ff', '#f4f8ff', '#9fb9e8', '#ffffff', '#7fa2f5'].forEach((k, i) => g.addColorStop(i / 4, k)); c.strokeStyle = g;
for (let j = 0; j < 5; j++) for (let i = -1; i < 9; i++) {
  const x = i * 240 + (j % 2) * 120, y = 1080 - j * 120 + 60, p = wave(t, 2, i * 0.125 + j * 0.15);
  for (let q = 0; q < 8; q++) { const r = 30 + q * 15 + p * (4 + q * 1.4), e = pulse(t, md(q / 8 + i * 0.125 + j * 0.2), 0.1); c.globalAlpha = (1 - j * 0.17) * (0.55 + 0.45 * e); c.lineWidth = 2 + 2.4 * e; c.beginPath(); c.arc(x, y, r, Math.PI, TAU); c.stroke(); }
  c.globalAlpha = 1 - j * 0.17; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(x, y, 7 + 3 * p, Math.PI, TAU); c.fill();
}
for (const s of rnd(8, 60)) { c.globalAlpha = 0.2 + 0.8 * pulse(t, s[2], 0.06); c.beginPath(); c.arc(s[0] * W, s[1] * 480, 1 + s[3] * 2, 0, TAU); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
