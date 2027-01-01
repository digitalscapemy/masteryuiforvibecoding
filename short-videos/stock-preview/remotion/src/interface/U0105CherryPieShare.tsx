import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pai ceri dipotong nisbah carta pai, sepotong ditarik keluar. Teknik: ilustrasi hangat bertekstur. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(28), CH = A(190, () => { const a = r0() * TAU, r = Math.sqrt(r0()) * 290; return [Math.cos(a) * r, Math.sin(a) * r, 19 + r0() * 9, r0()]; });
const draw = (c: Ctx, t: number) => {
  BG(c, '#f7efe2'); for (let i = 0; i < 17; i++) R(c, i * 120, 0, 60, H, 0, al('#5b8fc9', 0.42)); for (let i = 0; i < 10; i++) R(c, 0, i * 120, W, 60, 0, al('#5b8fc9', 0.42)); c.fillStyle = LG(c, 0, 0, W, H, al('#fff3d8', 0.3), al('#3a2a50', 0.18)); c.fillRect(0, 0, W, H); const X = 700, Y = 550, o = kf(t, [[0.08, 0], [0.32, 1], [0.62, 1], [0.88, 0]]), a0 = -0.95, a1 = 0.12, m = (a0 + a1) / 2;
  SE(c, X + 26, Y + 44, 480, 470, 0.5, '#2a1c3a'); C(c, X, Y, 420, LG(c, X - 300, Y - 320, X + 300, Y + 320, '#e8ecef', '#9fa9b3')); C(c, X, Y, 400, LG(c, X - 300, Y - 300, X + 300, Y + 300, '#aab4bd', '#dfe4e8')); C(c, X, Y, 372, '#c9d0d6');
  const pie = (dx: number, dy: number, b0: number, b1: number) => { const x = X + dx, y = Y + dy, full = b1 - b0 > 4; WD(c, x + 12 + o * 12, y + 20 + o * 14, 0, 366, b0, b1, al('#3a1c0a', 0.35)); WD(c, x, y, 0, 366, b0, b1, '#a8632a'); WD(c, x, y - 12, 0, 366, b0, b1, '#d9964a'); CP(c, () => { c.moveTo(x, y - 12); c.arc(x, y - 12, 366, b0, b1); c.closePath(); }, () => { const yy = y - 12; C(c, x, yy, 322, '#8f1420'); CH.forEach((q) => { C(c, x + q[0] + 3, yy + q[1] + 5, q[2], '#5f0a14'); C(c, x + q[0], yy + q[1], q[2], q[3] > 0.5 ? '#c41f2e' : '#a81624'); C(c, x + q[0] - 6, yy + q[1] - 7, q[2] * 0.26, al('#ffffff', 0.55)); }); for (const d of [0, 1]) for (let i = -3; i <= 3; i++) { const p = i * 96; T(c, x, yy, d ? 0.35 : 0.35 + Math.PI / 2, 1, () => { R(c, -330, p - 22 + 7, 660, 46, 6, al('#4a0a10', 0.45)); R(c, -330, p - 24, 660, 46, 8, LG(c, 0, p - 24, 0, p + 22, '#f6cf8a', '#e0a558', '#b8752f')); A(9, (k) => L(c, [[-300 + k * 76, p - 14], [-280 + k * 76, p + 8]], al('#a8632a', 0.35), 4)); }); } A(40, (k) => { const a = (k / 40) * TAU, rx = x + Math.cos(a) * 340, ry = yy + Math.sin(a) * 340; T(c, rx, ry, a + Math.PI / 2, 1, () => { EL(c, 2, 4, 30, 24, al('#6b3a12', 0.4)); EL(c, 0, 0, 30, 24, LG(c, 0, -24, 0, 24, '#f9d898', '#e3a95c', '#c07f38')); L(c, [[-12, -12], [-12, 12]], al('#a8632a', 0.4), 4); }); }); }); if (!full || o > 0.02) for (const a of [b0, b1]) { const e = [x + Math.cos(a) * 360, y - 12 + Math.sin(a) * 360]; L(c, [[x, y - 12], e], al('#5f0a14', 0.55 * o), 5); } };
  pie(0, 0, a1 + 0.012, a0 + TAU - 0.012); pie(Math.cos(m) * 190 * o, Math.sin(m) * 190 * o, a0, a1);
  A(5, (i) => { const u = fr(t * 2 + i / 5), x = X - 190 + i * 96; SM(c, A(7, (k) => [x + 26 * Math.sin(k * 0.9 + u * 7 + i), Y - 60 - k * 42 - u * 110]), false, null, al('#ffffff', 0.3 * Math.sin(Math.PI * u)), 24); }); A(3, (i) => { const y = 690 + i * 74; C(c, 1394, y, 20, ['#c41f2e', '#e0a558', '#5b8fc9'][i]); R(c, 1436, y - 10, [330, 220, 280][i], 20, 10, '#ffffff'); }); GR(c, 0.09);
};

export const U0105CherryPieShare: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
