import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Suis pil gergasi: tombol matahari jadi bulan, langit dalam suis bertukar. Teknik: flat vector. */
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
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const r0 = mulberry32(3), SR = A(60, () => [560 + r0() * 800, 480 + r0() * 300, 1.5 + r0() * 4, r0()]), TR = A(46, (i) => [i * 44 - 20 + r0() * 30, 0.5 + r0() * 0.9]);
const cloud = (c: Ctx, x: number, y: number, s: number, k: string) => { c.beginPath(); [[0, 0, 60], [60, -25, 75], [130, 0, 62], [190, 14, 44], [-50, 18, 40]].forEach((q) => { c.moveTo(x + (q[0] + q[2]) * s, y + q[1] * s); c.arc(x + q[0] * s, y + q[1] * s, q[2] * s, 0, TAU); }); c.rect(x - 60 * s, y, 250 * s, 58 * s); c.fillStyle = k; c.fill(); };
const draw = (c: Ctx, t: number) => {
  const d = kf(t, [[0.06, 0], [0.3, 1], [0.56, 1], [0.8, 0]]);
  BG(c, mx('#bfe6ff', '#1b2250', d), mx('#fff1d6', '#3b3f86', d));
  GL(c, 1500 - 900 * d, 300, 760, mx('#fff3b8', '#7d84ff', d), 0.5);
  const hill = (b: number, am: number, f: number, p: number, k: string) => P(c, [[0, H], ...A(97, (i) => [i * 20, b + Math.sin(i * 20 * f + p) * am + Math.sin(i * 47 * f + p * 2) * am * 0.3]), [W, H]], k);
  hill(800, 50, 0.0042, 1, mx('#a9dcc8', '#343b7c', d)); hill(880, 42, 0.0055, 3, mx('#7cc7a4', '#2a2f69', d));
  TR.forEach((q, i) => { const x = q[0], y = 905 + Math.sin(x * 0.0055 + 3) * 42 + 20, s = q[1] * 46; P(c, [[x - s * 0.4 + sn(t, 1, i * 0.1) * 2, y], [x + sn(t, 1, i * 0.1) * 5, y - s * 1.7], [x + s * 0.4, y]], mx(i % 2 ? '#4da883' : '#5db892', '#20245a', d)); });
  hill(985, 30, 0.004, 5, mx('#58b288', '#1d2152', d));
  const x0 = 500, y0 = 440, w = 920, h = 380;
  SE(c, 960, 900, 560, 60, 0.35, '#0c1533'); SH(c, x0, y0 + 26, w, h, h / 2, 46, 0.3, '#10204a');
  R(c, x0 - 22, y0 - 22, w + 44, h + 44, h / 2 + 22, LG(c, 0, y0 - 22, 0, y0 + h + 22, mx('#ffffff', '#6b72c4', d), mx('#d9e6ef', '#343a80', d)));
  CP(c, () => c.roundRect(x0, y0, w, h, h / 2), () => {
    c.fillStyle = LG(c, 0, y0, 0, y0 + h, mx('#3aa5f0', '#0d1136', d), mx('#9fdcff', '#3c3590', d)); c.fillRect(x0, y0, w, h);
    OP(c, d, () => SR.forEach((s) => { P(c, ST(s[0], s[1], s[2] * (1.2 + 0.9 * sn(t, 2, s[3])), 4, 0.35), '#fff6d8'); }));
    const kx = lp(x0 + h / 2, x0 + w - h / 2, d);
    [260, 200].forEach((q, i) => C(c, kx, y0 + h / 2, q + i * 2 + 10 * sn(t, 2, i * 0.2), al('#ffffff', 0.12)));
    cloud(c, 1130 + 10 * sn(t), y0 + 300 + d * 260, 1.25, '#dff3ff'); cloud(c, 930 - 12 * sn(t), y0 + 340 + d * 280, 1.1, '#ffffff'); cloud(c, 620 + 8 * sn(t, 1, 0.3), y0 + 350 + d * 250, 1, '#ffffff');
    R(c, x0, y0, w, 60, [h / 2, h / 2, 0, 0], al('#0a1a40', 0.1));
  });
  const kx = lp(x0 + h / 2, x0 + w - h / 2, d), ky = y0 + h / 2, r = 158;
  SE(c, kx + 10, ky + 30, 190, 170, 0.4, '#0a1030');
  C(c, kx, ky, r, LG(c, kx - r, ky - r, kx + r, ky + r, mx('#fff0a0', '#f5f2e6', d), mx('#ffae2b', '#b9b7d6', d)));
  CP(c, () => c.arc(kx, ky, r, 0, TAU), () => { OP(c, d, () => [[-60, -50, 34], [40, 30, 48], [60, -80, 22], [-40, 80, 26], [100, 90, 20], [-105, 20, 16]].forEach((q) => { const a = (1 - d) * 3, x = kx + q[0] * Math.cos(a) - q[1] * Math.sin(a), y = ky + q[0] * Math.sin(a) + q[1] * Math.cos(a); C(c, x, y, q[2], '#a9a7c9'); C(c, x + 3, y + 4, q[2] * 0.82, '#c9c7df'); })); });
  AR(c, kx, ky, r - 7, Math.PI * 1.05, Math.PI * 1.55, al('#ffffff', 0.7), 9);
  GR(c, 0.035);
};

export const U0001DayNightToggle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
