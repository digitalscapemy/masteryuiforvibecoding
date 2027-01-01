import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};

const draw = (c: CanvasRenderingContext2D, t0: number) => {
  const t = t0; c.fillStyle = '#fbf3e6'; c.fillRect(0, 0, W, H);
  const cane = (x: number, y: number, r: number, s: number, col: string) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); const p = new Path2D('M0 190V-90C0 -210 150 -210 150 -90V-60'); c.lineCap = 'round'; c.globalAlpha = 0.25; c.strokeStyle = col; c.lineWidth = 62; c.stroke(p); c.globalAlpha = 0.88; c.lineCap = 'butt'; c.setLineDash([34, 30]); c.stroke(p); c.setLineDash([]); c.globalAlpha = 1; c.restore(); };
  c.globalCompositeOperation = 'multiply'; const o = mod(t) * 480;
  for (let j = -1; j < 5; j++) for (let i = -1; i < 6; i++) cane(i * 480 + (j % 2 ? 240 : 0) + o - 60, j * 330 + 120, 0.5 + wave(t, 1, (mod(j, 2)) * 0.5) * 0.16, 0.86, '#ff4f7b');
  for (let j = -1; j < 5; j++) for (let i = -1; i < 6; i++) { c.save(); c.translate(i * 480 + (j % 2 ? 240 : 0) - o + 300, j * 330 + 180); c.scale(-1, 1); cane(0, 0, 0.5 - wave(t, 1, mod(j, 2) * 0.5) * 0.16, 0.86, '#00a37a'); c.restore(); }
  for (let j = -1; j < 5; j++) for (let i = -1; i < 6; i++) { const x = i * 480 + (j % 2 ? 240 : 0) + o + 100, y = j * 330 - 50; c.fillStyle = 'rgba(255,200,60,0.9)'; c.fill(new Path2D(star(x, y, 30 + 5 * wave(t, 2, mod(i + j, 2) * 0.5), 5, 0.46, -90 + t * 72))); c.fillStyle = 'rgba(255,79,123,0.8)'; c.beginPath(); c.arc(x + 236, y + 4, 12, 0, TAU); c.fill(); }
  c.globalCompositeOperation = 'source-over'; rng(4 + (Math.floor(t * 40 + 1e-6) % 8), 5200, (r) => { c.fillStyle = r() > 0.4 ? 'rgba(251,243,230,0.5)' : 'rgba(60,20,40,0.13)'; const s = 1 + r() * 2.2; c.fillRect(r() * W, r() * H, s, s); });
};
export const X0475CandyCaneRiso: React.FC = () => <Cv d={draw} />;
