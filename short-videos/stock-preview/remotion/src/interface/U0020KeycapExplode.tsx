import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Suis kekunci mekanikal terurai lalu bercantum. Teknik: exploded view. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];

const q0 = IS(0, 0, 150);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#f3f6fa', '#dfe7f0', '#c5d2e0'); c.fillRect(0, 0, W, H); GL(c, 700, 300, 900, '#ffffff', 0.9);
  const e = kf(t, [[0.04, 0], [0.3, 1], [0.62, 1], [0.86, 0]]), pr = 0.2 * kf(t, [[0.88, 0], [0.915, 1], [0.95, 0]]), q = (x: number, y: number, z = 0) => { const p = q0(x, y, z); return [660 + p[0], 800 + p[1]]; }, sp = (z: number, k: number) => z + e * k;
  const s = q(0, 0, -0.5); SE(c, s[0], s[1] + 20, 330, 150, 0.42, '#3b4f6b');
  const bx = (r: number, z: number, h: number, a: string, b: string, d: string, tp = r) => { P(c, [q(-tp, tp, z + h), q(tp, tp, z + h), q(r, r, z), q(-r, r, z)], b); P(c, [q(tp, -tp, z + h), q(tp, tp, z + h), q(r, r, z), q(r, -r, z)], d); P(c, [q(-tp, -tp, z + h), q(tp, -tp, z + h), q(tp, tp, z + h), q(-tp, tp, z + h)], a); P(c, [q(-tp, -tp, z + h), q(tp, -tp, z + h), q(tp, tp, z + h), q(-tp, tp, z + h)], null, al('#ffffff', 0.5), 2.5); };
  const z0 = -0.55, zs = sp(-0.1, 0.55), zt = sp(0.05, 1.35), zh = sp(0.1, 1.95), zk = sp(0.62 - pr, 2.75);
  const g = (a: number, b: number) => { if (e > 0.05) { c.setLineDash([10, 12]); L(c, [q(0, 0, a), q(0, 0, b)], al('#48617f', 0.5 * e), 3); c.setLineDash([]); } };
  for (const k of [-0.3, 0.3]) L(c, [q(k, 0.2, z0), q(k, 0.2, z0 - 0.35)], '#c07a45', 11); bx(0.86, z0, 0.16, '#3d4c63', '#28344a', '#31405a'); bx(0.72, z0 + 0.16, 0.38, '#4a5b75', '#2f3d55', '#3a4a64', 0.68); P(c, [q(-0.4, -0.4, z0 + 0.54), q(0.4, -0.4, z0 + 0.54), q(0.4, 0.4, z0 + 0.54), q(-0.4, 0.4, z0 + 0.54)], '#1d2739'); { const o = q(0, 0, z0 + 0.54); EL(c, o[0], o[1], 40, 23, '#c9d3e2'); } 
  g(z0 + 0.55, zs); const sh = 0.5 + 0.35 * e; for (let i = 0; i <= 96; i++) { if (i === 96) break; const a = (i / 12) * TAU, b = ((i + 1) / 12) * TAU, z = zs + (i / 96) * sh, z2 = zs + ((i + 1) / 96) * sh, p = q(Math.cos(a) * 0.2, Math.sin(a) * 0.2, z), p2 = q(Math.cos(b) * 0.2, Math.sin(b) * 0.2, z2), fr0 = Math.sin(a) + Math.cos(a) > 0; L(c, [p, p2], fr0 ? '#e3a36b' : '#8a4f26', 11); if (fr0) L(c, [[p[0], p[1] - 3], [p2[0], p2[1] - 3]], al('#fff0dc', 0.7), 3); }
  g(zs + sh, zt); bx(0.36, zt, 0.3, '#39c3c0', '#168583', '#209f9d'); bx(0.16, zt + 0.3, 0.3, '#5fdcd8', '#1b908e', '#27adaa'); P(c, [q(-0.04, -0.15, zt + 0.6), q(0.04, -0.15, zt + 0.6), q(0.04, 0.15, zt + 0.6), q(-0.04, 0.15, zt + 0.6)], '#0d5f5d'); P(c, [q(-0.15, -0.04, zt + 0.6), q(0.15, -0.04, zt + 0.6), q(0.15, 0.04, zt + 0.6), q(-0.15, 0.04, zt + 0.6)], '#0d5f5d');
  g(zt + 0.6, zh); OP(c, 0.86, () => bx(0.76, zh, 0.42, '#e8f2fb', '#a9bfd4', '#c3d5e6', 0.6)); P(c, [q(-0.24, -0.24, zh + 0.42), q(0.24, -0.24, zh + 0.42), q(0.24, 0.24, zh + 0.42), q(-0.24, 0.24, zh + 0.42)], al('#5c7691', 0.85));
  g(zh + 0.42, zk); bx(1, zk, 0.62, '#ffffff', '#c6cfdb', '#dde4ec', 0.72); { const p = [q(-0.55, -0.55, zk + 0.61), q(0.55, -0.55, zk + 0.61), q(0.55, 0.55, zk + 0.61), q(-0.55, 0.55, zk + 0.61)]; SM(c, p.flatMap((v, i) => [v, [lp(v[0], p[(i + 1) % 4][0], 0.5), lp(v[1], p[(i + 1) % 4][1], 0.5)]]), true, LG(c, p[3][0], p[0][1], p[1][0], p[2][1], '#e6ecf3', '#ffffff')); const o = q(0, 0.28, zk + 0.62); EL(c, o[0], o[1], 26, 13, '#39c3c0'); }
  [[zk + 0.3, 250], [zh + 0.2, 210], [zt + 0.2, 180], [zs + 0.3, 150], [z0 + 0.2, 200]].forEach(([z, w], i) => { const p = q(0.75, -0.75, z), u = sm(e, 0.45 + i * 0.07, 0.75 + i * 0.05); OP(c, u, () => { C(c, p[0] + 40, p[1], 7, '#48617f'); L(c, [[p[0] + 40, p[1]], [p[0] + 40 + 170 * u, p[1]]], '#48617f', 3); R(c, p[0] + 230, p[1] - 10, w, 20, 10, '#8fa5bd'); R(c, p[0] + 230, p[1] + 22, w * 0.6, 12, 6, '#bccbda'); }); });
  GR(c, 0.03);
};

export const U0020KeycapExplode: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
