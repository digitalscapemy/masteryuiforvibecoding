import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Corong penukaran sebagai gelongsor air bertingkat. Teknik: kartun industri. */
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
const SM = (c: Ctx, p: Pt[], closed: boolean, f?: Paint | null, s?: Paint | null, w = 2) => { const n = p.length, m = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; c.beginPath(); if (closed) { const q = m(p[n - 1], p[0]); c.moveTo(q[0], q[1]); p.forEach((v, i) => { const e = m(v, p[(i + 1) % n]); c.quadraticCurveTo(v[0], v[1], e[0], e[1]); }); c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(p[i], p[i + 1]); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const WD = (c: Ctx, x: number, y: number, r0: number, r1: number, a0: number, a1: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r1), a0, a1); if (r0 > 0) c.arc(x, y, r0, a1, a0, true); else c.lineTo(x, y); c.closePath(); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const TR = [[330, 210, 90], [250, 420, 84], [175, 620, 78]], KB = ['#ff5a5f', '#ffd23f', '#3fb6e8', '#ff8fc0', '#7fd06a'], BL = A(24, (i) => ({p: i / 24, l: i % 8 === 0 ? 3 : i % 4 === 0 ? 2 : i % 2 === 0 ? 1 : 0, k: KB[i % 5], s: ((i * 0.618) % 1) * 2 - 1}));
const ball = (c: Ctx, x: number, y: number, r: number, k: string, a: number) => { C(c, x, y, r, '#ffffff'); T(c, x, y, a, 1, () => { for (let i = 0; i < 3; i++) WD(c, 0, 0, 0, r, (i / 3) * TAU, (i / 3) * TAU + TAU / 6, k); C(c, 0, 0, r * 0.2, '#ffffff'); }); AR(c, x, y, r - 1, 0.3, 2.2, al('#0a3a5a', 0.22), r * 0.22); EL(c, x - r * 0.35, y - r * 0.45, r * 0.25, r * 0.14, al('#ffffff', 0.9), null, 0, -0.6); };
const draw = (c: Ctx, t: number) => {
  BG(c, '#7fd4f5', '#d6f4fb'); C(c, 1650, 170, 92, '#fff0a0'); A(4, (i) => { const x = fr(t + i * 0.26) * 2400 - 260, y = 130 + i * 80; C(c, x, y, 44, al('#ffffff', 0.85)); C(c, x + 52, y - 16, 56, al('#ffffff', 0.85)); C(c, x + 112, y, 42, al('#ffffff', 0.85)); R(c, x - 20, y, 150, 42, 20, al('#ffffff', 0.85)); }); A(7, (i) => { const x = i * 320 - 60; L(c, [[x, 900], [x + 18 + 6 * sn(t, 1, i * 0.1), 640]], '#a8743f', 20); A(7, (k) => { const a = -Math.PI + k * 0.52 + 0.04 * sn(t, 1, i * 0.2); SM(c, [[x + 18 + 6 * sn(t, 1, i * 0.1), 640], [x + 18 + Math.cos(a) * 90, 620 + Math.sin(a) * 90], [x + 18 + Math.cos(a) * 160, 680 + Math.sin(a) * 70]], false, null, k % 2 ? '#3fa35a' : '#57bd6a', 17); }); }); R(c, 0, 880, W, 200, 0, '#f3dca6');
  const X = 740; EL(c, X, 960, 560, 92, '#e0c084'); EL(c, X, 944, 540, 84, '#ffffff'); EL(c, X, 944, 510, 72, LG(c, 0, 880, 0, 1020, '#3fc4e0', '#1f9ac4')); A(3, (i) => { const u = fr(t * 4 + i / 3); EL(c, X, 944, 50 + u * 400, 8 + u * 56, null, al('#ffffff', 0.5 * (1 - u)), 5); });
  for (const s of [-1, 1]) { R(c, X + s * 400 - 15, 150, 30, 780, 8, '#ff9f3f'); A(9, (k) => R(c, X + s * 400 - 15, 170 + k * 84, 30, 24, 0, '#ffffff')); } const bow = (i: number, front: boolean) => { const [w, y, h] = TR[i], n = i < 2 ? TR[i + 1][0] * 0.42 : 60, k = ['#ff6f8f', '#ffb52e', '#38c49a'][i]; if (!front) { EL(c, X, y, w, 40, mx(k, '#3a0a2a', 0.35)); EL(c, X, y + 8, w - 22, 31, '#8fe6f5'); return; } PA(c, `M${X - w} ${y}C${X - w + 10} ${y + h} ${X - n} ${y + h * 0.9} ${X - n} ${y + h + 34}H${X + n}C${X + n} ${y + h * 0.9} ${X + w - 10} ${y + h} ${X + w} ${y}C${X + w * 0.6} ${y + 54} ${X - w * 0.6} ${y + 54} ${X - w} ${y}Z`, LG(c, X - w, 0, X + w, 0, mx(k, '#ffffff', 0.35), k, mx(k, '#3a0a2a', 0.2))); c.beginPath(); c.ellipse(X, y, w, 40, 0, 0, Math.PI); c.strokeStyle = mx(k, '#ffffff', 0.55); c.lineWidth = 11; c.stroke(); EL(c, X, y + h + 34, n, 11, mx(k, '#3a0a2a', 0.3)); R(c, X - 396, y + 8, 400 - w, 22, 6, '#ff9f3f'); R(c, X + w - 4, y + 8, 400 - w, 22, 6, '#ff9f3f'); A(4, (q) => EL(c, X + (q - 1.5) * w * 0.34, y + 62 - Math.abs(q - 1.5) * 8, 15, 11, al('#ffffff', 0.45))); };
  A(3, (i) => bow(i, false)); const wt = (y0: number, y1: number, w: number) => { P(c, [[X - w, y0], [X + w, y0], [X + w * 0.9, y1], [X - w * 0.9, y1]], al('#8fe6f5', 0.75)); A(5, (k) => { const u = fr(t * 6 + k * 0.23); const x = X - w * 0.7 + k * w * 0.35; L(c, [[x, lp(y0, y1, u)], [x, Math.min(y1, lp(y0, y1, u) + 40)]], al('#ffffff', 0.7), 6); }); };
  const pos = (b: (typeof BL)[0]): [number, number, number, number] | null => { const u = fr(t + b.p), T0 = [0, 0.16, 0.36, 0.56, 0.76, 1]; if (u < 0.16) { const v = u / 0.16; return [X + b.s * 260, lp(-60, 210, v * v), 0, 0]; } for (let i = 0; i < 3; i++) if (u < T0[i + 2]) { const v = (u - T0[i + 1]) / 0.2, [w, y] = TR[i], ny = i < 2 ? TR[i + 1][1] : 930; if (b.l > i || b.l === 3) { if (v < 0.55) { const q = v / 0.55, a = b.s * 3 + q * 9; return [X + Math.cos(a) * w * 0.66 * (1 - q), y + 4 + Math.sin(a) * 18 * (1 - q) + q * 26, 1, i]; } const q = (v - 0.55) / 0.45; return [X + b.s * 10, lp(y + 60, ny, q * q), q < 0.4 ? 1 : 0, i]; } const q = Math.min(1, v * 1.9), s = b.s > 0 ? 1 : -1; if (v > 0.99) return null; return [X + s * (w * 0.6 + q * 330), y - 130 * Math.sin(Math.PI * Math.min(1, q * 0.72)) + Math.max(0, q - 0.5) ** 2 * 1900 + v * 300, 2, i]; } if (b.l === 3) { const v = (u - 0.76) / 0.24; return [X + b.s * 60 + b.s * v * 320, 936 + 10 * Math.sin(v * 20), 3, 3]; } return null; };
  const ps = BL.map((b) => ({b, q: pos(b)})).filter((z) => z.q) as {b: (typeof BL)[0]; q: [number, number, number, number]}[]; const o = (z: {b: (typeof BL)[0]; q: [number, number, number, number]}) => { const u = fr(t + z.b.p); return z.q[2] === 3 ? 1 - sm(u, 0.92, 1) : 1; }, dr = (z: (typeof ps)[0]) => OP(c, o(z), () => ball(c, z.q[0], z.q[1], 27, z.b.k, t * TAU * 5 + z.b.p * 20)); for (let i = 0; i < 3; i++) { ps.filter((z) => z.q[2] === 1 && z.q[3] === i).forEach(dr); wt(TR[i][1] + TR[i][2] + 20, i < 2 ? TR[i + 1][1] + 8 : 944, [64, 44, 40][i]); ps.filter((z) => z.q[2] === 0 && z.q[1] > TR[i][1] + 90 && z.q[1] < (i < 2 ? TR[i + 1][1] + 10 : 960)).forEach(dr); bow(i, true); } ps.filter((z) => (z.q[2] === 0 && z.q[1] < 215) || z.q[2] >= 2).forEach(dr);
  A(4, (i) => { const y = [215, 425, 625, 905][i]; C(c, 1330, y, 22, ['#ff6f8f', '#ffb52e', '#38c49a', '#2fa8d0'][i]); R(c, 1374, y - 13, [390, 270, 180, 100][i], 26, 13, '#ffffff'); R(c, 1374, y - 13, [390, 270, 180, 100][i] * (0.9 + 0.08 * sn(t, 2, i * 0.2)), 26, 13, ['#ff6f8f', '#ffb52e', '#38c49a', '#2fa8d0'][i]); }); GR(c, 0.05);
};

export const U0111WaterslideFunnel: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
