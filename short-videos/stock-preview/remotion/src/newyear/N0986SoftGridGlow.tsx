import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** grid petak cahaya lembut bernafas: cahaya merambat petak ke petak. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};

export const N0986SoftGridGlow: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0a1230'}}>
      <Cv d={(c) => {
bg(c, ['#0a1230', '#101a44', '#080d24'], 30);
for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) {
  const x = i * 120, y = j * 120, d = Math.hypot(i - 7.5, (j - 4) * 1.15) / 9, k = (0.5 + 0.5 * Math.sin(TAU * (t * 2 - d * 1.3))) * ss(0.12, 0.85, d), a = Math.sin(TAU * (t + i / 16)) * 30, b = Math.cos(TAU * (t + j / 9)) * 30;
  const g = c.createRadialGradient(x + 60 + a, y + 60 + b, 4, x + 60, y + 60, 84), h = (i * 5 + j * 3) % 7 < 2 ? '255,176,92' : '92,130,255';
  g.addColorStop(0, `rgba(${h},${0.1 + 0.8 * k})`); g.addColorStop(1, `rgba(${h},${0.02 + 0.12 * k})`); c.fillStyle = g; c.beginPath(); c.roundRect(x + 7, y + 7, 106, 106, 26); c.fill();
  c.strokeStyle = `rgba(190,205,255,${0.05 + 0.25 * k})`; c.lineWidth = 1.5; c.stroke();
}
      }} />
    </AbsoluteFill>
  );
};
