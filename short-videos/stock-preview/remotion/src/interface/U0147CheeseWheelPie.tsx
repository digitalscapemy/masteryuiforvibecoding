import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** Roda keju sebagai carta pai, sepotong ditarik, tikus mengintai. Teknik: ilustrasi manis berkilat. */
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
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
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
  BG(c, '#7fb3a8', '#a9d0c2'); A(18, (i) => R(c, i * 110, 0, 55, 760, 0, al('#ffffff', 0.06))); P(c, [[0, 740], [W, 740], [W, H], [0, H]], LG(c, 0, 740, 0, H, '#c98f56', '#8f5c30')); A(7, (i) => L(c, [[0, 760 + i * 48], [W, 760 + i * 48]], al('#5a3415', 0.25), 4)); const X = 720, Y = 560, RX = 440, ky = 0.5, hh = 190, o = kf(t, [[0.08, 0], [0.34, 1], [0.64, 1], [0.9, 0]]), a0 = 0.2, a1 = 1.15, am = (a0 + a1) / 2; EL(c, X + 10, Y + hh + 50, 560, 210, '#a8703c'); EL(c, X + 10, Y + hh + 34, 560, 210, LG(c, X - 500, 0, X + 500, 0, '#e5b478', '#c98f52')); A(5, (i) => EL(c, X + 10, Y + hh + 34, 500 - i * 90, 186 - i * 34, null, al('#8f5c30', 0.25), 4)); SE(c, X + 20, Y + hh + 20, 500, 190, 0.5, '#4a2a10');
  const pk = kf(t, [[0.3, 0], [0.4, 1], [0.6, 1], [0.68, 0]]), mxx = X - 190, my = Y - 312 + 240 * (1 - pk); T(c, mxx, my, 0.06 * sn(t, 4), 1, () => { for (const s of [-1, 1]) { C(c, s * 62, -66, 50, '#8f8a96'); C(c, s * 62, -62, 32, '#f0b3bd'); } EL(c, 0, 0, 84, 74, LG(c, -60, -60, 60, 70, '#b5b0bc', '#8f8a96')); EL(c, 0, 26, 46, 36, '#d9d4de'); for (const s of [-1, 1]) { const bl = pulse(t, 0.5, 0.01) > 0.4; if (bl) L(c, [[s * 32 - 12, -8], [s * 32 + 12, -8]], '#2a2430', 6); else { C(c, s * 32, -8, 14, '#2a2430'); C(c, s * 32 - 4, -13, 5, '#ffffff'); } A(3, (q) => L(c, [[s * 30, 24 + q * 4], [s * 98, 10 + q * 16]], al('#4a4452', 0.6), 3)); } EL(c, 0, 16, 13, 10, '#e5788a'); });
  const wh = (dx: number, dy: number, b0: number, b1: number, wd: boolean) => { const x = X + dx, y = Y + dy, pt = (a: number, z: number, r = 1) => [x + Math.cos(a) * RX * r, y + Math.sin(a) * RX * ky * r + z], ck = (a: number) => a; void ck; const sid = (r0: number, r1: number) => { const f0 = Math.max(r0, 0), f1 = Math.min(r1, Math.PI); if (f1 <= f0) return; const n = 24, tp = A(n + 1, (i) => pt(lp(f0, f1, i / n), 0)), bt = A(n + 1, (i) => pt(lp(f1, f0, i / n), hh)); P(c, [...tp, ...bt], LG(c, x - RX, 0, x + RX, 0, '#f2665a', '#d93a30', '#8f1c1a')); P(c, [...tp.map((p) => [p[0], p[1] + 18]), ...A(n + 1, (i) => pt(lp(f1, f0, i / n), 38))], al('#ffffff', 0.25)); }; const face = (a: number) => { const q = [[x, y], pt(a, 0), pt(a, hh), [x, y + hh]]; P(c, q, a === b0 ? LG(c, x, y, x + 300, y + 200, '#ffe08a', '#f5bf45') : LG(c, x, y, x + 300, y + 200, '#f2b83a', '#d99a24')); CP(c, () => q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))), () => [[0.25, 0.3, 24], [0.5, 0.66, 32], [0.72, 0.28, 20], [0.86, 0.72, 16], [0.16, 0.76, 15]].forEach((h) => { const e = pt(a, hh * h[1], h[0]); EL(c, e[0], e[1], h[2] * 0.8, h[2], '#c98a1c'); EL(c, e[0] + 3, e[1] + 4, h[2] * 0.66, h[2] * 0.84, '#e0a62e'); })); L(c, [pt(a, 0, 0.985), pt(a, hh, 0.985)], '#d93a30', 13); };
    if (wd) { face(b1); sid(b0, b1); } else { sid(0, a0); sid(a1, Math.PI); if (o > 0.01) face(b1 - TAU); } const tp = [[x, y], ...A(61, (i) => pt(lp(b0, b1, i / 60), 0))]; P(c, tp, LG(c, x - RX, y - 200, x + RX, y + 200, '#ffe88f', '#fbd04f', '#f0b52f')); const rim = A(61, (i) => pt(lp(b0, b1, i / 60), 0, 0.98)); L(c, rim, '#d93a30', 15); L(c, A(61, (i) => pt(lp(b0, b1, i / 60), -3, 0.955)), al('#ffffff', 0.4), 5); CP(c, () => tp.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))), () => { [[3.4, 0.6, 34], [4.2, 0.35, 26], [5.1, 0.7, 40], [2.4, 0.5, 30], [2, 0.8, 22], [5.9, 0.4, 24], [0.7, 0.62, 26], [1.7, 0.3, 20], [3, 0.85, 20], [4.5, 0.82, 24]].forEach((h) => { const e = pt(h[0], 0, h[1]); EL(c, e[0], e[1], h[2], h[2] * 0.52, '#d9a02c'); EL(c, e[0] + 2, e[1] + 4, h[2] * 0.88, h[2] * 0.42, '#eebb42'); }); EL(c, x - 150, y - 110, 190, 40, al('#ffffff', 0.3), null, 0, -0.16); }); };
  wh(0, 0, a1, a0 + TAU, false); const d = o * 230; wh(Math.cos(am) * d, Math.sin(am) * d * ky * 1.1, a0, a1, true); CP(c, () => { c.moveTo(X, Y); for (let i = 0; i <= 30; i++) { const a = lp(a1, Math.PI, i / 30); if (i === 0) c.lineTo(X + Math.cos(a) * RX * 1.01, Y + Math.sin(a) * RX * ky * 1.01); c.lineTo(X + Math.cos(a) * RX * 1.01, Y + Math.sin(a) * RX * ky * 1.01 + hh + 2); } c.lineTo(X - RX * 1.01, Y); c.closePath(); }, () => wh(0, 0, a1, a0 + TAU, false)); A(3, (i) => { const y = 250 + i * 86; C(c, 1390, y, 24, ['#fbd04f', '#d93a30', '#ffffff'][i]); R(c, 1440, y - 14, [320, 230, 150][i], 28, 14, al('#ffffff', 0.85)); }); GR(c, 0.07);
};

export const U0147CheeseWheelPie: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
