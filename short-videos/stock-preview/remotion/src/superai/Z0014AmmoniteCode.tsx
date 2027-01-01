import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Fosil amonit dengan ruang bertitik data: ruang menyala berpilin dari pusat. Teknik: stipple titik. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const r9 = mulberry32(66), K = Math.log(2.35) / TAU, RA = (a: number) => 470 * Math.exp(K * (a - 5.2 * TAU)), NS = 74;
const DOTS = (() => { const o: number[][] = []; for (let i = 0; i < 15000; i++) { const a = (1.2 + Math.pow(r9(), 0.45) * 4) * TAU, v = r9(), ro = RA(a), ri = RA(a - TAU), q = (a / TAU) * 15, rib = 0.5 + 0.5 * Math.cos(q * TAU + v * 2.4), sh = Math.pow(Math.abs(v - 0.45) * 2, 1.7) * 0.75 + rib * 0.45 + 0.25 * (Math.cos(a - 0.8) > 0 ? Math.cos(a - 0.8) : 0); if (r9() < sh) o.push([Math.cos(a) * mx(ri, ro, v), Math.sin(a) * mx(ri, ro, v), 0.9 + r9() * 1.9 * Math.min(1, ro / 200), a]); } return o; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#e9dcc2', '#dcc9a6'); const X = 1180, Y = 560; G(c, X, Y, 900, '#f8efd9', 0.8);
  for (let i = 0; i < 26; i++) L(c, A(24, (j) => [j * 86, i * 44 + Math.sin(j * 0.45 + i * 1.3) * 15]), '#b89a6b2b', 3);
  c.fillStyle = '#6b4f2c33'; c.beginPath(); c.ellipse(X + 26, Y + 40, 470, 440, 0, 0, TAU); c.fill();
  const sp = (o: number) => A(240, (i) => { const a = (1 + (i / 239) * 4.2) * TAU; return [X + Math.cos(a) * RA(a) * o, Y + Math.sin(a) * RA(a) * o]; });
  const out = A(90, (i) => { const a = (4.2 + i / 89) * TAU; return [X + Math.cos(a) * RA(a), Y + Math.sin(a) * RA(a)]; }); P(c, out, RG(c, X - 120, Y - 140, 620, '#fdf5e2', '#efdfbd', '#cdb384'));
  for (let i = 8; i < NS; i++) { const a = (i / 15) * TAU, b = ((i + 1) / 15) * TAU; if (a < 1.1 * TAU || b > 5.2 * TAU) continue; const g = Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - i / 24))), 5); if (g < 0.02) continue; const q = [...A(7, (k) => { const h = mx(a, b, k / 6); return [X + Math.cos(h) * RA(h) * 0.97, Y + Math.sin(h) * RA(h) * 0.97]; }), ...A(7, (k) => { const h = mx(b, a, k / 6); return [X + Math.cos(h) * RA(h - TAU) * 1.02, Y + Math.sin(h) * RA(h - TAU) * 1.02]; })]; P(c, q, `rgba(30,110,200,${g * 0.72})`); }
  for (const d of DOTS) { const g = Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - Math.floor((d[3] / TAU) * 15) / 24))), 5); C(c, X + d[0], Y + d[1], d[2], g > 0.35 ? '#f4fbff' : '#2c2118'); }
  L(c, sp(1), '#2c2118', 7); for (let i = 16; i < NS + 5; i++) { const a = (i / 15) * TAU; if (a > 5.2 * TAU) break; L(c, A(9, (k) => { const v = k / 8, r = mx(RA(a - TAU), RA(a), v), h = a + 0.13 * Math.sin(v * Math.PI) ; return [X + Math.cos(h) * r, Y + Math.sin(h) * r]; }), '#2c2118aa', 1.2 + RA(a) / 150); }
  for (let i = 0; i < 34; i++) { const a = i * 2.4, d = 500 + (i * 53) % 330; C(c, X + Math.cos(a) * d * 1.2, Y + Math.sin(a) * d, 2 + (i % 4), '#2c211855'); } GR(c, 0.09);
};

export const Z0014AmmoniteCode: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
