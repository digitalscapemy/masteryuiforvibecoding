import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** kapsul gradien meluncur pepenjuru: kapsul panjang meluncur. */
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
const D = rnd(12, 84).map((s, i) => ({l: 190 + s[0] * 420, w: 34 + s[1] * 66, y: (i / 84) * 1900 - 420, k: 1 + Math.floor(s[2] * 2), p: s[3], c: i % 5, o: 0.5 + s[4] * 0.5}));
const C = [['#ff6b6b', '#ffb56b'], ['#a259ff', '#ff6bcb'], ['#ff8c5a', '#ffe08a'], ['#5b5bff', '#b28cff'], ['#ff4f9a', '#ff9e7a']];

export const N0987CapsuleRain: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2a0f45'}}>
      <Cv d={(c) => {
bg(c, ['#341257', '#1b0a38', '#2b0f4d'], 40); c.translate(960, 540); c.rotate(-Math.PI / 5); c.translate(-960, -540);
for (const d of D) {
  const T = 2900, x = -900 + md(d.p + t * d.k) * (T + 800) - 200, g = c.createLinearGradient(x, 0, x + d.l, 0); g.addColorStop(0, C[d.c][0] + '00'); g.addColorStop(0.55, C[d.c][0]); g.addColorStop(1, C[d.c][1]);
  c.globalAlpha = d.o * 0.92; c.fillStyle = g; c.beginPath(); c.roundRect(x, d.y, d.l, d.w, d.w / 2); c.fill();
  c.globalAlpha = d.o * 0.5; c.fillStyle = '#fff6ea'; c.beginPath(); c.arc(x + d.l - d.w / 2, d.y + d.w / 2, d.w * 0.16, 0, TAU); c.fill();
}
c.globalAlpha = 1;
      }} />
    </AbsoluteFill>
  );
};
