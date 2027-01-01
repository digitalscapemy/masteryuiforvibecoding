import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Meja pelukis pelan dengan pembaris T dan jangka. Teknik: ilustrasi hangat bertekstur. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#5f7f63', '#4c6b52', '#39543f'); c.fillRect(0, 0, W, H); P(c, [[120, 60], [1330, 20], [1400, 1040], [60, 1080]].map((p) => [p[0] + 20, p[1] + 34]), al('#16261a', 0.45)); P(c, [[120, 60], [1330, 20], [1400, 1040], [60, 1080]], LG(c, 100, 50, 1350, 1050, '#d9a768', '#c08a4c', '#a06f38')); A(24, (i) => L(c, [[130 - i * 2.4, 80 + i * 43], [1332 + i * 2.9, 40 + i * 43]], al('#6b4319', 0.14), 4)); P(c, [[230, 120], [1230, 88], [1282, 960], [190, 1000]], '#fdf8ea'); P(c, [[230, 120], [1230, 88], [1282, 960], [190, 1000]], null, al('#a08a5a', 0.4), 3); for (const p of [[250, 138], [1212, 106], [1262, 944], [212, 982]]) { T(c, p[0], p[1], 0.7, 1, () => R(c, -38, -13, 76, 26, 3, al('#e9d49a', 0.85))); }
  const q = (u: number, v: number) => [lp(lp(230, 1230, u), lp(190, 1282, u), v), lp(lp(120, 88, u), lp(1000, 960, u), v)], ln = (a: Pt, b: Pt, k = al('#3a4f66', 0.7), w = 3.5) => L(c, [q(a[0], a[1]), q(b[0], b[1])], k, w), bx = (x: number, y: number, w: number, h: number, f?: string) => { const p = [q(x, y), q(x + w, y), q(x + w, y + h), q(x, y + h)]; P(c, p, f ?? null, al('#3a4f66', 0.7), 3.5); }; A(11, (i) => ln([i / 10, 0], [i / 10, 1], al('#7fa3c4', 0.18), 2)); A(9, (i) => ln([0, i / 8], [1, i / 8], al('#7fa3c4', 0.18), 2)); bx(0.08, 0.08, 0.84, 0.07); bx(0.08, 0.19, 0.5, 0.34, al('#e9a25a', 0.28)); bx(0.62, 0.19, 0.3, 0.34, al('#7fae8a', 0.3)); A(3, (i) => bx(0.08 + i * 0.29, 0.58, 0.26, 0.3, i === 1 ? al('#7fa3c4', 0.28) : undefined)); ln([0.08, 0.19], [0.58, 0.53], al('#3a4f66', 0.3)); ln([0.58, 0.19], [0.08, 0.53], al('#3a4f66', 0.3));
  const v0 = kf(t, [[0, 0.56], [0.3, 0.56], [0.5, 0.9], [0.8, 0.9], [0.98, 0.56]]), a0 = q(-0.07, v0), a1 = q(1.07, v0 - 0.004), n = [a1[0] - a0[0], a1[1] - a0[1]], l = Math.hypot(n[0], n[1]), ro = Math.atan2(n[1], n[0]); T(c, a0[0], a0[1], ro, 1, () => { R(c, 10, 16, l, 54, 6, al('#3a2810', 0.28)); R(c, 0, 0, l, 50, 5, LG(c, 0, 0, 0, 50, '#f0cf96', '#d9ac66')); R(c, 0, 0, l, 9, 3, al('#ffffff', 0.45)); A(66, (i) => L(c, [[40 + i * 16.5, 3], [40 + i * 16.5, i % 5 ? 13 : 20]], al('#5a3a14', 0.7), 2)); R(c, -22, -110, 46, 270, 8, LG(c, -22, 0, 24, 0, '#b0773c', '#8a5626')); C(c, 1, 25, 7, '#e9d9b0'); });
  const cp = q(0.33, 0.36), th = TAU * t * 1 - 1.2, R0 = 165, pn = [cp[0] + Math.cos(th) * R0, cp[1] + Math.sin(th) * R0 * 0.97], hd = [lp(cp[0], pn[0], 0.5) + 90, lp(cp[1], pn[1], 0.5) - 250]; A(60, (i) => { const u = i / 60, an = th - u * TAU * 0.92; c.beginPath(); c.ellipse(cp[0], cp[1], R0, R0 * 0.97, 0, an - 0.1, an); c.strokeStyle = al('#c9503a', (1 - u) * 0.9); c.lineWidth = 5; c.stroke(); }); [[cp, 6], [pn, 6]].forEach((e) => { const z = e[0] as Pt; L(c, [[z[0] + 20, z[1] + 20], [hd[0] + 130, hd[1] + 190]], al('#3a2810', 0.2), 14); }); const leg = (z: Pt, k: string, tip: string) => { const m = [lp(z[0], hd[0], 0.22), lp(z[1], hd[1], 0.22)]; L(c, [m, hd], '#6f7a86', 17); L(c, [m, hd], '#c9d2db', 9); L(c, [z, m], k, 9); C(c, z[0], z[1], 4, tip); }; leg(cp, '#8a94a0', '#3a4048'); leg(pn, '#3a3f46', '#c9503a'); C(c, hd[0], hd[1], 22, LG(c, hd[0] - 16, hd[1] - 18, hd[0] + 16, hd[1] + 18, '#f2f5f8', '#7d8894')); L(c, [[hd[0], hd[1] - 18], [hd[0] + 6, hd[1] - 62]], '#8a94a0', 13);
  P(c, [[1480, 620], [1800, 940], [1480, 940]].map((p) => [p[0] + 12, p[1] + 20]), al('#16261a', 0.4)); c.beginPath(); c.moveTo(1480, 620); c.lineTo(1800, 940); c.lineTo(1480, 940); c.closePath(); c.moveTo(1530, 742); c.lineTo(1530, 890); c.lineTo(1678, 890); c.closePath(); c.fillStyle = al('#f2c35a', 0.85); c.fill('evenodd'); P(c, [[1480, 620], [1800, 940], [1480, 940]], null, al('#ffffff', 0.5), 3); EL(c, 1650 + 10, 300 + 14, 92, 92, al('#16261a', 0.4)); C(c, 1650, 300, 90, '#fbf6ea'); C(c, 1650, 300, 74, LG(c, 1600, 240, 1700, 360, '#7a4a24', '#4f2c12')); EL(c, 1630, 280, 26, 10, al('#ffffff', 0.2), null, 0, -0.5); AR(c, 1742, 300, 32, -1.3, 1.3, '#fbf6ea', 16); A(3, (i) => { const u = fr(t * 2 + i / 3); SM(c, A(5, (k) => [1630 + i * 18 + 16 * Math.sin(k * 1.3 + u * 6), 250 - k * 30 - u * 40]), false, null, al('#ffffff', 0.16 * Math.sin(Math.PI * u)), 9); });
  P(c, [[700 + 50 * sn(t), -20], [1100 + 50 * sn(t), -20], [500 + 50 * sn(t), 1100], [60 + 50 * sn(t), 1100]], al('#fff0b8', 0.13)); P(c, [[1220 + 50 * sn(t), -20], [1500 + 50 * sn(t), -20], [900 + 50 * sn(t), 1100], [620 + 50 * sn(t), 1100]], al('#fff0b8', 0.13)); GR(c, 0.09);
};

export const U0095DraftingTable: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
