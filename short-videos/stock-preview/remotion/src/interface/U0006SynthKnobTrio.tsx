import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Tiga tombol plastik sintesizer, bentuk gelombang berubah. Teknik: 3D plastik lembut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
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
const SH = (c: Ctx, x: number, y: number, w: number, h: number, r: number, b: number, a = 0.25, k = '#000000') => { const n = 18; for (let i = 0; i < n; i++) { const q = b * (1 - (2 * i) / (n - 1)); R(c, x - q, y - q, w + q * 2, h + q * 2, Math.max(0, r + q), al(k, (a / n) * 1.35)); } };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#f7ecd9', '#ead9bf'); GL(c, 420, 60, 1100, '#ffffff', 0.7);
  const V = [os(t, 1), os(t, 2, 0.15), os(t, 1, 0.4)], K = ['#f2702c', '#1f9a94', '#f5b93a'];
  SH(c, 160, 480, 1600, 470, 70, 50, 0.28, '#7a5a34'); R(c, 160, 470, 1600, 470, 70, LG(c, 0, 470, 0, 940, '#fffaf0', '#efdfc6')); R(c, 166, 476, 1588, 458, 66, null, al('#ffffff', 0.9), 5);
  A(2, (k) => A(18, (i) => { const x = k ? 1648 : 272, xx = x + ((i % 2) - 0.5) * 44; C(c, xx, 540 + i * 19, 7, '#d8c3a2'); C(c, xx, 542 + i * 19, 5, '#6b5537'); }));
  V.forEach((v, i) => {
    const x = 560 + i * 400, y = 700, a0 = Math.PI * 0.75, a = a0 + v * Math.PI * 1.5, k = K[i];
    AR(c, x, y, 168, a0, a0 + Math.PI * 1.5, '#dcc8a8', 14); AR(c, x, y, 168, a0, a0 + 0.001 + v * Math.PI * 1.5, k, 14);
    A(11, (j) => { const b = a0 + (j / 10) * Math.PI * 1.5; C(c, x + Math.cos(b) * 192, y + Math.sin(b) * 192, j % 5 ? 3.5 : 6, '#a88c62'); });
    SE(c, x + 26, y + 44, 185, 170, 0.5, '#7a4a20'); C(c, x, y + 12, 134, mx(k, '#000000', 0.35));
    P(c, A(120, (j) => { const b = (j / 120) * TAU + a, r = 130 + 6 * Math.cos(j * TAU / 5); return [x + Math.cos(b) * r, y + Math.sin(b) * r]; }), LG(c, x - 110, y - 120, x + 110, y + 130, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.22)));
    C(c, x, y - 6, 100, LG(c, x - 80, y - 90, x + 80, y + 90, mx(k, '#ffffff', 0.5), mx(k, '#ffffff', 0.08), mx(k, '#000000', 0.08))); EL(c, x - 34, y - 52, 44, 22, al('#ffffff', 0.35), null, 0, -0.5);
    L(c, [[x + Math.cos(a) * 62, y - 6 + Math.sin(a) * 62], [x + Math.cos(a) * 118, y + Math.sin(a) * 118]], '#fffaf0', 15);
    R(c, x - 46, 892, 92, 12, 6, '#cdb58f');
  });
  SH(c, 560, 120, 800, 250, 50, 36, 0.28, '#7a5a34'); R(c, 560, 112, 800, 250, 50, '#fffaf0'); R(c, 584, 136, 752, 202, 34, LG(c, 0, 136, 0, 338, '#0f3b40', '#17565a')); A(11, (i) => L(c, [[584 + i * 75.2, 142], [584 + i * 75.2, 332]], al('#7fe0d2', 0.1), 2)); L(c, [[590, 237], [1330, 237]], al('#7fe0d2', 0.2), 2);
  CP(c, () => c.roundRect(584, 136, 752, 202, 34), () => { const am = 26 + 56 * V[0], fq = 3, sq = V[1], ph = t * 3; const pt = A(189, (i) => { const u = i / 188, s = Math.sin(TAU * (u * fq - ph)), z = lp(s, Math.tanh(s * 6), sq), d = 1 + (V[2] * 0.5) * Math.sin(TAU * (u * fq * 4 - ph * 4)) * 0.4; return [584 + i * 4, 237 - z * am * d]; }); L(c, pt, al('#ffb15e', 0.25), 22); L(c, pt, '#ffb15e', 8); L(c, pt, '#fff0d8', 2.5); });
  P(c, [[640, 136], [860, 136], [740, 338], [610, 338]], al('#ffffff', 0.05)); GR(c, 0.035);
};

export const U0006SynthKnobTrio: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
