import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Mekanisme suis togol, tuil terbalik melalui titik mati spring. Teknik: lukisan teknikal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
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
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const CP = (c: Ctx, path: () => void, f: () => void) => { c.save(); c.beginPath(); path(); c.clip(); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const TX = (c: Ctx, x: number, y: number, ws: number[], k: string, h = 10, gap = 22) => ws.forEach((w, i) => R(c, x, y + i * gap, w, h, h / 2, k));

const K = '#23211f';
const draw = (c: Ctx, t: number) => {
  BG(c, '#f4ecd8', '#ece1c7'); R(c, 50, 50, W - 100, H - 100, 0, null, al(K, 0.5), 3); R(c, 64, 64, W - 128, H - 128, 0, null, al(K, 0.3), 1.5); const X = 720, Y = 690, u = fr(t), e = (v: number) => 1 - Math.exp(-v * 7) * Math.cos(v * 26), a = u < 0.22 ? lp(-0.52, -0.06, sm(u, 0.04, 0.22)) : u < 0.5 ? lp(-0.06, 0.52, e((u - 0.22) / 0.28)) : u < 0.72 ? lp(0.52, 0.06, sm(u, 0.54, 0.72)) : lp(0.06, -0.52, e((u - 0.72) / 0.28)) ;
  const dsh = (f: () => void) => { c.setLineDash([22, 9, 5, 9]); f(); c.setLineDash([]); }; dsh(() => { L(c, [[X, 110], [X, 1000]], al(K, 0.4), 2); L(c, [[280, Y], [1160, Y]], al(K, 0.4), 2); AR(c, X, Y, 440, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62, al(K, 0.5), 2); });
  for (const s of [-1, 1]) { const q = -Math.PI / 2 + s * 0.52; c.setLineDash([12, 10]); T(c, X, Y, s * 0.52, 1, () => { P(c, [[-24, -60], [-34, -400], [34, -400], [24, -60]], null, al(K, 0.28), 2.5); }); c.setLineDash([]); void q; }
  R(c, 420, 480, 190, 46, 0, '#f4ecd8', K, 4); R(c, 830, 480, 190, 46, 0, '#f4ecd8', K, 4); for (const x of [420, 830]) CP(c, () => c.rect(x, 480, 190, 46), () => A(18, (i) => L(c, [[x - 50 + i * 15, 526], [x - 4 + i * 15, 480]], K, 2)));
  PA(c, `M610 480H640V526L560 600V930H880V600L800 526V480H830V540L914 612V964H526V612L610 540Z`, '#e6dabd', K, 4); CP(c, () => { c.moveTo(526, 612); c.lineTo(560, 600); c.lineTo(560, 930); c.lineTo(880, 930); c.lineTo(880, 600); c.lineTo(914, 612); c.lineTo(914, 964); c.lineTo(526, 964); }, () => A(60, (i) => L(c, [[480 + i * 16, 970], [860 + i * 16, 590]], al(K, 0.55), 1.8)));
  const tp = [X - Math.sin(a) * 130, Y + Math.cos(a) * 130], bt = [X, 912], n = 11, dx = bt[0] - tp[0], dy = bt[1] - tp[1], ln = Math.hypot(dx, dy), nx = -dy / ln, ny = dx / ln; const sp = [tp, ...A(n * 2, (i) => { const v = (i + 1) / (n * 2 + 1), s = i % 2 ? 30 : -30; return [tp[0] + dx * v + nx * s, tp[1] + dy * v + ny * s]; }), bt]; L(c, sp, K, 9); L(c, sp, '#c9382b', 4.5); R(c, X - 50, 904, 100, 26, 4, '#f4ecd8', K, 4);
  for (const s of [-1, 1]) { const on = s > 0 ? sm(-a, 0.3, 0.48) : sm(a, 0.3, 0.48), x = X + s * 128; L(c, [[x, 912], [x, 812]], K, 14); C(c, x, 806, 14, mx('#f4ecd8', '#c9382b', on), K, 4); if (on > 0.2) A(5, (i) => { const q = -Math.PI * (i + 0.5) / 5; L(c, [[x + Math.cos(q) * 26, 806 + Math.sin(q) * 26], [x + Math.cos(q) * 46, 806 + Math.sin(q) * 46]], al('#c9382b', on), 4); }); }
  T(c, X, Y, a, 1, () => { P(c, [[-24, -50], [-36, -400], [-28, -436], [0, -448], [28, -436], [36, -400], [24, -50]], LG(c, -36, 0, 36, 0, '#fffaf0', '#d9cba8'), K, 5); A(7, (i) => L(c, [[10 + i * 3.4, -70], [13 + i * 3.6, -396 + i * 4]], al(K, 0.6), 1.8)); P(c, [[-20, 50], [-11, 138], [11, 138], [20, 50]], '#e6dabd', K, 4); L(c, [[0, 40], [0, 120]], al(K, 0.4), 2); R(c, -122, 116, 244, 20, 9, '#e6dabd', K, 4); }); C(c, X, Y, 60, '#e6dabd', K, 5); C(c, X, Y, 38, '#f4ecd8', K, 3.5); C(c, X, Y, 10, K); C(c, X - Math.sin(a) * 130, Y + Math.cos(a) * 130, 9, '#c9382b', K, 3);
  [[X + Math.sin(a) * 420, Y - Math.cos(a) * 420, 1240, 250], [X + 60, Y, 1240, 470], [X + 35, 820, 1240, 690], [X + 128, 806, 1240, 860]].forEach((q, i) => { SM(c, [[q[0], q[1]], [(q[0] + q[2]) / 2, q[1] + (q[3] - q[1]) * 0.2], [q[2] - 40, q[3]], [q[2], q[3]]], false, null, K, 2.5); C(c, q[2] + 26, q[3], 26, '#f4ecd8', K, 3); A(i + 1, (k) => C(c, q[2] + 26 + (k - i / 2) * 10, q[3], 3.5, K)); TX(c, q[2] + 76, q[3] - 14, [280 - i * 30, 170 + i * 12], al(K, 0.5), 9, 22); }); GR(c, 0.1);
};

export const U0049SpringToggle: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
