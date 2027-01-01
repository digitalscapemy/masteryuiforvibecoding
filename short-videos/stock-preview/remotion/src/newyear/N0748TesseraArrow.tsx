import React from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, pulse, useT, W} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit bitmap 5×7. */
const BM: Record<number, string[]> = {2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], 0: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110']};
/** Sel "2028": [lajur 0..22, baris 0..6, digit]. */
const CELLS = [2, 0, 2, 8].flatMap((d, n) => BM[d].flatMap((row, j) => row.split('').flatMap((v, i) => (v === '1' ? [[n * 6 + i, j, n]] : []))));
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), s = Math.max(1, useVideoConfig().width / W) * 2;
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(s, 0, 0, s, 0, 0); c.clearRect(0, 0, W, H); draw(c); });
  return <canvas ref={ref} width={W * s} height={H * s} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const S = 40, NX = 48, NY = 27, r = mulberry32(748);
const key = new Map(CELLS.flatMap(([i, j, n]) => [[0, 0], [1, 0], [0, 1], [1, 1]].map(([a, b]) => [`${1 + (i as number) * 2 + a},${4 + (j as number) * 2 + b}`, n as number])));
const AR = (i: number, j: number) => { const x = i - 1, y = 24.5 - j - (i * 2.2) / 46 * 2.2; const on = Math.abs(j - (24.4 - (i - 2) * 0.085)) < 1 && i > 1 && i < 43; const hd = i >= 41 && i <= 46 && Math.abs(j - 21) <= (46 - i) * 0.62 + 0.2; return on || hd; };
const T0 = Array.from({length: NX * NY}, (_, k) => { const i = k % NX, j = Math.floor(k / NX), n = key.get(`${i},${j}`); return {x: i * S + 20, y: j * S + 20, i, j, k: n !== undefined ? 1 : AR(i, j) ? 2 : 0, a: (r() - 0.5) * 0.14, q: r(), s: 33 + r() * 4}; });
/** Jubin mozek berbalik menjadi 2028 dengan anak panah menaik, emas dan biru. */
export const N0748TesseraArrow: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5);
  const draw = (c: CanvasRenderingContext2D) => { c.fillStyle = '#0a1830'; c.fillRect(0, 0, W, H); T0.forEach((o) => { const d = (o.i + o.j * 0.6) / 64, g = o.k ? ss(0.02 + d * 0.3, 0.1 + d * 0.3, T) * (1 - ss(0.8 + d * 0.12, 0.86 + d * 0.12, T)) : 0, sh = pulse(t * 2, d * 0.9, 0.05), f = Math.abs(Math.cos(g * Math.PI)), on = g > 0.5; c.save(); c.translate(o.x, o.y); c.rotate(o.a); c.scale(Math.max(0.06, f), 1); const l = on ? (o.k === 1 ? 50 + o.q * 14 + sh * 24 : 56 + o.q * 12 + sh * 20) : 25 + o.q * 15 + (1 - o.y / H) * 8 + sh * 9; c.fillStyle = on ? (o.k === 1 ? `hsl(${42 + o.q * 6} 88% ${l}%)` : `hsl(${172 + o.q * 10} 66% ${l}%)`) : `hsl(${212 + o.q * 16} ${58 + o.q * 14}% ${l}%)`; c.fillRect(-o.s / 2, -o.s / 2, o.s, o.s); c.fillStyle = `rgba(255,255,255,${on ? 0.3 : 0.12})`; c.beginPath(); c.moveTo(-o.s / 2, -o.s / 2); c.lineTo(o.s / 2, -o.s / 2); c.lineTo(-o.s / 2, o.s / 2); c.fill(); c.restore(); }); const v = c.createLinearGradient(0, 0, W, H); v.addColorStop(0, 'rgba(255,255,255,0.12)'); v.addColorStop(0.5, 'rgba(255,255,255,0)'); v.addColorStop(1, 'rgba(0,5,20,0.35)'); c.fillStyle = v; c.fillRect(0, 0, W, H); };
  return (
    <AbsoluteFill style={{background: '#0f2444'}}>
<Cv draw={draw} />
    </AbsoluteFill>
  );
};
