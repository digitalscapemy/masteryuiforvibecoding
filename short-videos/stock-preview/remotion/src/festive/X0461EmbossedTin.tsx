import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
const Cv: React.FC<{d: (c: CanvasRenderingContext2D, t: number) => void; bg?: string}> = ({d, bg}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), t = useT();
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); d(c, t); }, [t]);
  return <AbsoluteFill style={{background: bg}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
const dot = (c: CanvasRenderingContext2D, x: number, y: number, r: number, f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const rad = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][], r0 = 0) => { const g = c.createRadialGradient(x, y, r0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const lin = (c: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rgba = (h: string, a: number) => `rgba(${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)},${Math.max(0, a).toFixed(3)})`;
const ball3 = (c: CanvasRenderingContext2D, x: number, y: number, r: number, col: string, hi = 0.9) => { dot(c, x, y, r, rad(c, x - r * 0.3, y - r * 0.35, r * 1.35, [[0, mix(col, '#ffffff', 0.45)], [0.4, col], [1, mix(col, '#07041a', 0.75)]])); dot(c, x - r * 0.35, y - r * 0.4, r * 0.3, rad(c, x - r * 0.35, y - r * 0.4, r * 0.3, [[0, rgba('#ffffff', hi)], [1, 'rgba(255,255,255,0)']])); };

const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.fillStyle = lin(c, 0, 0, W, H, [[0, '#2a5a4c'], [1, '#0e2a26']]); c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(255,255,255,${i % 2 ? 0.02 : 0})`; c.fillRect(i * 48, 0, 48, H); }
  const X = 1230, Y = 540, L = TAU * t, lx = Math.cos(L), ly = Math.sin(L), disc = (r: number, a: string, b: string, ang = -0.8) => { const u = Math.cos(ang) * r, v = Math.sin(ang) * r; c.fillStyle = lin(c, X + u, Y + v, X - u, Y - v, [[0, a], [1, b]]); c.beginPath(); c.arc(X, Y, r, 0, TAU); c.fill(); };
  dot(c, X + 30, Y + 44, 530, rad(c, X + 30, Y + 44, 530, [[0.88, 'rgba(0,0,0,0.6)'], [1, 'rgba(0,0,0,0)']]));
  const con = (r: number, cols: string[]) => { const g = c.createConicGradient(L, X, Y), n = cols.length; cols.forEach((k, i) => g.addColorStop(i / n, k)); g.addColorStop(1, cols[0]); c.fillStyle = g; c.beginPath(); c.arc(X, Y, r, 0, TAU); c.fill(); };
  con(480, ['#fff3c0', '#c2892c', '#7a4a12', '#e0b04c', '#fff0b4', '#b37a24', '#6e4210', '#d9a440']); con(462, ['#8a5a1a', '#e9c060', '#fff6cc', '#a8701f', '#7a4a12', '#f0cc70', '#fff2bc', '#9a661c']); con(440, ['#e2394a', '#a8182c', '#7a0e20', '#c02638', '#f2606c', '#a8182c', '#720c1c', '#c42a3c']);
  const em = (p: Path2D, col: string, w = 0, h = 5) => { c.save(); c.translate(lx * -h, ly * -h); c.fillStyle = c.strokeStyle = 'rgba(40,10,5,0.7)'; w ? (c.lineWidth = w, c.stroke(p)) : c.fill(p); c.restore(); c.save(); c.translate(lx * h * 0.55, ly * h * 0.55); c.fillStyle = c.strokeStyle = '#fff3c4'; w ? (c.lineWidth = w, c.stroke(p)) : c.fill(p); c.restore(); c.fillStyle = c.strokeStyle = col; w ? (c.lineWidth = w, c.stroke(p)) : c.fill(p); };
  c.lineCap = c.lineJoin = 'round'; const M = (a: number, r: number, rr: number, d: string) => { const p = new Path2D(), m = new DOMMatrix().translateSelf(X + Math.cos(a) * r, Y + Math.sin(a) * r).rotateSelf((rr * 180) / Math.PI); p.addPath(new Path2D(d), m); return p; }, R0 = (t * TAU) / 12;
  for (let i = 0; i < 72; i++) { const a = (i / 72) * TAU - (t * TAU) / 24, s = 0.5 + 0.5 * Math.cos(a - L), x = X + Math.cos(a) * 424, y = Y + Math.sin(a) * 424; dot(c, x - lx * 3, y - ly * 3, 9, '#4a0a14'); dot(c, x, y, 8.5, mix('#a8701f', '#fff6cc', s)); dot(c, x + lx * 2.4, y + ly * 2.4, 3, '#ffffff'); }
  for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU - R0; em(M(a, 352, a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5), leaf(74, 22)), i % 2 ? '#d9a440' : '#c08a30'); em(M(a + 0.06, 352, a + Math.PI / 2 + (i % 2 ? 0.5 : -0.5), 'M8 0H62'), '#8a5a1a', 3, 1.5); }
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU - R0; for (let j = 0; j < 3; j++) { const x = X + Math.cos(a + (j - 1) * 0.05) * (326 - (j === 1 ? 18 : 0)), y = Y + Math.sin(a + (j - 1) * 0.05) * (326 - (j === 1 ? 18 : 0)); dot(c, x - lx * 3, y - ly * 3, 11, '#4a0a14'); ball3(c, x, y, 10.5, '#e8c05c'); } }
  em((() => { const p = new Path2D(); p.arc(X, Y, 276, 0, TAU); return p; })(), '#d9a440', 11); em((() => { const p = new Path2D(); p.arc(X, Y, 256, 0, TAU); return p; })(), '#b37a24', 4, 3);
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + R0 * 2; em(M(a, 0, a, 'M20 0H226M70 0L112 40M70 0L112 -40M120 0L168 46M120 0L168 -46M172 0L204 32M172 0L204 -32'), '#e6b653', 17); em(M(a + Math.PI / 6, 116, a + Math.PI / 6, star(0, 0, 30, 4, 0.4, 0)), '#d9a440'); em(M(a + Math.PI / 6, 196, a + Math.PI / 6, leaf(40, 14)), '#c08a30'); }
  for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + R0 * 2; em(M(a, 0, a, 'M0 0C20 -26 60 -24 72 0C60 24 20 26 0 0Z'), '#f0cc70'); } dot(c, X - lx * 4, Y - ly * 4, 27, '#4a0a14'); ball3(c, X, Y, 26, '#e0303f');
  const gx = X + lx * 250, gy = Y + ly * 250; c.save(); c.beginPath(); c.arc(X, Y, 480, 0, TAU); c.clip(); dot(c, gx, gy, 420, rad(c, gx, gy, 420, [[0, 'rgba(255,250,225,0.42)'], [1, 'rgba(255,250,225,0)']])); c.restore();
  rng(4, 26, (r, i) => { const x = r() * 680, y = r() * H, k = Math.max(0, wave(t, 1 + (i % 3), r())); c.fillStyle = rgba('#f0cc70', k * 0.5); c.fill(new Path2D(star(x, y, 8 + 12 * k, 4, 0.25))); });
};
export const X0461EmbossedTin: React.FC = () => <Cv d={draw} />;
