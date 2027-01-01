import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Kad dilipat origami, separuh jadi bangau. Teknik: origami. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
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
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#e4f1fa', '#c9e1f2', '#a9cde6'); c.fillRect(0, 0, W, H); GL(c, 400, 100, 1000, '#ffffff', 0.8); P(c, [[0, 840], [W, 780], [W, H], [0, H]], al('#ffffff', 0.28));
  const ln = (p: Pt[], f: string, sh = 0) => { P(c, p, f); L(c, [...p, p[0]], al('#ffffff', 0.45 - sh * 0.3), 2.5); };
  const unit = (X: number, Y: number, s: number, ph: number, k: string) => { const g = kf(t + ph, [[0.05, 0], [0.4, 1], [0.6, 1], [0.95, 0]]), a = sm(g, 0, 0.35), b = sm(g, 0.3, 0.65), e = sm(g, 0.6, 1), fy = -e * 60 + e * 14 * sn(t, 2, ph), fl = e * sn(t, 4, ph), d = mx(k, '#1a1430', 0.28), m = mx(k, '#1a1430', 0.12), l = mx(k, '#ffffff', 0.3); SE(c, X + 26 * s, Y + 210 * s, lp(210, 150, g) * s, 30 * s, 0.34 - 0.12 * e, '#1f3f5c'); T(c, X, Y + fy * s, 0, s, () => {
    if (b < 0.01) { const o = 190; const bl = [[-o, -o], [o, -o], [lp(o, o, 1), lp(o, -o, a * 1)], [-o, o]]; if (a < 0.01) { R(c, -o, -o, o * 2, o * 2, 6, k); R(c, -o + 26, -o + 26, o * 2 - 52, 170, 4, l); C(c, 0, -80, 44, k); R(c, -o + 30, 40, 220, 22, 11, l); R(c, -o + 30, 84, 160, 14, 7, al('#ffffff', 0.5)); R(c, -o + 30, 114, 190, 14, 7, al('#ffffff', 0.5)); } else { ln([[-o, -o], [o, -o], [-o, o]], k); const q = Math.cos(a * Math.PI); ln([[o, -o], [-o, o], [o * q, o * q]], q > 0 ? m : '#fdfdfb'); } void bl; return; }
    const o = 190, R2 = (p: number[], q: number[]) => [lp(p[0], q[0], b), lp(p[1], q[1], b)]; const wy = -150 - 70 * fl;
    ln([R2([-o, -o], [-30, 40]), R2([0, 0], [70, 60]), R2([-o * 0.6, o * 0.2], [lp(120, 250, e), lp(40, -150, e)])], d, 0.5); ln([R2([-o, -o], [lp(-60, -40, e), lp(-60, wy + 30, e)]), R2([o, -o], [60, 40]), R2([-o, o], [-60, 50])], m, 0.4); ln([R2([o, -o], [70, 50]), R2([-o, o], [-70, 50]), R2([-o, -o], [0, 130])], k); ln([R2([-o, o], [-50, 60]), R2([0, 0], [20, 40]), R2([-o * 0.5, -o * 0.5], [lp(-120, -215, e), lp(20, -130, e)])], l, 0); if (e > 0.02) { const nk = [lp(-120, -215, e), lp(20, -130, e)]; ln([nk, [nk[0] + 22 * e, nk[1] + 18 * e], [nk[0] - 62 * e, nk[1] + 40 * e]], d); ln([[-40, 50], [70, 50], [lp(20, 70, e), lp(20, wy, e)]], l); ln([[20, 50], [70, 50], [lp(20, 70, e), lp(20, wy, e)]], k); } }); };
  unit(1440, 330, 0.62, 0.3, '#8fc4e8'); unit(360, 500, 0.72, 0.62, '#f7f4ee'); unit(900, 560, 1.15, 0, '#e2483d'); GR(c, 0.05);
};

export const U0086FoldedCards: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
