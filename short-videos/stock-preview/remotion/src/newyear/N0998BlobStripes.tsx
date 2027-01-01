import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** jalur organik lembut beralun: jalur mengalir seperti zebra cair. */
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;

export const N0998BlobStripes: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f6ead9'}}>
      <Cv d={(c) => {
c.fillStyle = '#f6ead9'; c.fillRect(0, 0, W, H);
const K = ['#6b7a3a', '#f19bb0', '#f6ead9', '#2f3a22', '#f4b9a6', '#f6ead9'];
for (let i = -14; i < 20; i++) {
  const y0 = (i + t * 6) * 74 - 60, A: number[][] = [];
  for (let x = -20; x <= W + 20; x += 20) { const q = TAU * (x / W); A.push([x, y0 + 92 * Math.sin(q * 1 + TAU * t) + 52 * Math.sin(q * 2 - TAU * t + 1) + 26 * Math.sin(q * 4 + md(i, 6) * 1.05 + TAU * 2 * t)]); }
  c.fillStyle = K[md(i, 6)]; c.beginPath(); A.forEach((p, n) => (n ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.lineTo(W + 20, H + 400); c.lineTo(-20, H + 400); c.closePath(); c.fill();
}
      }} />
    </AbsoluteFill>
  );
};
