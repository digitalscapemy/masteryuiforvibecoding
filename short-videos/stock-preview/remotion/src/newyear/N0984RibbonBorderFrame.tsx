import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** bingkai reben melingkar: reben mengalir keliling. */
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
const sph = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, lx = -0.35, ly = -0.4) => {
  const g = c.createRadialGradient(x + lx * r, y + ly * r, r * 0.05, x, y, r);
  g.addColorStop(0, lit(k, 0.75)); g.addColorStop(0.35, lit(k, 0.12)); g.addColorStop(0.8, lit(k, -0.25)); g.addColorStop(1, lit(k, -0.45));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const B = rep(401, (i) => { const k = i / 400, p = 2 * (1640 + 800), s = k * p; const X = 140, Y = 140, w = 1640, h = 800; return s < w ? [X + s, Y, 0, -1] : s < w + h ? [X + w, Y + s - w, 1, 0] : s < 2 * w + h ? [X + w - (s - w - h), Y + h, 0, 1] : [X, Y + h - (s - 2 * w - h), -1, 0]; });

export const N0984RibbonBorderFrame: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#4a0d1e'}}>
      <Cv d={(c) => {
rg(c, 960, 540, 1150, [[0, '#7a1a32'], [0.55, '#5c1226'], [1, '#360813']]);
for (const [f, c1, c2, w] of [[0, '#8f6420', '#ffe7a3', 30], [0.5, '#a81f3c', '#ff8f9e', 26]] as const) {
  const P = B.map(([x, y, nx, ny], i) => { const u = i / 400, o = Math.sin(TAU * (u * 22 - t * 2 + f)) * 34, e = Math.cos(TAU * (u * 22 - t * 2 + f)); return [x + nx * o, y + ny * o, e, nx, ny]; });
  for (const pass of [0, 1]) for (let i = 1; i < 401; i++) { const a = P[i - 1], b = P[i]; if ((Math.cos(TAU * ((i / 400) * 22 - t * 2 + f + 0.25)) > 0 ? 1 : 0) !== pass) continue; const wd = 6 + w * Math.abs(b[2]) ** 0.8, k = 0.5 + 0.5 * b[2];
    c.strokeStyle = mix(c1, c2, k); c.lineWidth = wd; c.lineCap = 'round'; c.beginPath(); const dx = b[0] - a[0], dy = b[1] - a[1]; c.moveTo(a[0] - dx * 0.15, a[1] - dy * 0.15); c.lineTo(b[0] + dx * 0.15, b[1] + dy * 0.15); c.stroke(); }
}
for (const [x, y] of [[140, 140], [1780, 140], [1780, 940], [140, 940]]) { sph(c, x, y, 34, '#d9a441'); c.strokeStyle = '#8f6420'; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 22, 0, TAU); c.stroke(); }
for (const s of rnd(6, 60)) { const a = pulse(t, s[2], 0.05); c.fillStyle = `rgba(255,226,160,${a * 0.9})`; c.beginPath(); c.arc(240 + s[0] * 1440, 230 + s[1] * 620, 1.5 + s[3] * 2.5, 0, TAU); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
