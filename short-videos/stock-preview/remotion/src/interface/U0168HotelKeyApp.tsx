import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Telefon membuka kunci pintu hotel art deco. Teknik: art deco. */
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
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const P = (c: Ctx, p: Pt[], f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); FS(c, f, s, w); };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const PH = (c: Ctx, x: number, y: number, w: number, h: number, k: string, scr: Paint, f: () => void, b = 14, r = 46) => { R(c, x - b, y - b, w + b * 2, h + b * 2, r + b, LG(c, x - b, y, x + w + b, y + h, mx(k, '#ffffff', 0.35), k, mx(k, '#000000', 0.35))); R(c, x - b + 4, y - b + 4, w + b * 2 - 8, h + b * 2 - 8, r + b - 4, mx(k, '#000000', 0.55)); c.save(); c.translate(x, y); c.beginPath(); c.roundRect(0, 0, w, h, r); c.clip(); c.fillStyle = scr; c.fillRect(0, 0, w, h); f(); c.restore(); R(c, x + w / 2 - 26, y + 15, 52, 9, 5, 'rgba(0,0,0,.35)'); };

const draw = (c: Ctx, t: number) => {
  BG(c, '#0f3d33', '#0a2c26'); const G = '#d9b35a', g2 = '#f5dc98'; for (let j = 0; j < 7; j++) for (let i = 0; i < 13; i++) { const x = i * 160 + (j % 2) * 80 - 40, y = j * 150 + 60; for (let k = 0; k < 4; k++) AR(c, x, y + 75, 76 - k * 19, Math.PI, TAU, al(G, 0.16), 4); } R(c, 0, 960, W, 120, 0, '#1a1413'); A(14, (i) => P(c, [[i * 150 - 40, 960], [i * 150 + 35, 1020], [i * 150 - 40, 1080], [i * 150 - 115, 1020]], al(G, 0.16))); R(c, 0, 946, W, 16, 0, G);
  const X = 1060, w = 480, o = kf(t, [[0.3, 0], [0.5, 1], [0.66, 1], [0.84, 0]]), lk = kf(t, [[0.2, 0], [0.25, 1], [0.76, 1], [0.86, 0]]), sp = o * 130; A(5, (k) => R(c, X - 30 - k * 22, 120 - k * 22, w + 60 + k * 44, 840 + k * 22, [18 + k * 6, 18 + k * 6, 0, 0], k % 2 ? G : '#14110f')); R(c, X, 150, w, 810, 0, LG(c, X, 0, X + w, 0, '#fff0b8', '#ffce6b', '#e59a3a')); GL(c, X + 100, 560, 420, '#fff6d6', 0.8 * o); if (o > 0.01) { P(c, [[X, 960], [X + sp, 960], [X + sp - 220 * o, 1080], [X - 420 * o, 1080]], al('#ffdf90', 0.5 * o)); GL(c, X, 620, 600 * o, '#ffcf70', 0.35 * o); }
  const px = (u: number, v: number) => [lp(X + sp, X + w, u), lp(lp(150 + o * 34, 150, u), lp(960 - o * 20, 960, u), v)], dq = (u0: number, v0: number, u1: number, v1: number, f: Paint | null, s?: Paint, l = 5) => P(c, [px(u0, v0), px(u1, v0), px(u1, v1), px(u0, v1)], f, s, l); dq(0, 0, 1, 1, LG(c, X + sp, 0, X + w, 0, '#1f6b57', '#175445', '#103e33')); dq(0.05, 0.03, 0.95, 0.97, null, G, 6); dq(0.1, 0.05, 0.9, 0.95, null, al(G, 0.6), 3); const fan = (v0: number, d: number) => A(9, (i) => { const a = Math.PI * (i / 8), e = [0.5 + Math.cos(a) * 0.36, v0 - d * Math.sin(a) * 0.2]; L(c, [px(0.5, v0), px(e[0], e[1])], G, 4.5); }); fan(0.32, 1); fan(0.68, -1); const arc = (v0: number, d: number, r: number) => L(c, A(25, (i) => { const a = Math.PI * (i / 24); return px(0.5 + Math.cos(a) * 0.36 * r, v0 - d * Math.sin(a) * 0.2 * r); }), g2, 5); [1, 0.72, 0.44].forEach((r) => { arc(0.32, 1, r); arc(0.68, -1, r); }); P(c, [px(0.5, 0.38), px(0.66, 0.5), px(0.5, 0.62), px(0.34, 0.5)], null, g2, 6); P(c, [px(0.5, 0.43), px(0.59, 0.5), px(0.5, 0.57), px(0.41, 0.5)], G); L(c, [px(0, 0), px(0, 1)], al('#fff0b8', 0.3 + 0.6 * o), 7);
  const lp0 = px(0.085, 0.54), lk2 = mx('#e8503f', '#4fe0a0', lk); R(c, lp0[0] - 24, lp0[1] - 76, 50, 170, 18, LG(c, lp0[0] - 24, 0, lp0[0] + 26, 0, g2, '#a87a2c')); GL(c, lp0[0] + 1, lp0[1] - 40, 110, lk2, 0.75); C(c, lp0[0] + 1, lp0[1] - 40, 14, lk2, '#14110f', 4); T(c, lp0[0], lp0[1] + 36, 0.5 * lk * (1 - sm(o, 0, 0.3)) , 1, () => { R(c, -10, -12, 120, 24, 12, LG(c, 0, -12, 0, 12, g2, '#a87a2c')); C(c, 0, 0, 20, '#8a5f1c'); });
  const ap = kf(t, [[0.02, 0], [0.17, 1], [0.34, 1], [0.5, 0]]), hx0 = lp(560, 760, ap), hy = lp(620, 560, ap); A(4, (i) => { const u = fr(t * 6 + i / 4), v = sm(ap, 0.9, 1) * (1 - sm(o, 0, 0.2)); AR(c, hx0 + 170, hy, 30 + u * 130, -0.7, 0.7, al(g2, v * (1 - u)), 9); }); T(c, hx0, hy, lp(-0.1, 0.06, ap), 1, () => { SE(c, 20, 40, 220, 330, 0.5, '#04120e'); PH(c, -150, -300, 300, 600, '#c9a14a', LG(c, 0, 0, 0, 600, '#14110f', '#0f3d33'), () => { A(7, (i) => L(c, [[150, 250], [150 + Math.cos(Math.PI + i * 0.5236) * 130, 250 + Math.sin(Math.PI + i * 0.5236) * 130]], al(G, 0.75), 4)); [130, 92, 54].forEach((r) => AR(c, 150, 250, r, Math.PI, TAU, G, 5)); C(c, 150, 250, 34, lk2); T(c, 150, 250, 0, 1, () => { C(c, 0, -5, 9, null, '#ffffff', 5); L(c, [[0, 4], [0, 17]], '#ffffff', 5); }); R(c, 60, 320, 180, 20, 10, g2); R(c, 90, 356, 120, 12, 6, al(g2, 0.5)); R(c, 40, 430, 220, 110, 20, null, G, 4); A(3, (i) => R(c, 62, 454 + i * 24, [170, 130, 150][i], 10, 5, al(g2, 0.55))); }, 12, 36); }); GR(c, 0.08);
};

export const U0168HotelKeyApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
