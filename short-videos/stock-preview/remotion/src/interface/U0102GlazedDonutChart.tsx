import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Donat sebenar sebagai carta donat, hirisan berglis terpisah. Teknik: makanan realistik. */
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
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(17), SG = [[0, 0.38, '#ff7fae', '#ffd0e0'], [0.38, 0.66, '#5f3520', '#8f5a3a'], [0.66, 0.86, '#fff3d6', '#ffffff'], [0.86, 1, '#7fd0c4', '#c4f0e8']] as [number, number, string, string][], SPK = SG.map(([a, b]) => A(Math.round((b - a) * 150), () => [a + 0.018 + r0() * (b - a - 0.036), 0.16 + r0() * 0.68, r0() * 3.1, r0()]));
const draw = (c: Ctx, t: number) => {
  BG(c, '#8fd6dc', '#6fbfc9'); A(13, (i) => R(c, i * 160, 0, 80, H, 0, al('#ffffff', 0.07))); A(7, (i) => R(c, 0, i * 160, W, 80, 0, al('#ffffff', 0.07))); const X = 680, Y = 540; SE(c, X + 24, Y + 40, 560, 540, 0.45, '#1c5560'); C(c, X, Y, 490, LG(c, X - 350, Y - 380, X + 350, Y + 380, '#ffffff', '#e2e9ec')); C(c, X, Y, 410, LG(c, X - 300, Y - 300, X + 300, Y + 300, '#eef3f4', '#ffffff')); C(c, X, Y, 410, null, al('#9fb5bb', 0.5), 4);
  const o = kf(t, [[0.06, 0], [0.26, 1], [0.6, 1], [0.84, 0]]), r1 = 335, r2 = 120, rot = -Math.PI / 2 + 0.12 * sn(t);
  SG.forEach(([a, b, k, k2], i) => { const a0 = rot + a * TAU, a1 = rot + b * TAU, m = (a0 + a1) / 2, d = o * (26 + (i === 0 ? 46 * os(t, 1, 0.06) : 8)), x = X + Math.cos(m) * d, y = Y + Math.sin(m) * d, g = 0.006; WD(c, x + 14, y + 24, r2 - 4, r1 + 6, a0 + g, a1 - g, al('#5a3a1c', 0.32)); WD(c, x, y, r2 - 6, r1 + 8, a0 + g, a1 - g, RG(c, x, y, r1 + 8, '#a8642a', '#a8642a', '#d99a50', '#e8b26a', '#b8742f'));
    const ed = (r: number, s: number) => A(25, (q) => { const u = q / 24, an = lp(a0 + g * 3, a1 - g * 3, u), rr = r + s * (9 * Math.sin(u * (b - a) * 74 + i * 2) + 5 * Math.sin(u * (b - a) * 41 + i)); return [x + Math.cos(an) * rr, y + Math.sin(an) * rr]; }); const ic = [...ed(r1 - 32, 1), ...ed(r2 + 32, -1).reverse()]; P(c, ic.map((p) => [p[0] + 3, p[1] + 7]), al('#3a1c0a', 0.35)); P(c, ic, LG(c, x - 250, y - 280, x + 250, y + 300, mx(k, '#ffffff', 0.28), k, mx(k, '#3a1020', 0.2))); CP(c, () => ic.forEach((p, q) => (q ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))), () => { AR(c, x, y, r1 - 64, a0, a1, al(k2, 0.45), 26); AR(c, x, y, r1 - 52, a0 + 0.1, Math.max(a0 + 0.12, a1 - 0.35), al('#ffffff', 0.5), 9); AR(c, x, y, r2 + 54, a0, a1, al('#3a1020', 0.1), 24); SPK[i].forEach((s) => { const an = rot + s[0] * TAU, rr = lp(r2 + 48, r1 - 48, s[1]), px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr, kk = ['#ffffff', '#ffd23f', '#3fb6e8', '#ff5a6a', '#6fd08a'][Math.floor(s[3] * 5)]; L(c, [[px - Math.cos(s[2]) * 9 + 2, py - Math.sin(s[2]) * 9 + 4], [px + Math.cos(s[2]) * 9 + 2, py + Math.sin(s[2]) * 9 + 4]], al('#3a1c0a', 0.3), 8); L(c, [[px - Math.cos(s[2]) * 9, py - Math.sin(s[2]) * 9], [px + Math.cos(s[2]) * 9, py + Math.sin(s[2]) * 9]], kk, 8); }); }); });
  A(16, (i) => { const u = fr(t * 2 + i / 16), an = i * 2.4, d = 180 + u * 420; const px = X + Math.cos(an) * d, py = Y + Math.sin(an) * d; OP(c, Math.sin(Math.PI * u) * o, () => T(c, px, py, u * 9 + i, 1, () => { R(c, -11, -4 + 8, 22, 8, 4, al('#1c5560', 0.3)); R(c, -11, -4, 22, 8, 4, ['#ff5a8a', '#ffd23f', '#3fb6e8', '#ffffff'][i % 4]); })); });
  A(4, (i) => { const y = 380 + i * 92; R(c, 1330, y, 54, 54, 16, SG[i][2], '#ffffff', 5); R(c, 1410, y + 8, [330, 250, 180, 130][i], 18, 9, '#ffffff'); R(c, 1410, y + 36, [200, 160, 110, 80][i], 10, 5, al('#ffffff', 0.5)); }); GR(c, 0.05);
};

export const U0102GlazedDonutChart: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
