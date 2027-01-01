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

const DEER = ['..........#.#...', '.#.#.....#..#...', '.#.##...##.#....', '..#.#..#.##.....', '...##..##.......', '....#..#........', '....####........', '...##.##........', '...######.......', '.....####.......', '.....##########.', '.....###########', '.....##########.', '.....##########.', '.....##.....##..', '.....#......##..', '.....#......#...', '.....#......#...', '....##.....##...'];
const pat = (x: number, y: number): number => {
  const Y = mod(y, 60), z = (p: number, a: number) => Math.abs(mod(x, p) - p / 2) < a;
  if (Y < 3) return Y === 1 ? (mod(x, 2) ? 1 : 0) : 1; if (Y < 9) { const u = Math.abs(mod(x, 8) - 4); return Y - 3 === u || Y - 4 === u ? 1 : 0; } if (Y === 10) return 2;
  if (Y > 11 && Y < 31) { const c = mod(x, 24), i = Math.floor(x / 24) % 2 ? 15 - (c - 2) : c - 2; return DEER[Y - 12][i] === '#' ? 1 : c > 19 && Y > 15 && Y < 29 && Math.abs(c - 21.5) < (Y % 4) * 0.7 + 0.6 ? 2 : 0; }
  if (Y === 32) return 2; if (Y > 33 && Y < 38) return mod(x + Y, 4) < 2 ? 1 : 0; if (Y > 38 && Y < 54) { const u = mod(x, 16) - 8, v = Y - 46, a = Math.abs(u), b = Math.abs(v); return (a === b && a < 7) || (a + b < 3) || (u === 0 && b < 7) || (v === 0 && a < 7) || (a + b === 7 && a > 2 && b > 2) ? 1 : (a === 8 && b < 2 ? 2 : 0); }
  if (Y === 55) return 2; if (Y > 56) return z(4, 1.2 - 0 * p4) && Y === 58 ? 1 : Y === 57 && mod(x, 4) === 2 ? 1 : 0; return 0; };
const p4 = 0;
const COL = [['#c02a36', '#8f1826'], ['#fbf3e4', '#cdbfa8'], ['#2f7a5c', '#1b5440']];
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const S = 30, K = 27, off = t * 60 * K; c.fillStyle = '#6f101c'; c.fillRect(0, 0, W, H);
  const r0 = Math.floor(off / K);
  for (let j = -1; j < H / K + 3; j++) { const row = r0 + j, y = j * K - (off - r0 * K); for (let i = -1; i < W / S + 1; i++) { const col = COL[pat(i + 2400, row)], x = i * S, h = Math.exp(-(((mod(i / 64 - row / 60 * 1 + t * 2) - 0.5) / 0.1) ** 2)); for (const s of [0, 1]) { c.save(); c.translate(x + (s ? 22.5 : 7.5), y + 13); c.rotate(s ? 0.42 : -0.42); c.fillStyle = col[1]; c.beginPath(); c.ellipse(0, 3, 8.6, 18, 0, 0, TAU); c.fill(); c.fillStyle = h > 0.03 ? mix(col[0], '#ffffff', h * 0.3) : col[0]; c.beginPath(); c.ellipse(-0.5, 0.5, 7.4, 16.4, 0, 0, TAU); c.fill(); c.strokeStyle = s ? 'rgba(0,0,0,0.14)' : 'rgba(255,255,255,0.28)'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-2, -12); c.quadraticCurveTo(1, 0, -2, 12); c.stroke(); c.restore(); } } }
  c.fillStyle = rad(c, 960, 540, 1150, [[0, 'rgba(255,240,220,0.08)'], [0.6, 'rgba(0,0,0,0)'], [1, 'rgba(40,0,10,0.5)']]); c.fillRect(0, 0, W, H);
};
export const X0451NordicKnit: React.FC = () => <Cv d={draw} />;
