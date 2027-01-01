import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** corak gelembung minuman naik: gelembung naik berbaris. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const md = (a: number, b = 1) => ((a % b) + b) % b;
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};

export const N0988FizzPattern: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f4e3bd'}}>
      <Cv d={(c) => {
bg(c, ['#fbf0d4', '#efd59c']);
for (let i = 0; i < 25; i++) for (let j = -1; j < 15; j++) {
  const k = 1 + (i % 2), y = H + 60 - md(j * 80 + t * 80 * 4 * k, 1200), x = 20 + i * 78.4 + Math.sin(TAU * (y / 420 + i * 0.13)) * 10, q = cl(1 - y / 1120), r = (7 + 20 * q) * (0.75 + 0.25 * ((i * 7) % 3) / 2);
  c.lineWidth = 3; c.strokeStyle = i % 3 ? '#c9952f' : '#ffffff'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke(); c.fillStyle = i % 3 ? 'rgba(255,255,255,.5)' : 'rgba(217,166,64,.45)'; c.fill();
  c.strokeStyle = '#ffffff'; c.lineWidth = r * 0.16; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r * 0.62, 3.5, 4.5); c.stroke();
}
      }} />
    </AbsoluteFill>
  );
};
