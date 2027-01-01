import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Otak dikait benang tebal: jarum mengait, barisan bertambah. Teknik: kait benang. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const inB = (x: number, y: number) => { const a = Math.hypot((x + 0.06) / 1.02, (y + 0.05) / (y > 0 ? 0.62 : 0.8)) < 1, b = Math.hypot((x - 0.58) / 0.36, (y - 0.58) / 0.26) < 1, s = Math.abs(x - 0.22) < 0.1 && y > 0.3 && y < 0.95; return a || b || s; };

const draw = (c: Ctx, t: number) => {
  BG(c, '#efe6da', '#ded0bf'); G(c, 500, 250, 1000, '#ffffff', 0.7); R(c, 0, 920, W, 200, 0, '#c9ab8b'); L(c, [[0, 920], [W, 920]], '#b08f6c', 6);
  const X = 760, Y = 500, SX = 430, SY = 400, sw = 26, sh = 22, nR = 33.5, top0 = Y - SY * 0.9, g = 0.14 + 0.86 * (t < 0.5 ? sm(t * 2) : sm((1 - t) * 2)), rows = g * nR, rk = Math.floor(rows); E(c, X + 40, 930, 430, 30, 0, '#8a6a4a55');
  const st = (x: number, y: number, k: string, s = 1) => { for (const d of [-1, 1]) { c.save(); c.translate(x + d * 6.4 * s, y); c.rotate(d * -0.48); E(c, 0, 0, 6.6 * s, 14.5 * s, 0, k); E(c, -1.5, -3, 2.2 * s, 9 * s, 0, '#ffffff3a'); L(c, [[-4, 6], [3, 9]], '#00000018', 1.5); c.restore(); } };
  const ry = (r: number) => Y + SY * 0.95 - r * sh; for (let r = 0; r <= rk && r < nR; r++) for (let i = 0; i < 34; i++) { const x = X - SX - 10 + i * sw, u = (x - X) / SX, v = (ry(r) - Y) / SY; if (!inB(u, v)) continue; const pop = r === rk ? sm((rows - rk) * 34 - i + 1) : 1; if (pop <= 0) continue; const gy = Math.sin(u * 9 + Math.sin(v * 7) * 1.8) * Math.sin(v * 10 - Math.cos(u * 6)), e = inB(u + 0.07, v) && inB(u - 0.07, v) && inB(u, v + 0.06) && inB(u, v - 0.06); const k = !e ? '#8f8a90' : u > 0.3 && v > 0.33 ? '#8fb0a6' : Math.abs(gy) < 0.16 ? '#c7506e' : gy > 0 ? '#f2a0b4' : '#eb8aa2'; st(x, ry(r), M('#ffffff', k, 0.9), pop); } void top0;
  const nx = X + 70 * Math.sin(rows * 0.75), ny = Math.max(150, ry(Math.min(nR, rows)) + 6), wg = 0.1 * wave(t, 24); for (const d of [-1, 1]) T(c, nx + d * 10, ny, d * (0.62 + wg * d), 1, () => { L(c, [[0, 18], [0, -330]], '#8a5c34', 18); L(c, [[-3, 14], [-3, -326]], '#d9a066', 8); C(c, 0, -338, 21, '#f0b93e', '#c98f22', 4); });
  const yb = (x: number, y: number, r: number, k: string, k2: string, a: number) => { E(c, x + 10, y + r * 0.96, r * 1.05, 18, 0, '#7a5a3a55'); C(c, x, y, r, RG(c, x - r * 0.3, y - r * 0.4, r * 1.5, k, k, k2)); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); for (let j = 0; j < 3; j++) T(c, x, y, a + j * 1.05, 1, () => { for (let i = -6; i < 7; i++) { c.beginPath(); c.ellipse(0, i * r * 0.16, r * 1.05, r * 0.34, 0, 0.3, 2.8); c.strokeStyle = j === 1 ? k2 + 'aa' : '#ffffff3a'; c.lineWidth = 4; c.stroke(); } }); c.restore(); }; c.beginPath(); c.moveTo(nx, ny); c.bezierCurveTo(nx + 180, ny + 160 + 20 * wave(t, 2), 1260, 700, 1390, 860); c.strokeStyle = '#eb8aa2'; c.lineWidth = 8; c.stroke(); yb(1400, 838, 92, '#f2a0b4', '#c7506e', TAU * 2 * t); yb(1570, 866, 66, '#f0b93e', '#b87d18', 0.4); yb(230, 862, 70, '#a9a4ab', '#6e6a72', 1); GR(c, 0.1);
};

export const Z0063KnitCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
