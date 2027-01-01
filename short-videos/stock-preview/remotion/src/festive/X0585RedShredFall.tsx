import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 960, 480, 1250, [[0, '#fffdf8'], [0.6, '#faf0e2'], [1, '#eedbc2']]); c.fillRect(0, 0, W, H);
  const P = rng(7, 150, (r, i) => { const z = Math.pow(r(), 1.5), x0 = r(), side = r() < 0.72, x = side ? (r() < 0.5 ? x0 ** 1.3 * 640 : W - x0 ** 1.3 * 640) : r() * W; return {z, x, y: r(), L: (46 + r() * 90) * (0.5 + z * 1.6), w: (9 + r() * 11) * (0.5 + z * 1.6), sp: 1 + (z > 0.45 ? 1 : 0), a: r() * TAU, tw: 1 + Math.floor(r() * 3), p: r(), cu: (r() - 0.5) * 2.6, c: ['#d8202c', '#b8141f', '#ef4438', '#a00e1a', '#d9a445'][Math.floor(r() * 4.3)], ro: r() > 0.5 ? 1 : -1}; }).sort((a, b) => a.z - b.z);
  for (const q of P) { const y = mod(q.y + q.sp * t) * (H + 460) - 230, x = q.x + wave(t, 1, q.p) * (40 + q.z * 70), rt = q.a + q.ro * TAU * t + wave(t, 2, q.p) * 0.5, n = 14, bl = Math.abs(q.z - 0.35) * 9; c.save(); c.translate(x, y); c.rotate(rt); c.globalAlpha = q.z > 0.75 ? 0.82 : 0.45 + q.z * 0.7; if (bl > 2.4 && q.z > 0.6) { c.shadowColor = q.c; c.shadowBlur = bl * 3; } const pt = (k: number) => { const u = k - 0.5, b = u * q.cu; return [u * q.L * Math.cos(b * 0.5), Math.sin(b) * q.L * 0.3 + Math.sin(k * 5 + TAU * (t * q.tw + q.p)) * q.L * 0.07]; }; for (let i = 0; i < n; i++) { const a = pt(i / n), b = pt((i + 1) / n), f0 = Math.cos(TAU * (t * q.tw + q.p) + (i / n) * 3.4), f1q = Math.cos(TAU * (t * q.tw + q.p) + ((i + 1) / n) * 3.4), fm = (f0 + f1q) / 2; c.fillStyle = fm > 0 ? mix(q.c, '#ffffff', 0.1 + 0.3 * fm ** 6) : mix(q.c, '#3a0008', 0.28); c.beginPath(); c.moveTo(a[0], a[1] - q.w * f0); c.lineTo(b[0] + 0.7, b[1] - q.w * f1q); c.lineTo(b[0] + 0.7, b[1] + q.w * f1q); c.lineTo(a[0], a[1] + q.w * f0); c.fill(); } c.restore(); }
};
export const X0585RedShredFall: React.FC = () => <Cv d={draw} />;
