import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pilihan radio sebagai cincin orbit, titik melompat antara planet. Teknik: ilustrasi angkasa bertekstur. */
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
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(14), SS = A(170, () => [r0() * W, r0() * H, 1 + r0() * 3.5, r0()]), SP = A(420, () => [r0() * TAU, Math.sqrt(r0()), r0()]);
const PL = [[330, 700, 92, '#ff9b54', '#c2452d'], [700, 640, 118, '#f7dfb0', '#c58a52'], [1100, 690, 84, '#7fd6c8', '#2b6f86'], [1500, 610, 130, '#e88bb0', '#7a3a86']] as [number, number, number, string, string][];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W * 0.6, H, '#1a0f3a', '#35195e', '#5b2a6e'); c.fillRect(0, 0, W, H); GL(c, 1400, 1050, 1000, '#ff7a5c', 0.35); GL(c, 250, 120, 600, '#4b57c9', 0.35);
  SS.forEach((s) => C(c, s[0], s[1], s[2] * (0.6 + 0.6 * os(t, 2, s[3])), al('#fff1d8', 0.35 + 0.6 * s[3])));
  P(c, [[0, 1000], ...A(49, (i) => [i * 40, 985 + Math.sin(i * 0.21) * 26 + Math.sin(i * 0.6) * 8]), [W, H], [0, H]], '#1a0d33'); SP.slice(0, 200).forEach((s) => C(c, (s[0] / TAU) * W, 1000 + s[1] * 80, 1 + s[2] * 3, al('#ff9b72', 0.25)));
  const n = 4, tt = fr(t) * n, i0 = Math.floor(tt), u = sm(tt - i0, 0.45, 0.95), a = PL[i0], b = PL[(i0 + 1) % n], back = i0 === 3;
  PL.forEach((p, i) => {
    const sel = i === i0 ? 1 - sm(u, 0, 0.4) : i === (i0 + 1) % n ? sm(u, 0.8, 1) : 0, y = p[1] + 10 * sn(t, 1, i * 0.25), r = p[2] * (1 + 0.05 * sel);
    if (sel > 0) GL(c, p[0], y, r * 2.6, '#ffe28a', 0.5 * sel);
    C(c, p[0], y, r, LG(c, p[0] - r * 0.7, y - r * 0.8, p[0] + r * 0.7, y + r * 0.8, p[3], p[4]));
    CP(c, () => c.arc(p[0], y, r, 0, TAU), () => { A(4, (k) => EL(c, p[0], y - r * 0.6 + k * r * 0.42, r * 1.2, r * (0.07 + 0.05 * (k % 2)), al(k % 2 ? '#ffffff' : p[4], 0.25), null, 0, -0.18)); SP.forEach((s) => { const q = s[1] * r, x = p[0] + Math.cos(s[0]) * q, yy = y + Math.sin(s[0]) * q; if ((x - p[0]) + (yy - y) > -r * 0.2 * s[2]) C(c, x, yy, 1 + s[2] * 2.6, al('#1a0d33', 0.3)); }); });
    EL(c, p[0], y, r * 1.55, r * 1.55, null, mx('#a58bd6', '#ffe28a', sel), 9); AR(c, p[0], y, r * 1.55, -2.4 + t * TAU, -1.5 + t * TAU, al('#ffffff', 0.6), 9);
    R(c, p[0] - 78, y + r * 1.55 + 44, 156, 16, 8, mx('#7a5ea8', '#ffe28a', sel)); R(c, p[0] - 48, y + r * 1.55 + 74, 96, 11, 5, al('#a58bd6', 0.5));
  });
  const hp = Math.sin(Math.PI * u), x = lp(a[0], b[0], u), y = lp(a[1] + 10 * sn(t, 1, i0 * 0.25), b[1] + 10 * sn(t, 1, ((i0 + 1) % n) * 0.25), u) - hp * (back ? 430 : 300);
  A(12, (k) => { const v = sm(tt - i0 - k * 0.012, 0.45, 0.95), h2 = Math.sin(Math.PI * v); C(c, lp(a[0], b[0], v), lp(a[1], b[1], v) - h2 * (back ? 430 : 300), 34 - k * 2.5, al('#ffd76a', 0.16)); });
  C(c, x, y, 44, '#1a0d33'); C(c, x, y, 36, RG(c, x - 10, y - 12, 50, '#fffbe6', '#ffd24f', '#ff9a2e')); GR(c, 0.1);
};

export const U0010RadioPlanets: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
