import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };

const PAL = ['#7a1224', '#b3202f', '#dc4650', '#f29b8c', '#fbeedb', '#e4c98a', '#8fb58a', '#3f8a62', '#1c5f48', '#0c3b32', '#1c5f48', '#3f8a62', '#8fb58a', '#e4c98a', '#fbeedb', '#f29b8c', '#dc4650', '#b3202f'];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = '#2a1216'; c.fillRect(0, 0, W, H); const sx = 16, sh = 54, n = PAL.length, tot = n * sh * 1;
  for (let i = -1; i <= W / sx + 1; i++) { const u = i / 20, tri = (v: number) => Math.abs(mod(v) - 0.5) * 2, y0 = Math.round((170 * tri(u / 2) ** 1.4 + 74 * tri(u) + 30 * Math.sin(TAU * (u / 6 - t)) * 1) / 18) * 18 + (t * tot), st = Math.floor(-y0 / sh) - 1; for (let j = st; j * sh + y0 < H + sh; j++) { const y = j * sh + y0, x = i * sx, k = mod(j, n), gl = Math.exp(-(((mod((x + y) / 2400 - t) - 0.5) / 0.12) ** 2)), col = mix(PAL[k], '#ffffff', gl * 0.24 + (mod(i * 7 + j * 3, 5) - 2) * 0.012); c.fillStyle = mix(PAL[k], '#1a060a', 0.55); c.fillRect(x + 1, y, sx - 1, sh); c.fillStyle = lin(c, x, 0, x + sx, 0, [[0, mix(col, '#1a060a', 0.3)], [0.35, mix(col, '#ffffff', 0.14)], [0.7, col], [1, mix(col, '#1a060a', 0.35)]]); c.beginPath(); c.roundRect(x + 1.5, y + 2, sx - 3, sh - 3, 6); c.fill(); c.fillStyle = 'rgba(255,255,255,0.13)'; c.fillRect(x + 5, y + 8, 1.5, sh - 16); c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(x + 9, y + 8, 1.5, sh - 16); } }
  c.fillStyle = rad(c, 960, 540, 1180, [[0, 'rgba(255,240,220,0.08)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(20,0,5,0.5)']]); c.fillRect(0, 0, W, H);
};
export const X0471BargelloFlame: React.FC = () => <Cv d={draw} />;
