import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Enam kotak kod pengesahan, bola jatuh masuk lalu melantun keluar. Teknik: claymation. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(15), FP = A(40, () => [r0(), r0(), r0() * TAU, 8 + r0() * 22]);
const fp = (c: Ctx, x: number, y: number, w: number, h: number, n = 40) => FP.slice(0, n).forEach((f) => A(2, (i) => AR(c, x + f[0] * w, y + f[1] * h, f[3] + i * 6, f[2], f[2] + 1.2, al(i ? '#ffffff' : '#5a2010', 0.05), 3)));
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 150 + 1e-6) / 150; BG(c, '#ffd9c4', '#ffc6ab'); P(c, [[0, 700], [W, 700], [W, H], [0, H]], LG(c, 0, 700, 0, H, '#f6b593', '#e39a78')); GL(c, 380, 60, 1000, '#fff6ee', 0.75);
  A(6, (i) => {
    const x = 250 + i * 250, y = 560, s = 190, a = 0.05 + i * 0.07, e = 0.66 + i * 0.045, u = fr(t), K = ['#3f83e0', '#56b3e6', '#2f63c4', '#56b3e6', '#3f83e0', '#8fd0ef'][i]; let by = y + 92, vis = false, sq = 1;
    if (u > a && u < e + 0.1) { vis = true; if (u < a + 0.07) by = lp(-120, y + 92, ((u - a) / 0.07) ** 2); else if (u < a + 0.19) { const v = (u - a - 0.07) / 0.12; by = y + 92 - 74 * Math.abs(Math.sin(Math.PI * v * 2)) * (1 - v) ** 1.5; sq = 1 - 0.28 * Math.exp(-v * 16); } else if (u > e) { const v = (u - e) / 0.1; sq = v < 0.2 ? 1 - 0.25 * Math.sin(Math.PI * v / 0.2) : 1.06; by = v < 0.2 ? y + 92 : lp(y + 92, -150, ((v - 0.2) / 0.8) ** 0.85); } }
    SE(c, x + 20, y + s + 12, 140, 26, 0.42, '#8a3d20'); R(c, x - s / 2, y, s, s, 46, LG(c, x - 90, y, x + 90, y + s, '#fffaf2', '#f3dfcc', '#d9b8a0')); CP(c, () => c.roundRect(x - s / 2, y, s, s, 46), () => fp(c, x - s / 2, y, s, s));
    R(c, x - 66, y + 26, 132, 132, 34, LG(c, 0, y + 26, 0, y + 158, '#b98d78', '#e6c9b4')); const ball = () => { if (!vis) return; const r = 50; T(c, x, by + r * (1 - sq), 0, 2 - sq, () => { C(c, 0, 0, r, LG(c, -30, -44, 30, 48, mx(K, '#ffffff', 0.45), K, mx(K, '#0a1040', 0.35))); CP(c, () => c.arc(0, 0, r, 0, TAU), () => fp(c, -50, -50, 100, 100, 12)); EL(c, -17, -21, 13, 8, al('#ffffff', 0.55), null, 0, -0.6); }, sq); };
    if (by < y - 20) ball(); else { if (by < y + 40) ball(); CP(c, () => c.roundRect(x - 66, y + 26, 132, 132, 34), () => { if (vis) SE(c, x + 8, y + 146, 54, 14, 0.4, '#5a2010'); ball(); }); }
    R(c, x - 50, y + s + 54, 100, 16, 8, mx('#d48a68', K, vis && u > a + 0.07 && u < e ? 1 : 0));
  }); GR(c, 0.05);
};

export const U0031ClayCodeBoxes: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
