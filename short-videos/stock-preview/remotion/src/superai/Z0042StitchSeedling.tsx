import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

/** Empat peringkat anak benih disulam: benang menjahit tunas berikutnya. Teknik: sulaman. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const fr = (x: number) => ((x % 1) + 1) % 1;
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
/** Potongan laluan dari pecahan a ke b. */
const PT = (p: number[][], a: number, b: number) => { const o: number[][] = [], d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), all = d.reduce((x, y) => x + y, 0); let s = 0; for (let i = 0; i < d.length; i++) { const u = (Math.max(0, a) * all - s) / d[i], v = (Math.min(1, b) * all - s) / d[i]; if (v > 0 && u < 1) { const f = (k: number) => [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; if (!o.length) o.push(f(Math.max(0, u))); o.push(f(Math.min(1, v))); } s += d[i]; } return o; };
const ST4: {x: number; d: [number[][], string, number][]}[] = (() => { const bz = (p: number[][], n = 20) => A(n + 1, (i) => { const u = i / n, v = 1 - u; return [v * v * v * p[0][0] + 3 * v * v * u * p[1][0] + 3 * v * u * u * p[2][0] + u * u * u * p[3][0], v * v * v * p[0][1] + 3 * v * v * u * p[1][1] + 3 * v * u * u * p[2][1] + u * u * u * p[3][1]]; }), leaf = (x: number, y: number, a: number, l: number, w: number): number[][][] => A(9, (i) => { const u = (i + 1) / 10, h = Math.sin(u * Math.PI) * w, px = x + Math.cos(a) * l * u, py = y + Math.sin(a) * l * u; return [[px, py], [px + Math.cos(a - 0.9) * h, py + Math.sin(a - 0.9) * h]]; }).concat(A(9, (i) => { const u = (i + 1) / 10, h = Math.sin(u * Math.PI) * w, px = x + Math.cos(a) * l * u, py = y + Math.sin(a) * l * u; return [[px, py], [px + Math.cos(a + 0.9) * h, py + Math.sin(a + 0.9) * h]]; })); const hs = [0, 120, 250, 400]; return [360, 760, 1160, 1560].map((x, s) => { const d: [number[][], string, number][] = []; for (let i = 0; i < 9; i++) d.push([[[x - 34 + i * 8.5, 800 - 20 * Math.sin((i / 8) * Math.PI) - 4], [x - 34 + i * 8.5, 800 + 20 * Math.sin((i / 8) * Math.PI) + 4]], '#a8643a', 8]); for (const q of s ? A(3 + s, (i) => (i - (2 + s) / 2) * 30) : [0]) d.push([bz([[x, 815], [x + q * 0.3, 850], [x + q, 860], [x + q * 1.7, 880 + s * 18 - Math.abs(q) * 0.3]], 7), '#c98a5a', 5]); if (s) d.push([bz([[x, 780], [x + 12, 780 - hs[s] * 0.4], [x - 12, 780 - hs[s] * 0.7], [x, 780 - hs[s]]], 8 + s * 4), '#3f8a4a', 9]); const lv = s === 1 ? [[0, 1]] : s === 2 ? [[0, 1], [0.5, 0.8]] : s === 3 ? [[0.3, 0.9], [0.6, 1], [0.85, 0.8]] : []; for (const [f, k] of lv) for (const e of [-1, 1]) for (const g of leaf(x, 780 - hs[s] * (f || (s === 1 ? 1 : 1)) + (f ? 0 : 0), -Math.PI / 2 + e * 1, 118 * k, 34 * k)) d.push([g, e < 0 ? '#5aa84f' : '#82c25e', 7]); if (s === 3) for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; d.push([[[x + Math.cos(a) * 14, 372 + Math.sin(a) * 14], [x + Math.cos(a) * 56, 372 + Math.sin(a) * 56]], i % 2 ? '#d8402f' : '#f07a5a', 10]); } return {x, d}; }); })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#efe5d0'); for (let i = 0; i < 320; i++) { c.fillStyle = i % 2 ? '#d9ccb033' : '#fffaf033'; c.fillRect(i * 6, 0, 3, H); } for (let i = 0; i < 180; i++) { c.fillStyle = i % 2 ? '#cbbd9e33' : '#fffaf033'; c.fillRect(0, i * 6, W, 3); } G(c, 700, 200, 1000, '#ffffff', 0.35);
  const sti = (p: number[][], k: string, w: number) => { L(c, p.map((q) => [q[0] + 2, q[1] + 5]), '#6b573355', w); L(c, p, k, w); L(c, p.map((q) => [q[0] - 1, q[1] - w * 0.22]), '#ffffff55', w * 0.28); };
  for (const y of [70, 1010]) for (let i = 0; i < 48; i++) { const x = 20 + i * 40; sti([[x, y + 12], [x + 20, y - 12]], i % 4 < 2 ? '#d8402f' : '#3f8a4a', 7); sti([[x + 20, y - 12], [x + 40, y + 12]], i % 4 < 2 ? '#d8402f' : '#3f8a4a', 7); } for (let i = 0; i < 60; i++) sti([[i * 32 + 6, 806], [i * 32 + 24, 806]], '#9a7a4e', 6);
  const all = ST4.flatMap((s) => s.d), n = all.length, u = fr(t + 0.3), g = u < 0.72 ? sm(u / 0.72) * n * 1 : n * (1 - sm((u - 0.84) / 0.15)), gi = Math.floor(g);
  all.forEach(([p, k, w], i) => { if (i > gi) return; const q = i === gi ? g - gi : 1; if (p.length === 2) sti(q < 1 ? PT(p, 0, Math.max(0.05, q)) : p, k, w); else for (let j = 0; j < p.length - 1; j++) if (j / (p.length - 1) < q) sti([p[j], [mx(p[j][0], p[j + 1][0], 0.86), mx(p[j][1], p[j + 1][1], 0.86)]], k, w); });
  const cu = all[Math.min(n - 1, gi)][0], f = g - gi, nx = DP(cu, f), lag = Math.sin(f * Math.PI), e = [nx[0] + 30 + 26 * lag, nx[1] - 24 - 34 * lag]; c.beginPath(); c.moveTo(nx[0], nx[1]); c.quadraticCurveTo(nx[0] + 130, nx[1] + 60, e[0] + 120, e[1] - 96); c.strokeStyle = all[Math.min(n - 1, gi)][1]; c.lineWidth = 5; c.stroke(); L(c, [[e[0] + 6, e[1] + 12], [e[0] + 126, e[1] - 84]], '#6b573344', 10); L(c, [e, [e[0] + 120, e[1] - 96]], '#8a929c', 10); L(c, [[e[0] + 2, e[1] - 4], [e[0] + 116, e[1] - 96]], '#f4f7fa', 4); L(c, [[e[0] + 102, e[1] - 81], [e[0] + 114, e[1] - 91]], '#3c434c', 4);
};

export const Z0042StitchSeedling: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
