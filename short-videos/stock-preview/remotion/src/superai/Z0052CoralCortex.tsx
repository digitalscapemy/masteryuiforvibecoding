import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Batu karang otak dengan ikan kecil: ikan berkeliling, cahaya air. Teknik: gouache. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const Q = (c: Ctx, d: string, f?: Paint, s?: Paint, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const BC = (() => { const o: number[][][] = []; for (let k = 0; k < 15; k++) { const q: number[][] = []; const f = 3 + (k % 4); for (let i = 0; i <= 80; i++) { const u = i / 80, la = 0.06 + k * 0.1, a = (u - 0.5) * 3.3, w = Math.sin(u * 30 * (0.6 + f * 0.1) + k * 2) * 0.045, h = Math.min(1.5, la + w); q.push([Math.sin(a) * Math.cos(h), -Math.sin(h)]); } o.push(q); } return o; })();
const fish = (c: Ctx, x: number, y: number, s: number, d: number, p: number, k: string, k2: string) => T(c, x, y, 0, s * d, () => { const w = 12 * Math.sin(p * TAU); Q(c, `M-44 0L-82 ${-26 + w}L-72 ${w * 0.6}L-82 ${26 + w}Z`, k2); Q(c, 'M-52 0C-30 -40 30 -42 58 0C30 42 -30 40 -52 0Z', k); Q(c, 'M-4 -33C4 -14 4 14 -4 33L14 31C22 12 22 -12 14 -31Z', k2); Q(c, `M-14 -31C-6 -52 16 -50 24 -28Z`, k2); C(c, 36, -7, 6.5, '#ffffff'); C(c, 37, -7, 3.6, '#1b2a33'); }, s);

const draw = (c: Ctx, t: number) => {
  BG(c, '#5fd0d6', '#2a9bb8', '#145a86'); for (let i = 0; i < 7; i++) { const x = 200 + i * 260, s = 60 * wave(t, 1, i * 0.17); c.fillStyle = LG(c, 0, 0, 0, 950, '#eafff03a', '#eafff000'); c.beginPath(); c.moveTo(x, -10); c.lineTo(x + 90, -10); c.lineTo(x + 20 + s, 1000); c.lineTo(x - 230 + s, 1000); c.fill(); }
  for (let i = 0; i < 30; i++) { const u = fr(t + i * 0.618); E(c, (i * 181) % W, 1080 - u * 1100, 9, 5, 0, `rgba(230,255,250,${0.35 * Math.sin(u * Math.PI)})`); }
  S(c, [[-200, 850], [300, 760], [800, 810], [1300, 780], [1700, 700], [2200, 780], [2200, 1400], [-200, 1400]], '#2479a0'); S(c, [[-200, 930], [300, 880], [900, 900], [1500, 860], [2200, 890], [2200, 1400], [-200, 1400]], '#e6d3a0'); for (let i = 0; i < 90; i++) E(c, (i * 173) % W, 930 + (i * 37) % 150, 7 + (i % 4) * 4, 3, 0, i % 2 ? '#cbb67f' : '#f6e8c0');
  const fan = (x: number, y: number, s: number, k: string, p: number) => { const go = (x0: number, y0: number, a: number, l: number, w: number, n: number) => { const e = [x0 + Math.cos(a) * l, y0 + Math.sin(a) * l]; L(c, [[x0, y0], e], k, w); if (n) for (const d of [-0.42, 0.06, 0.46]) go(e[0], e[1], a + d + 0.05 * wave(t, 1, p + n * 0.06), l * 0.73, w * 0.68, n - 1); }; go(x, y, -Math.PI / 2, 92 * s, 19 * s, 4); }; fan(180, 940, 1.1, '#c8447a', 0); fan(1740, 920, 1.25, '#e8743c', 0.3);
  for (const [x, y, r] of [[1480, 960, 0.5], [420, 980, 0.42]]) for (let i = 0; i < 9; i++) { const a = -Math.PI + (i + 0.5) * 0.349, h = 190 * r + (i % 3) * 30; R(c, x + Math.cos(a) * 150 * r - 20, y - h, 40, h + 20, 20, LG(c, 0, y - h, 0, y, '#f6b84a', '#c97a2e')); E(c, x + Math.cos(a) * 150 * r, y - h + 12, 15, 9, 0, '#7a4215'); }
  const X = 900, Y = 960, RX = 400, RY = 400; E(c, X, Y + 6, RX * 1.06, 46, 0, '#8d7a4a77'); c.save(); c.beginPath(); c.ellipse(X, Y, RX, RY, 0, Math.PI, TAU); c.closePath(); c.fillStyle = RG(c, X - 120, Y - 300, 620, '#ffd0a8', '#f48d74', '#b8455a', '#6a2448'); c.fill(); c.clip(); BC.forEach((q, k) => { const p = q.map((z) => [X + z[0] * RX * 0.99, Y + z[1] * RY]); L(c, p, '#8c2f4e', 17); L(c, p.map((z) => [z[0] - 2, z[1] - 9]), '#ffc9a6', 7); const g = A(81, (i) => p[i]); for (let i = 0; i < 80; i += 1) { const w = Math.pow(Math.max(0, Math.cos(TAU * (t * 2 - i / 80 - k * 0.07))), 18); if (w > 0.05) L(c, [g[i], g[i + 1]], `rgba(255,244,190,${w * 0.85})`, 8); } }); for (let i = 0; i < 12; i++) { const a = i * 0.9 + 0.5 * wave(t, 1, i * 0.1); E(c, X + Math.cos(a * 2.3) * 270, Y - 250 + Math.sin(a * 1.7) * 130, 70, 8, a, '#ffffff1e'); } c.restore();
  for (let i = 0; i < 17; i++) { const u = fr(t * (i % 3 ? 1 : 2) + i * 0.618), a = u * TAU, r = 1 + (i % 4) * 0.14, x = X + Math.cos(a) * 640 * r, y = 560 + Math.sin(a) * 120 * r + (i % 5) * 46 - 90 + 12 * wave(t, 4, i * 0.2); if (Math.sin(a) < -0.0 && y > 640 && Math.abs(x - X) < 360) continue; fish(c, x, y, (0.55 + 0.35 * (0.5 + 0.5 * Math.sin(a))) * (i % 3 ? 1 : 0.8), Math.sin(a) > 0 ? -1 : 1, t * 16 + i * 0.3, i % 3 ? '#ffd23f' : '#3a5fd0', i % 3 ? '#f08a24' : '#ffe066'); } GR(c, 0.1);
};

export const Z0052CoralCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
