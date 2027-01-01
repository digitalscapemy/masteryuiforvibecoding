import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Otak kertas berlipat: faset kertas mengembang kempis. Teknik: origami. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mx = (a: number, b: number, u: number) => a + (b - a) * u;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: number[][], f?: Paint, s?: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const E = (c: Ctx, x: number, y: number, a: number, b: number, k: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), k, 0, TAU); FS(c, f, s, w); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.08) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const X3 = (p: number[], a: number, b = 0) => { const x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; };
const BO = (() => { const r = mulberry32(9), R0 = [[0, 1, 5], [0.34, 0.8, 11], [0.68, 0.52, 15], [1, 0, 21]]; const rings: number[][][] = []; const edge = (a: number) => { let q = 30; for (; q < 480; q += 3) { const x = Math.cos(a) * q, y = Math.sin(a) * q; if (!(Math.hypot((x + 10) / 400, (y + 30) / (y > -30 ? 220 : 290)) < 1 || Math.hypot((x - 230) / 150, (y - 160) / 95) < 1)) break; } return q; }; for (const [f, h, n] of R0) rings.push(A(f ? n : 1, (i) => { const a = (i / n) * TAU + f * 2 + (r() - 0.5) * 0.12, e = f ? edge(a) * f * (f < 1 ? 0.92 + r() * 0.16 : 1) : 0; return [Math.cos(a) * e, Math.sin(a) * e - (f ? 0 : 10), h * 150, a]; })); const tr: number[][][] = []; for (let k = 0; k < 3; k++) { const a = rings[k], b = rings[k + 1]; let i = 0, j = 0; const A1 = (q: number[][], m: number) => (q.length === 1 ? -9 : q[m % q.length][3] + Math.floor(m / q.length) * TAU); if (a.length === 1) { b.forEach((_, m) => tr.push([a[0], b[m], b[(m + 1) % b.length], [k]])); continue; } const base = b[0][3]; let st = 0; while (A1(a, st) > base + 0.3) st--; while (A1(a, st + 1) <= base) st++; i = st < 0 ? st + a.length : st; const off = A1(a, i) > base + Math.PI ? -TAU : 0; let ca = 0; while (ca < a.length || j < b.length) { const na = ca < a.length ? A1(a, i + 1) + off : 1e9, nb = j < b.length ? A1(b, j + 1) : 1e9; if (na < nb) { tr.push([a[i % a.length], a[(i + 1) % a.length], b[j % b.length], [k]]); i++; ca++; } else { tr.push([a[i % a.length], b[j % b.length], b[(j + 1) % b.length], [k]]); j++; } } } return tr; })();

const draw = (c: Ctx, t: number) => {
  BG(c, '#ffb52e', '#ff9a24'); G(c, 500, 200, 1000, '#ffd67a', 0.8); const X = 690, Y = 545, o = os(t, 1), rt = 0.3 * wave(t, 1), hs = mx(0.35, 1.5, o); const pj = (q: number[], i = 0) => { const z = q[2] * hs * (1 + 0.22 * Math.sin(q[3] * 5 + 1)) + (q[2] < 1 ? 0 : 0), s = 1 + 0.06 * (1 - o), p = X3([q[0] * s, q[1] * s, z], rt, 0.12); void i; return [X + p[0], Y + p[1], p[2]]; }; E(c, X + 40, Y + 380, 390, 40, 0, '#c9660a55'); P(c, BO.filter((b) => b[3][0] === 2).map((b) => pj(b[1])).map((p) => [p[0] + 34, p[1] + 44]), '#c9660a44');
  for (const b of [...BO].sort((p, q) => q[3][0] - p[3][0])) { const [p, q, r] = b.slice(0, 3).map((z) => pj(z)), ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = r[0] - p[0], vy = r[1] - p[1], vz = r[2] - p[2]; let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; const l = Math.hypot(...n) || 1; n = n.map((v) => (v / l) * (n[2] < 0 ? -1 : 1)); const li = cl(0.5 + (-0.62 * n[0] - 0.7 * n[1]) * 0.95 + (n[2] - 0.8) * 0.5); const alt = Math.round(b[1][0] + b[2][1]) % 3 === 0; P(c, [p, q, r], alt ? M('#e8862a', '#fff0b0', li) : M('#c9b8a0', '#ffffff', li), '#fffdf6', 3.5); L(c, [[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], r], '#00000010', 3); }
  const st = [[60, 150], [30, 318], [104, 306], [134, 150]].map((q) => pj([q[0], q[1], 30, 0])); P(c, [st[0], st[1], st[2]], '#f2ece0', '#fffdf6', 3); P(c, [st[0], st[2], st[3]], '#d8ccb8', '#fffdf6', 3); for (let i = 0; i < 9; i++) { const u = fr(t + i * 0.618), x = 1180 + (i * 191) % 640, y = 1000 - u * 900; T(c, x + 30 * Math.sin(u * 7 + i), y, u * 5 + i, Math.sin(u * Math.PI) * 1.1, () => { P(c, [[0, -24], [22, 14], [0, 6]], '#ffffff'); P(c, [[0, -24], [-22, 14], [0, 6]], '#ffe6b0'); }); } GR(c, 0.06);
};

export const Z0084FoldedCortex: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
