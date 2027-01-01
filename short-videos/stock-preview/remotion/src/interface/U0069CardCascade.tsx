import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kad meluncur di tebing seperti air terjun. Teknik: 3D unjuran canvas. */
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
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(40), CD = A(110, (i) => ({l: r0() * 6.9, p: fr(i / 110 + r0() * 0.004), k: ['#ffffff', '#e4f6f4', '#ffd9a8', '#a5e4dd', '#ffffff'][Math.floor(r0() * 5)], a: r0() * 6, s: 0.8 + r0() * 0.4})), RK = A(2, (s) => A(26, (i) => [r0(), i / 26, r0()].concat(s)));
const draw = (c: Ctx, t: number) => {
  BG(c, '#bfeee6', '#56b5b0', '#1f6f76'); GL(c, 1350, 160, 900, '#ffffff', 0.7); A(3, (l) => P(c, [[0, H], ...A(13, (i) => [i * 160, 330 + l * 90 + Math.sin(i * 1.3 + l * 2) * 90 + Math.sin(i * 2.7) * 30]), [W, H]], ['#9fdcd4', '#7cc8c2', '#5bb2ae'][l]));
  const x0 = 290, w = 700, lip = 300; P(c, [[-20, 250], [x0 - 40, 262], [x0 - 20, 320], [x0 - 60, 560], [x0 - 10, 800], [x0 - 70, H], [-20, H]], '#3b5560'); P(c, [[x0 + w + 60, 262], [1180, 240], [1260, 420], [1200, 640], [1290, 860], [1240, H], [x0 + w + 40, H], [x0 + w + 20, 700], [x0 + w + 70, 480]], '#36505b'); RK.forEach((r, s) => r.forEach((q) => { const bx = s ? x0 + w + 60 + q[0] * 190 : q[0] * (x0 - 90), by = 290 + q[1] * 800, d = 30 + q[2] * 60; P(c, [[bx, by - d * 0.6], [bx + d, by - d * 0.2], [bx + d * 0.7, by + d * 0.7], [bx - d * 0.5, by + d * 0.6], [bx - d * 0.7, by]], q[2] > 0.5 ? '#4d6a75' : '#2c434d'); }));
  P(c, [[x0 - 40, 230], [x0 + w + 60, 230], [x0 + w + 40, H], [x0 - 20, H]], LG(c, 0, 230, 0, H, '#2b4b55', '#3f8088', '#8fd6d0')); A(18, (i) => { const x = x0 + 20 + i * 38; A(3, (k) => { const y = fr(t * 4 + i * 0.31 + k / 3) * 1000 + 250; L(c, [[x, y], [x, y + 130]], al('#d9fffa', 0.22), 5); }); });
  P(c, [[410, 140], [870, 140], [x0 + w - 10, 300], [x0 - 10, 300]], LG(c, 0, 140, 0, 300, '#8fe0d8', '#3f8f94')); P(c, [[-20, 256], [410, 140], [x0 - 10, 300], [-20, 320]], '#56747c'); P(c, [[1200, 250], [870, 140], [x0 + w - 10, 300], [1200, 330]], '#4b6872'); A(10, (i) => { const v = fr(t * 2 + i * 0.1), y = 140 + v * v * 160, e = 230 + v * v * 110; L(c, [[640 - e * 0.8 + i * 20, y], [640 - e * 0.8 + i * 20 + 120, y]], al('#ffffff', 0.4 * Math.sin(Math.PI * v)), 3); });
  CD.map((d) => { const u = fr(t * 2 + d.p), fl = u < 0.25, v = fl ? u / 0.25 : (u - 0.25) / 0.75, y = fl ? lp(150, lip, v ** 1.4) : lip + v * v * 620 + v * 300, x = x0 + 50 + (d.l / 7) * (w - 90) + (fl ? 0 : 26 * Math.sin(v * 5 + d.a)), z = fl ? 0.5 + v * 0.5 : 1 + v * 0.55; return {...d, u, v, fl, x: 640 + (x - 640) * (fl ? 0.72 + 0.28 * v : 1 + v * 0.06), y, z}; }).sort((a, b) => a.z - b.z).forEach((d) => { const tl = d.fl ? 0.28 + d.v * 0.5 : Math.abs(Math.cos(d.v * 7 + d.a)) * 0.75 + 0.25, ro = d.fl ? 0 : Math.sin(d.v * 4 + d.a) * 0.45, s = d.z * d.s * 0.92, o = sm(d.u, 0, 0.06) * (1 - sm(d.u, 0.9, 1)); OP(c, o, () => T(c, d.x, d.y, ro, s, () => { R(c, -58 + 7, -42 + 11, 116, 84, 12, al('#0c2d33', 0.28)); R(c, -58, -42, 116, 84, 12, mx(d.k, '#1f6f76', (1 - tl) * 0.35)); R(c, -46, -31, 42, 38, 7, d.k === '#ffffff' ? '#2aa7a0' : '#ffffff'); R(c, 6, -28, 42, 8, 4, al('#1f4a52', 0.6)); R(c, 6, -12, 30, 7, 3, al('#1f4a52', 0.3)); R(c, -46, 18, 92, 8, 4, al('#1f4a52', 0.25)); }, s * tl)); });
  A(22, (i) => { const u = fr(t * 2 + i * 0.137), x = x0 - 60 + ((i * 131) % (w + 160)); C(c, x + 30 * sn(t, 1, i * 0.1), 1060 - u * 120, (70 + (i % 4) * 26) * (0.6 + u * 0.7), al('#eafffb', 0.3 * Math.sin(Math.PI * u))); }); GR(c, 0.05);
};

export const U0069CardCascade: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
