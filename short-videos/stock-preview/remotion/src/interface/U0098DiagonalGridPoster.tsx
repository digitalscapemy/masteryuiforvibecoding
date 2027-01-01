import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Grid pepenjuru berani, palang dan bulatan beralih. Teknik: konstruktivis geometri. */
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));

const draw = (c: Ctx, t: number) => {
  BG(c, '#efe5d0'); T(c, 1180, 500, -0.6, 1, () => { A(15, (i) => L(c, [[-1500, -840 + i * 120], [1500, -840 + i * 120]], al('#1a1816', 0.12), 3)); A(26, (i) => L(c, [[-1500 + i * 120, -1000], [-1500 + i * 120, 1000]], al('#1a1816', 0.08), 3)); const br = (x: number, y: number, w: number, h: number, k: string) => { R(c, x + 12, y + 16, w, h, 0, al('#1a1816', 0.2)); R(c, x, y, w, h, 0, k); }, m = (a: number[][]) => kf(t, a);
    br(m([[0, -780], [0.25, -420], [0.55, -660], [0.85, -780]]), -360, 900, 120, '#1a1816'); br(m([[0.05, -60], [0.3, -540], [0.6, 120], [0.9, -60]]), -240, 720, 120, '#c8261d'); br(m([[0, -540], [0.28, -180], [0.58, -780], [0.88, -540]]), 0, 1020, 60, '#1a1816'); br(m([[0.08, 120], [0.35, -300], [0.65, 360], [0.95, 120]]), 60, 480, 180, '#b9ab8d'); br(m([[0, -900], [0.33, -540], [0.66, -1020], [0.92, -900]]), 240, 840, 120, '#c8261d'); A(5, (i) => br(-180 + i * 60 + m([[0, 0], [0.4, 240], [0.75, -120]]), 360, 30, 300 - i * 48, '#1a1816')); const cx = m([[0.02, 360], [0.32, -360], [0.62, 240], [0.92, 360]]), r = 160; C(c, cx + 12, -120 + 16, r, al('#1a1816', 0.2)); C(c, cx, -120, r, '#efe5d0'); C(c, cx, -120, r, null, '#1a1816', 14); WD(c, cx, -120, 0, r - 7, cx / r, cx / r + Math.PI, '#c8261d'); C(c, cx, -120, 30, '#1a1816'); P(c, [[560 + 40 * sn(t), -480], [860 + 40 * sn(t), -480], [710 + 40 * sn(t), -240]], '#1a1816'); });
  P(c, [[-10, 560], [560, H + 10], [-10, H + 10]], '#1a1816'); TX(c, 60, 860, [210, 280, 170], '#efe5d0', 18, 44); R(c, 60, 800, 110, 30, 0, '#c8261d'); GR(c, 0.16);
};

export const U0098DiagonalGridPoster: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
