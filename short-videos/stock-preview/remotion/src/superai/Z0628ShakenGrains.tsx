import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** biji berlainan saiz digoncang, yang besar naik ke atas | goncang, edar */
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const al = (h: string, a: number) => `rgba(${rgb(h).join(',')},${Math.max(0, a).toFixed(3)})`;
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};
const bgc = (c: CanvasRenderingContext2D, cols: string[], r?: number[]) => { const g = r ? c.createRadialGradient(r[0], r[1], 0, r[0], r[1], r[2]) : c.createLinearGradient(0, 0, 0, H); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const bal = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string) => { if (r < 0.3) return; const g = c.createRadialGradient(x - r * 0.32, y - r * 0.38, r * 0.05, x, y, r * 1.02); g.addColorStop(0, sh(col, 0.75)); g.addColorStop(0.3, sh(col, 0.16)); g.addColorStop(0.75, sh(col, -0.22)); g.addColorStop(1, sh(col, -0.55)); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };

const C0 = [960, 590], G = [-1, 1].flatMap((d) => [0.13, 0.28, 0.43, 0.58, 0.73, 0.88].flatMap((s, j) => { const n = [3, 7, 11, 15, 19, 23][j]; return N(n).map((i) => ({d, s, u: i / n + j * 0.07, k: (i * 7 + j * 3) % 11})); }));
const loop = (q: any, t: number) => { const a = (q.u + t) * TAU, sq = (v: number) => Math.sign(v) * Math.abs(v) ** 0.62; return [C0[0] + q.d * (212 - sq(Math.cos(a)) * 190 * q.s), C0[1] + 40 + sq(Math.sin(a)) * 300 * q.s * -1]; };
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
bgc(c, ['#f5ead8', '#ead8bd']); c.fillStyle = al('#ffffff', 0.35); c.beginPath(); c.arc(960, 540, 500, 0, TAU); c.fill();
const sx = wave(t, 20) * 7, sy = Math.abs(wave(t, 10)) * -12;
c.fillStyle = al('#5b4329', 0.25); c.beginPath(); c.ellipse(960, 986, 480, 30, 0, 0, TAU); c.fill(); c.save(); c.translate(sx, sy);
c.fillStyle = al('#ffffff', 0.5); c.beginPath(); c.roundRect(524, 190, 872, 782, 60); c.fill();
c.save(); c.beginPath(); c.roundRect(536, 190, 848, 770, 50); c.clip(); c.fillStyle = '#d9b98a'; c.fillRect(530, 332, 870, 640); c.fillStyle = al('#8a643a', 0.35); R(8, 420, (r) => [r() * 860 + 530, 340 + r() * 620, 4 + r() * 7]).forEach((p) => { c.beginPath(); c.arc(p[0], p[1], p[2], 0, TAU); c.fill(); });
const P = G.map((q) => { const p = loop(q, t); return {p, r: q.k === 0 ? 46 : q.k < 4 ? 27 : 21, c: q.k === 0 ? '#ef5b4c' : ['#3d4652', '#f7d9a0', '#c98d4e', '#5a6675', '#f2b45c'][q.k % 5]}; }).sort((a, b) => a.r - b.r);
P.forEach((g) => bal(c, g.p[0], g.p[1], g.r, g.c)); c.restore();
c.strokeStyle = '#8fa6b0'; c.lineWidth = 12; c.beginPath(); c.roundRect(524, 150, 872, 822, 60); c.stroke(); c.strokeStyle = al('#ffffff', 0.75); c.lineWidth = 16; c.beginPath(); c.moveTo(566, 260); c.lineTo(566, 840); c.stroke(); c.fillStyle = '#e4604f'; c.beginPath(); c.roundRect(500, 108, 920, 74, 24); c.fill(); c.fillStyle = '#f58a78'; c.beginPath(); c.roundRect(500, 108, 920, 24, 12); c.fill(); c.restore();
[-1, 1].forEach((d) => N(3).forEach((i) => { c.strokeStyle = al('#8a643a', 0.25 + 0.5 * Math.abs(wave(t, 10, i * 0.1))); c.lineWidth = 8; c.beginPath(); c.arc(960 + d * (440 + i * 44), 580, 90 + i * 30, d > 0 ? -0.6 : Math.PI - 0.6, d > 0 ? 0.6 : Math.PI + 0.6); c.stroke(); }));
};

export const Z0628ShakenGrains: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
