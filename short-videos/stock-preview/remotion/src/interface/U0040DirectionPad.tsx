import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pad arah silang ditekan empat arah. Teknik: risograph. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const HT = (c: Ctx, x: number, y: number, w: number, h: number, s: number, k: Paint, g: (u: number, v: number) => number) => { c.beginPath(); for (let j = 0; j * s * 0.866 < h; j++) for (let i = 0; i * s < w; i++) { const a = x + i * s + (j % 2 ? s / 2 : 0), b = y + j * s * 0.866, r = g((a - x) / w, (b - y) / h) * s * 0.56; if (r > 0.4) { c.moveTo(a + r, b); c.arc(a, b, r, 0, TAU); } } c.fillStyle = k; c.fill(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f6efe0'); const s = fr(t + 0.1) * 4, d = Math.floor(s), p = sm(s - d, 0.15, 0.35) * (1 - sm(s - d, 0.6, 0.8)), q = IS(1230, 470, 128), B = '#2356c9', K = '#ff4f8b';
  HT(c, 0, 0, W, H, 20, al(K, 0.55), (u, v) => cl((1 - u) * 0.5 + v * 0.5 - 0.55, 0, 0.6)); C(c, 520, 300, 210, al('#ffb3c9', 0.9)); HT(c, 310, 90, 420, 420, 17, B, (u, v) => (Math.hypot(u - 0.5, v - 0.5) < 0.5 ? cl(v * 0.9 - 0.2) : 0));
  const dv = [[0, -1], [1, 0], [0, 1], [-1, 0]], tilt = (x: number, y: number) => (dv[d][0] * x + dv[d][1] * y) * 0.13 * p, z = (x: number, y: number, h: number) => q(x, y, h - tilt(x, y)), pl = [[-0.7, -2.1], [0.7, -2.1], [0.7, -0.7], [2.1, -0.7], [2.1, 0.7], [0.7, 0.7], [0.7, 2.1], [-0.7, 2.1], [-0.7, 0.7], [-2.1, 0.7], [-2.1, -0.7], [-0.7, -0.7]];
  const bs = (h: number, r: number) => A(48, (i) => { const a = (i / 48) * TAU, e = 1 / (Math.abs(Math.cos(a)) ** 5 + Math.abs(Math.sin(a)) ** 5) ** 0.2; return q(Math.cos(a) * r * e, Math.sin(a) * r * e, h); });
  const ly = (ox: number, oy: number, f: () => void) => T(c, ox, oy, 0, 1, f);
  ly(0, 60, () => P(c, bs(-0.9, 3.15), al(B, 0.25))); ly(-9, 7, () => { P(c, [...bs(-0.6, 3)], '#ff9dbd'); P(c, bs(0, 3), '#ffc3d6'); }); P(c, bs(-0.6, 3), null, B, 7); P(c, bs(0, 3), '#ffc3d6', B, 7); CP(c, () => bs(0, 3).forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))), () => HT(c, 700, 20, 1100, 900, 15, al(K, 0.85), (u, v) => cl((u + v) * 0.55 - 0.35, 0, 0.75)));
  P(c, pl.map((v) => q(v[0] + 0.3, v[1] + 0.34, 0)), al(B, 0.5));
  const H0 = 0.62; pl.map((v, i) => [v, pl[(i + 1) % 12]]).sort((a, b) => a[0][0] + a[0][1] + a[1][0] + a[1][1] - b[0][0] - b[0][1] - b[1][0] - b[1][1]).forEach(([a, b]) => { const nx = b[1] - a[1], ny = a[0] - b[0]; if (nx + ny > 0.01) P(c, [q(a[0], a[1], 0), q(b[0], b[1], 0), z(b[0], b[1], H0), z(a[0], a[1], H0)], nx > 0 ? '#16378c' : '#1d48ae', '#16378c', 3); });
  const top = pl.map((v) => z(v[0], v[1], H0)); ly(-8, 6, () => P(c, top, K)); P(c, top, B); CP(c, () => top.forEach((v, i) => (i ? c.lineTo(v[0], v[1]) : c.moveTo(v[0], v[1]))), () => HT(c, 800, 80, 900, 700, 14, '#5f8bf0', (u, v) => cl(1.05 - (u + v) * 0.9, 0, 0.85)));
  dv.forEach((v, i) => { const on = i === d ? p : 0, n = [-v[1], v[0]], f = 1.72, b = 1.18, w = 0.34, tr = [[v[0] * f, v[1] * f], [v[0] * b + n[0] * w, v[1] * b + n[1] * w], [v[0] * b - n[0] * w, v[1] * b - n[1] * w]].map((e) => z(e[0], e[1], H0)); P(c, tr.map((e) => [e[0] - 6, e[1] + 4]), al(K, 0.8)); P(c, tr, mx('#f6efe0', '#ffe14a', on)); if (on > 0) A(3, (k) => { const o = 2.5 + k * 0.42 + on * 0.2, e = [[v[0] * o + n[0] * (0.5 + k * 0.16), v[1] * o + n[1] * (0.5 + k * 0.16)], [v[0] * (o + 0.28), v[1] * (o + 0.28)], [v[0] * o - n[0] * (0.5 + k * 0.16), v[1] * o - n[1] * (0.5 + k * 0.16)]].map((g) => q(g[0], g[1], 0.1)); SM(c, e, false, null, al(K, on * (1 - k * 0.25)), 14); }); });
  const o = z(0, 0, H0); EL(c, o[0] - 5, o[1] + 4, 52, 30, K); EL(c, o[0], o[1], 52, 30, '#16378c'); GR(c, 0.16);
};

export const U0040DirectionPad: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
