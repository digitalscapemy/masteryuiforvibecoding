import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = rad(c, 1240, 520, 1400, [[0, '#2c1444'], [0.5, '#140c30'], [1, '#07061a']]); c.fillRect(0, 0, W, H); rng(3, 140, (r, i) => dot(c, r() * W, r() * H, 0.7 + r() * 1.5, `rgba(255,255,255,${0.15 + 0.5 * (0.5 + 0.5 * wave(t, 1 + (i % 3), r()))})`)); c.globalCompositeOperation = 'lighter'; const X = 1240, Y = 520;
  for (let m = 0; m < 2; m++) { const u = mod(t + m * 0.5), gr = 1 - (1 - clamp(u / 0.55)) ** 3, fade = 1 - ss(0.6, 1, u), ap = ss(0, 0.05, u); if (fade * ap < 0.01) continue; dot(c, X, Y, 560, rad(c, X, Y, 560, [[0, `rgba(255,120,180,${0.26 * fade * ap * (1 - gr * 0.5)})`], [1, 'rgba(255,90,160,0)']])); const rt = (m ? 0.2 : 0) + u * 0.16, r = mulberry32(5 + m);
    [[5, 120, 74, '#ffe08a'], [7, 220, 92, '#ffb0c8'], [9, 330, 104, '#ff7ab0'], [11, 440, 112, '#f2508c']].forEach(([n, R, wd, col]: any, L) => { const g = clamp(gr * 1.25 - (3 - L) * 0.06) * (1 - 0.0 * L); for (let p = 0; p < n; p++) { const a = (p / n) * TAU + rt * (L % 2 ? 1 : -1) + L * 0.3; for (let i = 0; i < 46; i++) { const k = i / 45, th = k * Math.PI, rr = R * g * (0.42 + 0.58 * Math.sin(th) ** 0.6) * (1 - 0.07 * Math.sin(th * 5) ** 2), da = (k - 0.5) * (wd / R) * 1.9 * (TAU / n / 1.25) * (R / 130), j = (r() - 0.5) * 7, x = X + Math.cos(a + da) * (rr + j), y = Y + Math.sin(a + da) * (rr + j) * 0.94 + 60 * u * u, tw = 0.55 + 0.45 * Math.sin(u * 60 + i * 2.3 + p), s = 2.1 + r() * 1.9; dot(c, x, y, s * 2.7, rad(c, x, y, s * 2.7, [[0, rgba(mix(col, '#ffffff', 0.45), fade * ap * tw)], [0.35, rgba(col, 0.5 * fade * ap * tw)], [1, rgba(col, 0)]])); if (i % 9 === 4) for (let q = 1; q < 8; q++) { const f = 0.3 + (q / 8) * 0.68, xx = X + Math.cos(a + da * f) * rr * f, yy = Y + Math.sin(a + da * f) * rr * f * 0.94 + 60 * u * u; dot(c, xx, yy, 1.7, rgba(mix(col, '#ffffff', 0.3), 0.5 * fade * ap * tw)); } } } });
    for (let i = 0; i < 70; i++) { const a = i * 2.4, d = Math.sqrt(i) * 7.4 * gr, x = X + Math.cos(a) * d, y = Y + Math.sin(a) * d + 60 * u * u; dot(c, x, y, 5, rad(c, x, y, 5, [[0, `rgba(255,246,200,${fade * ap})`], [1, 'rgba(255,200,90,0)']])); } for (let i = 0; i < 90; i++) { const a = r() * TAU, v = 460 + r() * 260, x = X + Math.cos(a) * v * gr, y = Y + Math.sin(a) * v * gr + 190 * u * u, o = fade * ap * (0.3 + 0.7 * Math.abs(Math.sin(u * 50 + i))); dot(c, x, y, 2.3, `rgba(255,226,150,${o * 0.8})`); } const k = clamp(u / 0.1); if (k < 1) dot(c, X, Y, 300 * k, rad(c, X, Y, 300 * k, [[0, `rgba(255,255,240,${(1 - k) * ap})`], [1, 'rgba(255,200,160,0)']])); }
  rng(17, 50, (r, i) => { const k = mod(r() + t), x = r() * W, y = k * (H + 40) - 20, o = Math.sin(Math.PI * k) * 0.5; dot(c, x + wave(t, 1, r()) * 30, y, 6, rad(c, x + wave(t, 1, r()) * 30, y, 6, [[0, `rgba(255,${i % 2 ? 180 : 226},${i % 2 ? 210 : 150},${o})`], [1, 'rgba(255,180,200,0)']])); }); c.globalCompositeOperation = 'source-over';
};
export const X0589PeonyBurst: React.FC = () => <Cv d={draw} />;
