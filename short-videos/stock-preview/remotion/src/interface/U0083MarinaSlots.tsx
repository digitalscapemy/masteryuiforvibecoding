import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Bot kecil masuk petak jeti seperti kad dalam grid. Teknik: flat vector. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const boat = (c: Ctx, x: number, y: number, a: number, k: string, v: number) => { T(c, x + 12, y + 16, a, 1, () => PA(c, 'M0-84C34-50 36 10 28 74H-28C-36 10-34-50 0-84Z', al('#0a3f66', 0.35))); T(c, x, y, a, 1, () => { PA(c, 'M0-84C34-50 36 10 28 74H-28C-36 10-34-50 0-84Z', '#ffffff'); PA(c, 'M0-68C25-42 27 8 21 64H-21C-27 8-25-42 0-68Z', k); if (v % 2) { R(c, -15, -20, 30, 44, 9, '#ffffff'); R(c, -11, -16, 22, 15, 5, '#5b93b8'); R(c, -15, 34, 30, 18, 4, mx(k, '#000000', 0.25)); } else { PA(c, 'M-2-52L44 20L-2 28Z', '#fffaf0'); L(c, [[-2, -54], [-2, 30]], '#8a6a44', 5); R(c, -13, 36, 26, 18, 4, '#e0c69a'); } }); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#4fb8dc', '#2f97c8', '#1f7bb0'); c.fillRect(0, 0, W, H); A(46, (i) => { const x = (i * 263) % 1920 + 16 * sn(t, 1, i * 0.13), y = (i * 167) % 1080; SM(c, [[x, y], [x + 26, y - 7], [x + 52, y], [x + 78, y - 7]], false, null, al('#ffffff', 0.16 + 0.14 * sn(t, 2, i * 0.21)), 4); });
  const wd = (x: number, y: number, w: number, h: number) => { R(c, x + 10, y + 14, w, h, 4, al('#0a3f66', 0.35)); R(c, x, y, w, h, 4, '#e3c698'); const v = w > h, n = Math.floor((v ? w : h) / 20); A(n, (i) => L(c, v ? [[x + i * 20 + 10, y + 2], [x + i * 20 + 10, y + h - 2]] : [[x + 2, y + i * 20 + 10], [x + w - 2, y + i * 20 + 10]], al('#9a7444', 0.45), 2.5)); }; wd(110, 500, 1040, 62); for (let i = 0; i < 7; i++) { wd(150 + i * 155, 300, 26, 205); wd(150 + i * 155, 558, 26, 205); } wd(-30, 500, 150, 62);
  const KB = ['#e8503f', '#2f6fc4', '#f2b53a', '#2fa58a', '#e8503f', '#7a5bc4', '#2f6fc4', '#f2b53a', '#2fa58a'], FX = [[0, 1], [1, 1], [3, 1], [4, 1], [0, -1], [2, -1], [4, -1], [5, -1]]; FX.forEach((f, i) => boat(c, 240.5 + f[0] * 155 + 2 * sn(t, 1, i * 0.1), f[1] > 0 ? 665 + 4 * sn(t, 2, i * 0.17) : 398 + 4 * sn(t, 2, i * 0.17), f[1] > 0 ? 0 : Math.PI, KB[i], i));
  const mv = (ph: number, k: string, v: number, tx: number, dn: number) => { const u = fr(t + ph), P0: Pt[] = [[2050, 540 + dn * 420], [1500, 540 + dn * 430], [tx + 260, 540 + dn * 440], [tx, 540 + dn * 430], [tx, 540 + dn * 300], [tx, 540 + dn * 134]], ps = u < 0.42 ? sm(u, 0, 0.42) * 0.999 : u < 0.58 ? 0.999 : (1 - sm(u, 0.58, 0.98)) * 0.999, at = (q: number) => { const f = q * 5, i = Math.min(4, Math.floor(f)), w = f - i, g = (j: number) => P0[Math.max(0, Math.min(5, j))], cr = (a: number, b: number, e: number, d: number) => 0.5 * (2 * b + (e - a) * w + (2 * a - 5 * b + 4 * e - d) * w * w + (3 * b - a - 3 * e + d) * w ** 3); return [cr(g(i - 1)[0], g(i)[0], g(i + 1)[0], g(i + 2)[0]), cr(g(i - 1)[1], g(i)[1], g(i + 1)[1], g(i + 2)[1])]; }, p = at(ps), q = at(Math.min(0.999, ps + 0.01)), z = at(Math.max(0, ps - 0.01)), a = Math.atan2(q[1] - z[1], q[0] - z[0]) + Math.PI / 2, sp = Math.abs(Math.cos(Math.PI * (u < 0.42 ? cl(u / 0.42) - 0.5 : u > 0.58 ? cl((u - 0.58) / 0.4) - 0.5 : 0.5))); const bk = u > 0.58 ? -1 : 1; A(8, (i) => { const e = at(cl(ps - bk * (0.02 + i * 0.022), 0, 0.999)); C(c, e[0], e[1], 16 + i * 6, null, al('#ffffff', 0.5 * sp * (1 - i / 8)), 5); }); boat(c, p[0], p[1], a, k, v); }; mv(0, '#ff7a4d', 1, 240.5 + 2 * 155, 1); mv(0.5, '#8a5bd0', 0, 240.5 + 1 * 155, -1);
  A(5, (i) => { const x = 1480 + (i % 3) * 130, y = 420 + Math.floor(i / 3) * 190 + 5 * sn(t, 1, i * 0.2); C(c, x + 5, y + 7, 15, al('#0a3f66', 0.3)); C(c, x, y, 15, i % 2 ? '#ffffff' : '#ff6b4a'); C(c, x, y, 6, i % 2 ? '#ff6b4a' : '#ffffff'); }); GR(c, 0.04);
};

export const U0083MarinaSlots: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
