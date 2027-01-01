import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dendrit dakwat bercabang dari titisan: cabang menjalar keluar dan pudar. Teknik: dakwat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
/** Potongan laluan dari pecahan a ke b. */
const PT = (p: number[][], a: number, b: number) => { const o: number[][] = [], d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), all = d.reduce((x, y) => x + y, 0); let s = 0; for (let i = 0; i < d.length; i++) { const u = (Math.max(0, a) * all - s) / d[i], v = (Math.min(1, b) * all - s) / d[i]; if (v > 0 && u < 1) { const f = (k: number) => [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; if (!o.length) o.push(f(Math.max(0, u))); o.push(f(Math.min(1, v))); } s += d[i]; } return o; };
type Br = {p: number[][]; d: number; w: number};
const mk = (s: number): Br[] => { const r = mulberry32(s), o: Br[] = []; const go = (x: number, y: number, a: number, l: number, d: number, w: number, n: number) => { if (n === 0 || l < 9) return; const p = [[x, y]]; const k = 5; for (let i = 0; i < k; i++) { a += (r() - 0.5) * 0.5; x += Math.cos(a) * l / k; y += Math.sin(a) * l / k; p.push([x, y]); } o.push({p, d, w}); const m = r() < 0.3 ? 3 : 2; for (let i = 0; i < m; i++) go(x, y, a + (i - (m - 1) / 2) * (0.75 + r() * 0.5), l * (0.66 + r() * 0.26), d + l, w * 0.72, n - 1); }; for (let i = 0; i < 9; i++) go(0, 0, (i / 9) * TAU + r() * 0.3, 92 + r() * 46, 0, 17, 7); return o; };
const TR = [mk(3), mk(8), mk(23)];

const draw = (c: Ctx, t: number) => {
  BG(c, '#f4ecdb', '#ebe0c9'); for (let i = 0; i < 90; i++) E(c, (i * 733) % W, (i * 419) % H, 40 + (i * 31) % 90, 3, (i * 1.7) % 3, '#cdbb9820');
  const SP = [[720, 560, 1.32, 0, 0], [1430, 330, 0.74, 1, 1 / 3], [1500, 860, 0.62, 2, 2 / 3]];
  SP.forEach(([x, y, s, k, ph]) => { const u = fr(t + ph), g = sm(u / 0.62) * 560, f = 1 - sm((u - 0.72) / 0.26), red = k === 1; if (u < 0.04) return;
    c.globalAlpha = f; G(c, x, y, 480 * s * sm(u / 0.6), red ? '#d9442b' : '#2a2c36', 0.26);
    T(c, x, y, 0, s, () => { for (const b of TR[k]) { const q = cl((g - b.d) / 95); if (q <= 0) continue; const p = PT(b.p, 0, q); if (p.length < 2) continue; L(c, p, red ? '#d9442b33' : '#20222b26', b.w * 2.8 * q); L(c, p, red ? '#c8351f' : '#15161c', Math.max(1.3, b.w * q)); if (q < 1) C(c, p[p.length - 1][0], p[p.length - 1][1], b.w * 0.75 + 1.5, red ? '#c8351f' : '#15161c'); } S(c, A(18, (i) => { const a = (i / 18) * TAU, r = 44 * sm(u * 12) * (1 + 0.1 * Math.sin(i * 5)); return [Math.cos(a) * r, Math.sin(a) * r]; }), red ? '#c8351f' : '#15161c'); }); c.globalAlpha = 1; });
  GR(c, 0.08);
};

export const Z0022FractalInk: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
