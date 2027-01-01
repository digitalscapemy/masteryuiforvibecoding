import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Laser mengukir tanda semak pada plat keluli. Teknik: ukiran logam. */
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
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const PT = [[520, 600], [690, 770], [1060, 330]], L1 = Math.hypot(170, 170), L2 = Math.hypot(370, 440), at = (u: number) => { const d = u * (L1 + L2); return d < L1 ? [lp(PT[0][0], PT[1][0], d / L1), lp(PT[0][1], PT[1][1], d / L1)] : [lp(PT[1][0], PT[2][0], (d - L1) / L2), lp(PT[1][1], PT[2][1], (d - L1) / L2)]; };
const r0 = mulberry32(6), BS = A(300, () => [r0() * H, r0() * W, 200 + r0() * 1100, r0()]), SK0 = A(60, () => [r0() * TAU, r0(), r0(), 0.4 + r0()]);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#8d98a5', '#c3ccd5', '#77828f', '#aab4bf', '#5d6773'); c.fillRect(0, 0, W, H); BS.forEach((b) => { c.fillStyle = al(b[3] > 0.5 ? '#ffffff' : '#1d242c', 0.05 + 0.06 * b[3]); c.fillRect(b[1] - b[2] / 2, b[0], b[2], 1.6); });
  c.fillStyle = LG(c, 0, 0, W, 0, al('#10151b', 0.45), al('#10151b', 0), al('#10151b', 0.1), al('#10151b', 0.5)); c.fillRect(0, 0, W, H);
  [[80, 80], [1840, 80], [80, 1000], [1840, 1000]].forEach(([x, y]) => { SE(c, x + 5, y + 8, 40, 38, 0.5); C(c, x, y, 30, LG(c, x - 20, y - 24, x + 20, y + 24, '#e6ebf0', '#6f7a86')); P(c, ST(x, y, 15, 3, 0.87, 0.3), '#2b323a'); });
  C(c, 790, 550, 400, null, al('#1d242c', 0.35), 10); C(c, 790, 551.5, 400, null, al('#ffffff', 0.35), 3); C(c, 790, 550, 372, null, al('#1d242c', 0.25), 4);
  const u = fr(t), g = cl((u - 0.06) / 0.52), fade = sm(u, 0.86, 0.99), on = u > 0.06 && u < 0.58, n = 80, m = Math.max(1, Math.round(g * n)), pts = A(m + 1, (i) => at((i / m) * g));
  if (u > 0.06) OP(c, 1 - fade, () => { L(c, pts.map((p) => [p[0] + 3, p[1] + 4]), al('#ffffff', 0.55), 54); L(c, pts, '#22272e', 50); L(c, pts.map((p) => [p[0] + 2, p[1] + 5]), '#3d444d', 36); for (let i = 0; i < m; i++) { const age = (g - ((i + 0.5) / m) * g) * 0.52 + Math.max(0, u - 0.58), h = Math.exp(-age * 6.5); if (h > 0.02) { c.lineCap = 'round'; L(c, [pts[i], pts[i + 1]], al(mx('#c9300c', '#ffd27a', h ** 1.6), cl(h * 1.3)), 34 * (0.55 + 0.45 * h)); } } });
  if (on) { const p = at(g), f = 0.85 + 0.15 * sn(t, 60); GL(c, p[0], p[1], 430, '#ff8a2e', 0.75 * f); P(c, [[p[0] - 5, p[1]], [p[0] + 5, p[1]], [1500, -40], [1440, -40]], LG(c, p[0], p[1], 1470, 0, al('#fff3c9', 0.95), al('#ff6a3a', 0.25))); L(c, [p, [1470, -30]], al('#ffffff', 0.8), 4); SK0.forEach((s) => { const v = fr(t * 14 + s[1]), a = s[0], d = v * 270 * s[3], x = p[0] + Math.cos(a) * d, y = p[1] + Math.sin(a) * d * 0.7 + v * v * 130; L(c, [[x, y], [x - Math.cos(a) * 26 * (1 - v), y - (Math.sin(a) * 18 + v * 14) * (1 - v)]], al(mx('#fff6c8', '#ff6a1a', v), 1 - v), 4 * (1 - v * 0.6)); }); C(c, p[0], p[1], 21 * f, '#fffdf0'); }
  A(4, (i) => R(c, 1340, 640 + i * 62, [330, 250, 290, 170][i], 18, 9, al('#1d242c', 0.28))); A(4, (i) => R(c, 1340, 642 + i * 62, [330, 250, 290, 170][i], 18, 9, null, al('#ffffff', 0.25), 1.5)); GR(c, 0.06);
};

export const U0030LaserCheckmark: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
