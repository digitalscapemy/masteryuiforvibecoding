import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta lolipop gula-gula, lingkaran gula berputar. Teknik: ilustrasi manis berkilat. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#bdeee2', '#ffe3ee', '#ffc9de'); A(5, (i) => { const x = fr(t + i * 0.23) * 2500 - 300, y = 120 + (i * 97) % 220; [[0, 0, 56], [62, -24, 70], [134, 0, 54], [66, 16, 60]].forEach((q) => C(c, x + q[0], y + q[1], q[2], al('#ffffff', 0.65))); }); SM(c, [[-50, 1200], [-50, 890], [380, 830], [900, 900], [1450, 830], [1980, 890], [1980, 1200]], true, '#ff9fc4'); SM(c, [[-50, 1200], [-50, 940], [500, 900], [1100, 950], [1700, 900], [1980, 930], [1980, 1200]], true, '#ffc2da'); A(70, (i) => { const x = (i * 167) % 1920, y = 950 + (i * 61) % 120; T(c, x, y, i, 1, () => R(c, -11, -4, 22, 8, 4, ['#ffffff', '#ff6f9f', '#7fd6c4', '#ffd35a', '#a98af0'][i % 5])); });
  const KP = [['#ff5a8f', '#ffffff'], ['#3fc9ae', '#ffffff'], ['#ffb52e', '#fff6d6'], ['#8f6cf0', '#f0e8ff'], ['#ff7a5c', '#ffe6dc'], ['#3fa6f0', '#e6f5ff'], ['#ff5a8f', '#ffd0e2']]; KP.forEach(([a, b], i) => { const x = 260 + i * 212, v = 0.5 + 0.34 * sn(t, 1, i * 0.16) + 0.16 * sn(t, 2, i * 0.29), r = [92, 78, 100, 74, 88, 96, 76][i], y = 760 - v * 420, sw = 0.012 * sn(t, 2, i * 0.2); SE(c, x + 10, 938, 84, 17, 0.35, '#a8386a'); T(c, x, 935, sw, 1, () => { const Y = y - 935; R(c, -10 + 5, Y, 20, -Y, 8, al('#a8386a', 0.18)); R(c, -11, Y, 22, -Y, 10, LG(c, -11, 0, 11, 0, '#ffffff', '#f4e4ec', '#d9bccb')); for (let q = 0; q < -Y / 46; q++) L(c, [[-10, -q * 46 - 6], [10, -q * 46 - 28]], al(a, 0.65), 9); C(c, 9, Y + 14, r, al('#a8386a', 0.22)); C(c, 0, Y, r, b); CP(c, () => c.arc(0, Y, r, 0, TAU), () => { T(c, 0, Y, TAU * t * (i % 2 ? -2 : 2), 1, () => { for (let m = 0; m < 6; m++) { const p0 = A(19, (q) => { const u = q / 18, an = (m / 6) * TAU + u * 2.5; return [Math.cos(an) * u * (r + 3), Math.sin(an) * u * (r + 3)]; }), p1 = A(19, (q) => { const u = 1 - q / 18, an = (m / 6) * TAU + u * 2.5 + TAU / 12; return [Math.cos(an) * u * (r + 3), Math.sin(an) * u * (r + 3)]; }); P(c, [...p0, ...p1], a); } }); c.fillStyle = RG(c, -r * 0.3, Y - r * 0.35, r * 1.5, al('#ffffff', 0.3), al('#ffffff', 0), al(mx(a, '#3a0020', 0.5), 0.38)); c.fillRect(-r, Y - r, r * 2, r * 2); }); EL(c, -r * 0.38, Y - r * 0.5, r * 0.3, r * 0.14, al('#ffffff', 0.85), null, 0, -0.6); AR(c, 0, Y, r - 8, 0.4, 1.4, al('#ffffff', 0.45), 6); T(c, 0, Y + r + 20, 0, 1, () => { PA(c, 'M0 0L-38-20V20Z', a); PA(c, 'M0 0L38-20V20Z', a); C(c, 0, 0, 9, mx(a, '#3a0020', 0.25)); }); }); }); GR(c, 0.05);
};

export const U0139LollipopChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
