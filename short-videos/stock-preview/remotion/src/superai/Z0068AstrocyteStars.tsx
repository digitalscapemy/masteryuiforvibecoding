import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sel glia berbentuk bintang: lengan bercahaya berdenyut bergilir. Teknik: mikroskop pendarfluor. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const S = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { const n = p.length, m = (i: number) => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; c.beginPath(); c.moveTo(m(0)[0], m(0)[1]); for (let i = 1; i <= n; i++) { const q = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], q[0], q[1]); } c.closePath(); FS(c, f, s, w); };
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
const rp = mulberry32(23), AC = A(15, (i) => { const x = 130 + (i % 5) * 300 + (Math.floor(i / 5) % 2) * 140 + (rp() - 0.5) * 120, y = 150 + Math.floor(i / 5) * 370 + (rp() - 0.5) * 140; const br: {p: number[][]; w: number}[] = []; const go = (x0: number, y0: number, a: number, l: number, w: number, n: number) => { const p = [[x0, y0]]; for (let j = 0; j < 5; j++) { a += (rp() - 0.5) * 0.5; x0 += (Math.cos(a) * l) / 5; y0 += (Math.sin(a) * l) / 5; p.push([x0, y0]); } br.push({p, w}); if (n) for (const s of [-1, 1]) go(x0, y0, a + s * (0.35 + rp() * 0.4), l * (0.5 + rp() * 0.3), w * 0.6, n - 1); }; const m = 7 + Math.floor(rp() * 4); for (let k = 0; k < m; k++) go(0, 0, (k / m) * TAU + rp() * 0.3, 78 + rp() * 42, 10, 3); return {x, y, br, s: 0.8 + rp() * 0.5, r: rp()}; }), NU = A(70, () => [rp() * W, rp() * H, 13 + rp() * 15, rp() * 3, rp()]);

const draw = (c: Ctx, t: number) => {
  BG(c, '#020509'); for (const n of NU) { G(c, n[0], n[1], n[2] * 2.3, '#2a4cff', 0.4); E(c, n[0], n[1], n[2], n[2] * 0.72, n[3], RG(c, n[0], n[1], n[2], '#8fa8ff', '#3a55e8', '#16206a')); } for (let i = 0; i < 9; i++) { c.beginPath(); for (let x = -20; x <= W + 20; x += 60) c.lineTo(x, 60 + i * 130 + Math.sin(x * 0.004 + i * 2.2) * 70); c.strokeStyle = '#ff3a4a22'; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#ff5a5a44'; c.lineWidth = 2; c.stroke(); for (let k = 0; k < 5; k++) { const x = fr(t + k / 5 + i * 0.13) * 2000 - 40; C(c, x, 60 + i * 130 + Math.sin(x * 0.004 + i * 2.2) * 70, 3.5, '#ff8f8f'); } }
  for (const a of AC) { const g = Math.pow(os(t, 1, a.x / 2600 + a.y / 3000 + a.r * 0.1), 3), k = M('#0f6a3a', '#b8ffcf', g); G(c, a.x, a.y, 260 * a.s, '#2fe07a', 0.14 + 0.4 * g); T(c, a.x, a.y, a.r * 6 + 0.04 * wave(t, 1, a.r), a.s, () => { c.globalAlpha = 0.28; for (const b of a.br) L(c, b.p, '#2fe07a', b.w * 2.4); c.globalAlpha = 1; for (const b of a.br) L(c, b.p, k, b.w * (0.7 + 0.3 * g)); S(c, A(12, (i) => { const h = (i / 12) * TAU, r = i % 2 ? 19 : 29; return [Math.cos(h) * r, Math.sin(h) * r]; }), k); C(c, 0, 0, 13, '#3a55e8', '#aebcff', 2); }); }
  const v = c.createRadialGradient(960, 540, 480, 960, 540, 1150); v.addColorStop(0, '#00000000'); v.addColorStop(1, '#000000dd'); c.fillStyle = v; c.fillRect(0, 0, W, H); R(c, 1640, 1010, 180, 8, 0, '#ffffffbb'); GR(c, 0.05);
};

export const Z0068AstrocyteStars: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
