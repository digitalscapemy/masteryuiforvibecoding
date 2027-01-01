import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** simulasi koloni semut cari laluan terpendek | semut berarak */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const R = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.globalAlpha = 1; c.lineCap = 'round'; c.lineJoin = 'round'; draw(c, t); }, [t]);
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', inset: 0, width: W, height: H}} />;
};

const Q = 12, PA = [[[26, 62], [44, 60], [62, 48], [80, 46], [100, 36], [124, 26]], [[26, 62], [30, 44], [44, 28], [66, 20], [92, 18], [110, 20], [124, 26]], [[26, 62], [46, 72], [72, 76], [98, 70], [118, 54], [124, 26]]], LN = PA.map((p) => { const o: number[][] = []; p.slice(1).forEach((b, i) => { const a = p[i], n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); N(n).forEach((j) => o.push([Math.round(mix(a[0], b[0], j / n)), Math.round(mix(a[1], b[1], j / n))])); }); return o; }), SPK = R(4, 620, (r) => [Math.floor(r() * 160), Math.floor(r() * 90), r()]), ROK = [[66, 34, 9, 7], [86, 58, 10, 8], [50, 42, 6, 4], [104, 44, 7, 6]];
const draw0 = (c: CanvasRenderingContext2D, t: number) => {
const d = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(x * Q, y * Q, w * Q, h * Q); }, disc = (x: number, y: number, r: number, k: string, s = 1) => { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j + r * 0.6)); if (Math.abs(j * s) <= r) d(x - w, y + Math.round(j * s), w * 2 + 1, 1, k); } };
d(0, 0, 160, 90, '#b98a56'); SPK.forEach((s) => d(s[0], s[1], s[2] > 0.8 ? 2 : 1, 1, s[2] > 0.55 ? '#a87a48' : '#c99c66'));
[[4, 6], [14, 14], [148, 78], [138, 84], [8, 82], [150, 10], [70, 6], [60, 84], [152, 48]].forEach(([x, y], i) => { const s = Math.round(wave(t, 2, i * 0.3)); d(x, y, 1, 4, '#3f7a3a'); d(x - 2 + s, y - 2, 2, 3, '#58a04a'); d(x + 1 + s, y - 3, 2, 4, '#6fbb58'); d(x - 1 + s, y - 4, 1, 3, '#4b8f42'); });
LN.forEach((L, n) => L.forEach((p, i) => { const on = mod(i * 7 + n * 3, 11) < [10, 3, 4][n], pu = pulse(mod(i / L.length - t * 3), 0.5, 0.08); if (on) { d(p[0], p[1], 1, 1, n ? '#9fce6a' : cm('#c8f06a', '#ffffff', pu * 0.8)); if (!n && i % 2) d(p[0], p[1] + 1, 1, 1, '#a9d957'); } }));
ROK.forEach(([x, y, w, h]) => { d(x + 1, y + h, w, 1, '#8a6238'); d(x, y + 1, w, h - 1, '#7a7f88'); d(x + 1, y, w - 2, 1, '#a9afb8'); d(x + 1, y + 1, w - 3, 2, '#98a0aa'); });
disc(24, 64, 11, '#7d5228', 0.8); disc(24, 63, 9, '#96652f', 0.8); disc(24, 62, 7, '#ae7a3c', 0.8); disc(24, 62, 3, '#2a1608', 0.8);
d(118, 20, 14, 10, '#b5453a'); d(120, 18, 12, 3, '#e0685a'); d(119, 21, 3, 6, '#f08a7a'); d(124, 15, 2, 4, '#4b7a3a'); d(126, 14, 5, 2, '#68a84e'); d(118, 30, 14, 1, '#8a6238');
LN.forEach((L, n) => { const m = [16, 4, 4][n]; for (let i = 0; i < m; i++) { const back = i % 2, u = mod((i + 0.5 * n) / m + t * 2), s = (back ? 1 - u : u) * (L.length - 2), a = Math.floor(s), p = L[a], q = L[a + 1], dx = (q[0] - p[0]) * (back ? -1 : 1), leg = Math.floor(s) % 2; if (u < 0.04 || u > 0.96) continue; const x = p[0], y = p[1] - (back ? 2 : 0); d(x - dx * 2, y, 2, 2, '#2a1510'); d(x, y, 1, 1, '#3b2018'); d(x + dx, y - 1 + 1, 1, 1, '#2a1510'); d(x + dx * 2, y - 1, 1, 1, '#2a1510'); d(x - 1, y + (leg ? 2 : -1), 1, 1, '#4b2a1e'); d(x + 1, y + (leg ? -1 : 2), 1, 1, '#4b2a1e'); if (back) { d(x + dx, y - 3, 2, 2, '#f08a7a'); } } });
};

export const Z0636AntHillModel: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv t={t} draw={draw0} /></AbsoluteFill>;
};
