import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Rumah api yang sinarnya jadi jarum tolok. Teknik: lukisan malam. */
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
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const r0 = mulberry32(39), SR = A(130, () => [r0() * W, r0() * 620, 1 + r0() * 2.6, r0()]), K = ['#3fd08a', '#9fdc5a', '#ffd84a', '#ff9a3a', '#f0503c'];
const draw = (c: Ctx, t: number) => {
  BG(c, '#0a1236', '#1a2b63', '#3f5a94'); SR.forEach((s) => C(c, s[0], s[1], s[2], al('#ffffff', 0.3 + 0.6 * os(t, 2, s[3])))); const X = 560, Y = 470, v = kf(t, [[0, 0.08], [0.22, 0.62], [0.32, 0.5], [0.52, 0.94], [0.62, 0.86], [0.9, 0.08]]), a = Math.PI + 0.2 + v * (Math.PI - 0.4) ; const R0 = 400; A(5, (i) => { const b0 = Math.PI + 0.2 + i * (Math.PI - 0.4) / 5 + 0.02, b1 = Math.PI + 0.2 + (i + 1) * (Math.PI - 0.4) / 5 - 0.02, on = v * 5 >= i && v * 5 < i + 1.0001 ? 1 : 0; AR(c, X, Y, R0, b0, b1, al(K[i], 0.12), 66); AR(c, X, Y, R0, b0, b1, al(K[i], on ? 1 : 0.5), 34); }); A(21, (i) => { const b = Math.PI + 0.2 + (i / 20) * (Math.PI - 0.4); L(c, [[X + Math.cos(b) * 350, Y + Math.sin(b) * 350], [X + Math.cos(b) * (i % 4 ? 336 : 322), Y + Math.sin(b) * (i % 4 ? 336 : 322)]], al('#ffffff', 0.55), i % 4 ? 3 : 6); });
  P(c, [[X, Y], [X + Math.cos(a - 0.06) * 1500, Y + Math.sin(a - 0.06) * 1500], [X + Math.cos(a + 0.06) * 1500, Y + Math.sin(a + 0.06) * 1500]], RG(c, X, Y, 1400, al('#fff3b0', 0.9), al('#fff3b0', 0.28), al('#fff3b0', 0))); P(c, [[X, Y], [X + Math.cos(a - 0.016) * 470, Y + Math.sin(a - 0.016) * 470], [X + Math.cos(a + 0.016) * 470, Y + Math.sin(a + 0.016) * 470]], RG(c, X, Y, 470, '#ffffff', al('#fff8d8', 0.85), al('#fff8d8', 0))); GL(c, X + Math.cos(a) * R0, Y + Math.sin(a) * R0, 150, '#ffffff', 0.65);
  c.fillStyle = LG(c, 0, 790, 0, H, '#24407a', '#0f2048'); c.fillRect(0, 790, W, 290); A(60, (i) => { const y = 804 + (i * 29) % 270, x = (i * 337) % 1960 + 24 * sn(t, 1, i * 0.1), w = 30 + (y - 790) * 0.5, n = Math.exp(-(((x - X - Math.cos(a) * 300) / 300) ** 2)); L(c, [[x, y], [x + w, y]], al(mx('#7fa0dc', '#fff3b0', n), 0.2 + 0.5 * n * os(t, 3, i * 0.17)), 4); });
  P(c, [[-20, H], [-20, 880], [140, 800], [330, 760], [470, 742], [690, 742], [800, 790], [980, 850], [1120, 900], [1180, H]], '#0d1733'); P(c, [[140, 800], [330, 760], [470, 742], [690, 742], [800, 790], [660, 786], [420, 800]], '#22335f'); PA(c, `M${X - 52} ${Y + 50}L${X - 84} 760H${X + 84}L${X + 52} ${Y + 50}Z`, LG(c, X - 84, 0, X + 84, 0, '#f4f4fa', '#d5d9ea', '#8f97bd')); CP(c, () => { c.moveTo(X - 52, Y + 50); c.lineTo(X - 84, 760); c.lineTo(X + 84, 760); c.lineTo(X + 52, Y + 50); }, () => { for (const y of [Y + 90, Y + 190]) { c.fillStyle = LG(c, X - 84, 0, X + 84, 0, '#e8483c', '#b82a2a', '#7a1620'); c.fillRect(X - 90, y, 180, 50); } }); R(c, X - 12, 700, 30, 60, [15, 15, 0, 0], '#2a3358'); R(c, X - 9, 640, 20, 30, 8, '#ffd97a'); R(c, X - 72, Y + 34, 144, 20, 5, '#22294a'); A(9, (i) => L(c, [[X - 66 + i * 16.5, Y + 34], [X - 66 + i * 16.5, Y + 8]], '#22294a', 4)); L(c, [[X - 70, Y + 8], [X + 70, Y + 8]], '#22294a', 5); R(c, X - 36, Y - 34, 72, 70, 6, '#ffeeb0'); A(4, (i) => L(c, [[X - 36 + i * 24, Y - 34], [X - 36 + i * 24, Y + 36]], '#22294a', 5)); PA(c, `M${X - 50} ${Y - 32}Q${X} ${Y - 92} ${X + 50} ${Y - 32}Z`, '#c9302c'); L(c, [[X, Y - 62], [X, Y - 92]], '#22294a', 5); GL(c, X, Y, 200, '#fff3b0', 0.75); GR(c, 0.09);
};

export const U0110LighthouseGauge: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
