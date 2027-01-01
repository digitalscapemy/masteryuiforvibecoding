import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Reka bentuk panel tolok atas pelan, jarum dan dimensi bergerak. Teknik: blueprint. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#1f5fb0', '#17498f', '#0f3468'); c.fillRect(0, 0, W, H); A(97, (i) => L(c, [[i * 20, 0], [i * 20, H]], al('#ffffff', i % 5 ? 0.05 : 0.12), 1.4)); A(55, (i) => L(c, [[0, i * 20], [W, i * 20]], al('#ffffff', i % 5 ? 0.05 : 0.12), 1.4)); const w9 = al('#ffffff', 0.92), w5 = al('#ffffff', 0.5), Y = '#ffdf4d'; R(c, 90, 130, 1180, 800, 50, al('#ffffff', 0.04), w9, 5); R(c, 110, 150, 1140, 760, 38, null, w5, 2.5); [[140, 180], [1220, 180], [140, 880], [1220, 880]].forEach(([x, y]) => { C(c, x, y, 13, null, w5, 3); L(c, [[x - 9, y], [x + 9, y]], w5, 2); L(c, [[x, y - 9], [x, y + 9]], w5, 2); });
  const gg = (x: number, y: number, r: number, v: number, n: number) => { C(c, x, y, r, al('#ffffff', 0.05), w9, 4.5); C(c, x, y, r * 0.9, null, w5, 2); c.setLineDash([16, 7, 4, 7]); L(c, [[x - r * 1.16, y], [x + r * 1.16, y]], w5, 2); L(c, [[x, y - r * 1.16], [x, y + r * 1.16]], w5, 2); c.setLineDash([]); const a0 = Math.PI * 0.78, a1 = Math.PI * 2.22; A(n + 1, (i) => { const a = lp(a0, a1, i / n), m = i % 5 === 0; L(c, [[x + Math.cos(a) * r * 0.86, y + Math.sin(a) * r * 0.86], [x + Math.cos(a) * r * (m ? 0.73 : 0.79), y + Math.sin(a) * r * (m ? 0.73 : 0.79)]], w9, m ? 4 : 2.2); }); const a = lp(a0, a1, v); AR(c, x, y, r * 0.64, a0, a, al(Y, 0.85), r * 0.05); AR(c, x, y, r * 0.64, a0, a1, w5, 2); T(c, x, y, a, 1, () => P(c, [[-r * 0.16, 0], [0, -r * 0.05], [r * 0.7, 0], [0, r * 0.05]], al('#17498f', 0.9), Y, 4)); C(c, x, y, r * 0.11, '#17498f', w9, 4); C(c, x, y, r * 0.03, Y); R(c, x - r * 0.24, y + r * 0.42, r * 0.48, r * 0.15, 6, null, w5, 2.5); R(c, x - r * 0.18, y + r * 0.475, r * 0.36 * (0.3 + 0.7 * v), r * 0.04, 3, Y); };
  const v0 = kf(t, [[0, 0.16], [0.2, 0.66], [0.27, 0.58], [0.5, 0.94], [0.6, 0.86], [0.93, 0.16]]), v1 = 0.5 + 0.36 * sn(t, 1, 0.3), v2 = 0.5 + 0.3 * sn(t, 2, 0.1); gg(480, 470, 260, v0, 40); gg(970, 350, 148, v1, 25); gg(970, 690, 148, v2, 25); A(3, (i) => { const x = 250 + i * 160, y = 826; R(c, x - 56, y - 9, 112, 18, 9, null, w9, 3); const k = x - 46 + 92 * os(t, 1 + (i % 2), i * 0.23); C(c, k, y, 17, '#17498f', Y, 4); });
  const dm = (x0: number, x1: number, y: number, k: string) => { L(c, [[x0, y], [x1, y]], k, 3); for (const [x, d] of [[x0, 1], [x1, -1]]) P(c, [[x, y], [x + d * 20, y - 8], [x + d * 20, y + 8]], k); }; dm(220, 740, 80, w9); L(c, [[220, 60], [220, 470]], al('#ffffff', 0.3), 2); L(c, [[740, 60], [740, 470]], al('#ffffff', 0.3), 2); const ax = lp(Math.PI * 0.78, Math.PI * 2.22, v0), e = [480 + Math.cos(ax) * 182, 470 + Math.sin(ax) * 182]; AR(c, 480, 470, 305, Math.PI * 0.78, ax, al(Y, 0.9), 3.5); const el = [[1400, 260], [1400, 480], [1400, 700]], sc = [e, [970 + Math.cos(lp(Math.PI * 0.78, Math.PI * 2.22, v1)) * 104, 350 + Math.sin(lp(Math.PI * 0.78, Math.PI * 2.22, v1)) * 104], [970 + Math.cos(lp(Math.PI * 0.78, Math.PI * 2.22, v2)) * 104, 690 + Math.sin(lp(Math.PI * 0.78, Math.PI * 2.22, v2)) * 104]]; sc.forEach((s, i) => { L(c, [s, [1320, el[i][1]], el[i]], al(Y, 0.55), 2.5); C(c, s[0], s[1], 9, null, Y, 3.5); C(c, el[i][0] + 24, el[i][1], 24, '#17498f', w9, 3); A(i + 1, (k) => C(c, el[i][0] + 24 + (k - i / 2) * 11, el[i][1], 4, Y)); R(c, el[i][0] + 70, el[i][1] - 20, 260 - i * 30, 14, 7, w9); R(c, el[i][0] + 70, el[i][1] + 8, 170, 9, 4, w5); });
  R(c, 1400, 850, 430, 150, 0, null, w5, 2.5); L(c, [[1400, 900], [1830, 900]], w5, 2.5); L(c, [[1620, 900], [1620, 1000]], w5, 2.5); R(c, 1424, 868, 170, 13, 6, w9); R(c, 1424, 930, 130, 10, 5, w5); R(c, 1424, 958, 90, 10, 5, w5); R(c, 1644, 930, 150, 10, 5, w5); R(c, 1644, 958, 110, 10, 5, w5); GR(c, 0.06);
};

export const U0150GaugeBlueprint: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
