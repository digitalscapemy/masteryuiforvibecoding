import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Slider suhu merentas lanskap ais ke lava. Teknik: low-poly. */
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
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(12), NX = 25, NY = 8, G0 = A(NY, (j) => A(NX, (i) => [i * 84 - 48 + (r0() - 0.5) * 44, 400 + j * 76 + (r0() - 0.5) * 34 - Math.max(0, 1 - j / 4.5) * (90 + 230 * Math.abs(Math.sin(i * 0.72 + 0.6)) * (0.6 + r0() * 0.4)), r0()]));
const draw = (c: Ctx, t: number) => {
  const u = kf(t, [[0.04, 0.14], [0.34, 0.86], [0.5, 0.86], [0.66, 0.4], [0.74, 0.5], [0.94, 0.14]]), sx = 160 + u * 1600;
  c.fillStyle = '#8fc4e8'; c.fillRect(0, 0, W, H); c.fillStyle = LG(c, 0, 0, 0, 700, '#3c79b8', '#bfe3f5'); c.fillRect(0, 0, W, 700); const mk = Math.max(0.001, Math.min(0.999, sx / W)), m0 = Math.max(0, mk - 0.09), m1 = Math.min(1, mk + 0.09), g = c.createLinearGradient(0, 0, W, 0); g.addColorStop(0, al('#ff8a3c', 0.95)); g.addColorStop(m0, al('#ff8a3c', 0.9)); g.addColorStop(m1, al('#ff8a3c', 0)); c.fillStyle = g; c.fillRect(0, 0, W, 720);
  for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) { const a = G0[j][i], b = G0[j][i + 1], d = G0[j + 1][i], e = G0[j + 1][i + 1]; ((i + j) % 2 ? [[a, b, d], [b, e, d]] : [[a, e, d], [a, b, e]]).forEach((q, n) => { const cx = (q[0][0] + q[1][0] + q[2][0]) / 3, cy = (q[0][1] + q[1][1] + q[2][1]) / 3, hot = sm(sx - cx, -90, 90), sl = (q[1][1] - q[0][1]) * 0.004 + (q[0][2] - 0.5) * 0.3, top = cl(1 - (cy - 200) / 320), cold = mx(mx('#5f9ccc', '#ffffff', top + 0.15), '#1f4f86', cl(0.3 - sl)), ht = mx(mx('#5a2a2a', '#2c1a22', top), '#a8442a', cl(0.25 + sl)), lava = j > 2 && (Math.floor(q[0][2] * 97) + n) % 5 === 0 ? 1 : 0, k = mx(cold, lava ? mx('#ff6a1a', '#ffd24a', os(t, 3, q[0][2])) : ht, hot); P(c, q, k, k, 1); }); }
  A(34, (i) => { const x = (i * 211) % 1920, hot = sm(sx - x, -90, 90), v = fr(t * 2 + i * 0.137); if (hot < 0.5) C(c, x + 20 * sn(t, 2, i * 0.1), v * 760, 3 + (i % 4) * 1.5, al('#ffffff', 0.9 * (1 - hot * 2) * Math.sin(Math.PI * v))); else C(c, x + 16 * sn(t, 2, i * 0.1), 760 - v * 620, (4 + (i % 3) * 2) * (1 - v), al('#ffd24a', (hot * 2 - 1) * Math.sin(Math.PI * v))); });
  const y = 900; c.fillStyle = LG(c, 0, 740, 0, H, al('#0c1522', 0), al('#0c1522', 0.75)); c.fillRect(0, 740, W, 340); SH(c, 160, y - 18, 1600, 40, 20, 24, 0.5); R(c, 150, y - 24, 1620, 48, 24, '#f4f8fb'); R(c, 160, y - 14, 1600, 28, 14, LG(c, 160, 0, 1760, 0, '#58c6ff', '#bde7f2', '#ffd36b', '#ff7a2a', '#d9281c'));
  const k = mx('#3aa9ef', '#f04a22', u); GL(c, sx, y, 220, k, 0.6); L(c, [[sx, 90], [sx, y - 60]], al('#ffffff', 0.5), 3); SE(c, sx + 6, y + 24, 78, 62, 0.5); C(c, sx, y, 62, '#ffffff'); C(c, sx, y, 48, LG(c, sx - 30, y - 40, sx + 30, y + 40, mx(k, '#ffffff', 0.3), k)); const hh = sm(u, 0.45, 0.55); OP(c, 1 - hh, () => A(3, (i) => T(c, sx, y, i * Math.PI / 3 + t * TAU, 1, () => { L(c, [[-28, 0], [28, 0]], '#ffffff', 5); L(c, [[-22, -9], [-14, 0], [-22, 9]], '#ffffff', 4); L(c, [[22, -9], [14, 0], [22, 9]], '#ffffff', 4); }))); OP(c, hh, () => PA(c, `M${sx} ${y - 32}C${sx + 8} ${y - 12} ${sx + 25} ${y - 6} ${sx + 23} ${y + 12}A23 21 0 0 1 ${sx - 23} ${y + 12}C${sx - 24} ${y} ${sx - 14} ${y - 4} ${sx - 11} ${y - 14}C${sx - 4} ${y - 10} ${sx - 2} ${y - 20} ${sx} ${y - 32}Z`, '#ffffff')); GR(c, 0.05);
};

export const U0042TemperatureSlider: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
