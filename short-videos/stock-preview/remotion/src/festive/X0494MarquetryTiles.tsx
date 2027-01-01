import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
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

const TX: Record<string, HTMLCanvasElement> = {};
const wood = (k: string, a: string, b: string, s: number) => { if (TX[k]) return TX[k]; const v = document.createElement('canvas'); v.width = v.height = 640; const g = v.getContext('2d')!; g.fillStyle = a; g.fillRect(0, 0, 640, 640); const r = mulberry32(s); for (let i = 0; i < 190; i++) { const y = r() * 640, w = 0.6 + r() * 2.6; g.strokeStyle = rgba(r() > 0.4 ? b : mix(a, '#ffffff', 0.3), 0.16 + r() * 0.3); g.lineWidth = w; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 640; x += 40) g.lineTo(x, y + Math.sin(x / 110 + y / 50 + s) * 7); g.stroke(); } return (TX[k] = v); };
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const A = wood('w', '#6b4026', '#2c150a', 1), B = wood('m', '#e3bd86', '#a97a44', 2), C = wood('c', '#a4532c', '#5a240f', 3), D = wood('e', '#2f1c12', '#0c0503', 4), G = wood('g', '#4f6b46', '#22351f', 5); c.fillStyle = '#1a0d06'; c.fillRect(0, 0, W, H); const S = 270, pt: Record<string, CanvasPattern> = {}; [['A', A], ['B', B], ['C', C], ['D', D], ['G', G]].forEach(([k, v]: any) => { pt[k] = c.createPattern(v, 'repeat')!; });
  const F = (p: number[][], k: string, rt: number, lg: number) => { c.save(); c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.clip(); c.rotate(rt); c.fillStyle = pt[k]; c.fillRect(-340, -340, 680, 680); c.rotate(-rt); c.fillStyle = lg > 0 ? `rgba(255,240,210,${lg})` : `rgba(10,4,0,${-lg})`; c.fillRect(-340, -340, 680, 680); c.restore(); c.strokeStyle = 'rgba(20,8,2,0.75)'; c.lineWidth = 1.8; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.stroke(); };
  for (let j = 0; j < 5; j++) for (let i = -1; i < 8; i++) { const x = i * S + S / 2 + 15, y = j * S, d = (i + j) / 11, p = mod(t * 2 - d), rt = (ss(0, 0.34, p) + Math.floor(t * 2 - d)) * (Math.PI / 4), up = Math.sin(Math.PI * clamp(p / 0.34)), h = S / 2, v = mod(i + j, 2); c.save(); c.translate(x, y); F([[-h, -h], [h, -h], [h, h], [-h, h]], v ? 'A' : 'D', 0, 0); [[0, 1], [1, 2], [2, 3], [3, 0]].forEach((_, q) => { const a = q * Math.PI / 2; c.save(); c.rotate(a); F([[-h + 8, -h + 8], [-h + 78, -h + 8], [-h + 8, -h + 78]], v ? 'B' : 'C', 0.8, 0.05); c.restore(); }); if (up > 0) dot(c, 5 + up * 8, 8 + up * 14, 126, rad(c, 5 + up * 8, 8 + up * 14, 126, [[0.8, `rgba(0,0,0,${0.5 * up})`], [1, 'rgba(0,0,0,0)']])); c.scale(1 + up * 0.05, 1 + up * 0.05); const oc = ar(8, (q) => { const a = (q / 8) * TAU + rt + Math.PI / 8; return [Math.cos(a) * 122, Math.sin(a) * 122]; }); F(oc, v ? 'D' : 'A', 0, 0); for (let q = 0; q < 8; q++) { const a = (q / 8) * TAU + rt, P = (r: number, b: number) => [Math.cos(a + b) * r, Math.sin(a + b) * r], li = Math.cos(a + 2.3) * 0.16; F([[0, 0], P(50, -Math.PI / 8), P(108, 0)], q % 2 ? 'B' : 'C', a, li); F([[0, 0], P(108, 0), P(50, Math.PI / 8)], q % 2 ? 'B' : 'C', a + 0.7, li - 0.14); } for (let q = 0; q < 8; q++) { const a = (q / 8) * TAU + rt + Math.PI / 8; F([[Math.cos(a) * 66, Math.sin(a) * 66], [Math.cos(a + 0.13) * 88, Math.sin(a + 0.13) * 88], [Math.cos(a) * 110, Math.sin(a) * 110], [Math.cos(a - 0.13) * 88, Math.sin(a - 0.13) * 88]], v ? 'G' : 'B', a, 0); } c.restore(); }
  const gx = mod(t) * 3400 - 700; c.fillStyle = lin(c, gx - 380, 0, gx + 380, 300, [[0, 'rgba(255,240,205,0)'], [0.5, 'rgba(255,240,205,0.17)'], [1, 'rgba(255,240,205,0)']]); c.fillRect(0, 0, W, H); c.fillStyle = rad(c, 960, 540, 1180, [[0.4, 'rgba(0,0,0,0)'], [1, 'rgba(10,3,0,0.6)']]); c.fillRect(0, 0, W, H);
};
export const X0494MarquetryTiles: React.FC = () => <Cv d={draw} />;
