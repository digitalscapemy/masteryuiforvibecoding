import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** tiang pita berpilin: pilinan berputar menegak. */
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
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

export const N0992TwistColumn: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#e8eef8'}}>
      <Cv d={(c) => {
bg(c, ['#eef3fb', '#d6e0f2']); rg(c, 960, 560, 620, [[0, 'rgba(255,255,255,.95)'], [1, 'rgba(255,255,255,0)']]);
const R0 = 190, N = 27;
const P = (a: number, y: number) => [960 + Math.cos(a) * R0, y + Math.sin(a) * 52, Math.sin(a)];
for (const front of [0, 1]) for (let i = -3; i < N; i++) for (const k of [0, 1, 2]) {
  const c0 = ['#1d4ed8', '#ffffff', '#ff6a4d'][k], y0 = i * 48 - 60;
  for (let q = 0; q < 24; q++) {
    const a = (q / 24) * TAU, b = ((q + 1) / 24) * TAU, lift = 1 / TAU * 144, off = md(t * 2) * 144 + k * 48, ya = y0 * 3 + off - a * lift + 144, yb = y0 * 3 + off - b * lift + 144; if (ya < -260 || ya > H + 260) continue;
    const m = Math.sin((a + b) / 2); if ((m > 0 ? 1 : 0) !== front) continue; const p = P(a, ya), r = P(b, yb), l = 0.5 + 0.5 * Math.cos((a + b) / 2 + 2.3), base = front ? c0 : lit(c0, -0.42);
    c.fillStyle = front ? mix(lit(base, -0.3), lit(base, 0.2), l) : base; c.strokeStyle = c.fillStyle; c.lineWidth = 0.8; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(r[0], r[1]); c.lineTo(r[0], r[1] + 36); c.lineTo(p[0], p[1] + 36); c.closePath(); c.fill(); c.stroke();
  }
}
      }} />
    </AbsoluteFill>
  );
};
