import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, 0, H, [[0, '#050a1a'], [0.6, '#0a1630'], [1, '#0c1c3a']]); c.fillRect(0, 0, W, H); const X = 1260, Y = 470, hz = 700; dot(c, X, Y, 820, rad(c, X, Y, 820, [[0, 'rgba(40,160,220,0.24)'], [0.5, 'rgba(200,40,70,0.07)'], [1, 'rgba(0,0,0,0)']]));
  c.lineWidth = 2; for (let i = -24; i <= 24; i++) { c.strokeStyle = `rgba(60,190,230,${0.34 * (1 - Math.abs(i) / 26)})`; c.beginPath(); c.moveTo(X + i * 40, hz); c.lineTo(X + i * 260, H + 20); c.stroke(); } for (let i = 0; i < 12; i++) { const z = (i + mod(t * 3)) / 12, y = hz + (H - hz + 20) * z ** 2.4; c.strokeStyle = `rgba(60,190,230,${0.08 + 0.4 * z})`; c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.fillStyle = lin(c, 0, hz - 60, 0, hz + 110, [[0, 'rgba(10,22,48,1)'], [0.35, 'rgba(10,22,48,1)'], [1, 'rgba(10,22,48,0)']]); c.fillRect(0, hz - 2, W, 112);
  const N = 20, M = 14, A = (t * TAU) / N * 4, scan = Math.cos(TAU * t), pr = (x: number, y: number, z: number) => { const ct = Math.cos(0.2), st = Math.sin(0.2), yy = y * ct - z * st, zz = y * st + z * ct, k = 1150 / (1150 - zz); return [X + x * k, Y + yy * k, zz]; };
  const rw = (v: number) => v < 0.08 || v > 0.92 ? 104 : 104 + 218 * Math.sin(Math.PI * ((v - 0.08) / 0.84)) ** 0.72, V = ar(M + 1, (j) => ar(N, (i) => { const v = j / M, a = (i / N) * TAU + A, r = rw(v), y = -270 + v * 540; return [...pr(Math.cos(a) * r, y, Math.sin(a) * r), y]; }));
  c.globalCompositeOperation = 'lighter'; const line = (a: number[], b: number[]) => { const d = clamp(((a[2] + b[2]) / 2 + 330) / 660), s = Math.exp(-(((a[3] + b[3]) / 2 - scan * 285) ** 2) / 1800), col = mix('#2ab4e0', '#ff4a5c', s); c.strokeStyle = rgba(col, 0.12 + 0.55 * d + 0.35 * s); c.lineWidth = 1.2 + 1.8 * d + 1.5 * s; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); };
  for (let j = 0; j <= M; j++) for (let i = 0; i < N; i++) { line(V[j][i], V[j][(i + 1) % N]); if (j < M) { line(V[j][i], V[j + 1][i]); if ((i + j) % 2 === 0) line(V[j][i], V[j + 1][(i + 1) % N]); } }
  for (let j = 0; j <= M; j++) for (let i = 0; i < N; i++) { const p = V[j][i], d = clamp((p[2] + 330) / 660), s = Math.exp(-((p[3] - scan * 285) ** 2) / 1800), R = 5 + 9 * d + 9 * s; dot(c, p[0], p[1], R, rad(c, p[0], p[1], R, [[0, rgba('#e8fbff', 0.2 + 0.75 * d)], [0.3, rgba(mix('#4ad0ff', '#ff5a6c', s), 0.5 * (0.3 + d))], [1, 'rgba(0,0,0,0)']])); }
  const rg = ar(41, (i) => { const a = (i / 40) * TAU, v = clamp((scan * 285 + 270) / 540); return pr(Math.cos(a) * (rw(v) + 46), scan * 285, Math.sin(a) * (rw(v) + 46)); }); [[18, 0.1], [8, 0.25], [3, 0.95]].forEach(([w, o]) => { c.strokeStyle = `rgba(255,80,100,${o})`; c.lineWidth = w; c.beginPath(); rg.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); });
  for (let i = -4; i <= 4; i++) { const P = ar(8, (s) => pr(i * 17 + wave(t, 2, -s * 0.06 + i * 0.02) * s * 2.4, 290 + s * 19, 0)); c.strokeStyle = 'rgba(255,90,110,0.55)'; c.lineWidth = 2; c.beginPath(); P.forEach((p, s) => (s ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); P.forEach((p) => dot(c, p[0], p[1], 3, 'rgba(255,170,180,0.9)')); } c.strokeStyle = 'rgba(80,210,255,0.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(X, Y - 285); c.lineTo(X, -10); c.stroke();
  [430, 490].forEach((r, k) => { const a = (k ? -1 : 1) * t * TAU; c.strokeStyle = `rgba(80,210,255,${0.35 - k * 0.1})`; c.lineWidth = k ? 2 : 5; c.setLineDash(k ? [6, 14] : []); for (let q = 0; q < 3; q++) { c.beginPath(); c.arc(X, Y, r, a + (q / 3) * TAU, a + (q / 3) * TAU + 1.3); c.stroke(); } c.setLineDash([]); });
  rng(8, 90, (r, i) => { const x = r() * W, y = mod(r() - t * (1 + (i % 2))) * (H + 40) - 20, s = 1.5 + r() * 2.5, o = 0.15 + 0.5 * r(); c.fillStyle = i % 5 ? `rgba(90,210,255,${o})` : `rgba(255,90,110,${o})`; c.fillRect(x, y, s, s * (i % 3 ? 1 : 5)); }); for (let i = 0; i < 6; i++) { const y = 250 + i * 64, w = 120 + 90 * (0.5 + 0.5 * wave(t, 1 + (i % 3), i * 0.17)); c.fillStyle = 'rgba(80,210,255,0.12)'; c.fillRect(150, y, 230, 10); c.fillStyle = i % 3 === 1 ? 'rgba(255,90,110,0.55)' : 'rgba(80,210,255,0.5)'; c.fillRect(150, y, w, 10); dot(c, 120, y + 5, 6, i % 3 === 1 ? 'rgba(255,90,110,0.8)' : 'rgba(80,210,255,0.8)'); } c.globalCompositeOperation = 'source-over';
};
export const X0545WireLantern: React.FC = () => <Cv d={draw} />;
