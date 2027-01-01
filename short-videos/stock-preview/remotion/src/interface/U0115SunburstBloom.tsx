import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Carta sunburst mekar sebagai bunga, segmen memanjang berlapis. Teknik: flat botani. */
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
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: Pt[], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const LV = [[5, 120, 230, ['#ffe08a', '#ffc94f', '#ffd873', '#ffb83a', '#ffd05f']], [11, 236, 340, ['#ffb088', '#ff9a6e', '#ffc4a0', '#ff8a5a']], [23, 346, 450, ['#f2604a', '#e04a3a', '#ff7f66', '#c93a30']]] as [number, number, number, string[]][];
const draw = (c: Ctx, t: number) => {
  BG(c, '#1f5f4f', '#14473c'); GL(c, 1240, 540, 900, '#3f9a7a', 0.5); const lf = (x: number, y: number, a: number, s: number, k: string) => T(c, x, y, a + 0.03 * sn(t, 1, x * 0.001), s, () => { PA(c, 'M0 0C120-150 360-190 560-30C400 110 140 130 0 0Z', k); PA(c, 'M10 0Q280-60 540-28', null, al('#ffffff', 0.2), 6); A(6, (i) => { PA(c, `M${80 + i * 70} ${-12 - i * 3}Q${120 + i * 70} ${-70} ${150 + i * 66} ${-96 + i * 8}`, null, al('#ffffff', 0.12), 4); PA(c, `M${80 + i * 70} ${-12 - i * 3}Q${120 + i * 70} ${40} ${150 + i * 66} ${52}`, null, al('#ffffff', 0.12), 4); }); }); lf(1000, 1060, -0.1, 1.1, '#2f7d62'); lf(1500, 1080, -0.9, 1, '#276e56'); lf(1420, 40, 0.5, 0.95, '#2f7d62'); lf(1000, 20, 2.6, 0.9, '#276e56'); lf(-40, 1040, -0.5, 0.9, '#225f4c');
  const X = 1240, Y = 540, rt = TAU * t / 1 * 0 + 0.16 * sn(t); [...LV].reverse().forEach(([n, r0, r1, k], li) => { const l = 2 - li; A(n, (i) => { const g = kf(t, [[fr(0.04 + l * 0.05 + i * 0.006), 0], [fr(0.24 + l * 0.05 + i * 0.006), 1.04], [fr(0.3 + l * 0.05 + i * 0.006), 1], [fr(0.66 - l * 0.03), 1], [fr(0.86 - l * 0.03), 0]]), a0 = rt * (l % 2 ? -1 : 1) + (i / n) * TAU, a1 = a0 + TAU / n, m = (a0 + a1) / 2, R1 = lp(r0 - 60 - l * 50, r1 + 16 * Math.sin(i * 2.3 + l), Math.max(0, g)), rr = r0 - 46 - l * 30, da = (a1 - a0) * 0.47, pt = (r: number, a: number) => [X + Math.cos(a) * r, Y + Math.sin(a) * r]; if (R1 < 60) return; const d = (ox: number, oy: number, f: Paint) => { c.beginPath(); const p = pt(Math.max(30, rr), m - da), q = pt(Math.max(30, rr), m + da), b = pt(R1 * 0.86, m - da), e = pt(R1 * 0.86, m + da), tp = pt(R1 + 26, m); c.moveTo(p[0] + ox, p[1] + oy); c.lineTo(b[0] + ox, b[1] + oy); c.quadraticCurveTo(...(pt(R1 + 8, m - da * 0.62).map((v, z) => v + (z ? oy : ox)) as [number, number]), tp[0] + ox, tp[1] + oy); c.quadraticCurveTo(...(pt(R1 + 8, m + da * 0.62).map((v, z) => v + (z ? oy : ox)) as [number, number]), e[0] + ox, e[1] + oy); c.lineTo(q[0] + ox, q[1] + oy); c.closePath(); c.fillStyle = f; c.fill(); }; d(7, 11, al('#0a2a22', 0.3)); const z = pt(R1, m); d(0, 0, LG(c, X, Y, z[0], z[1], mx(k[i % k.length], '#5a1a10', 0.3), k[i % k.length], mx(k[i % k.length], '#ffffff', 0.2))); const s0 = pt(rr + 30, m), s1 = pt(R1 * 0.92, m); L(c, [s0, s1], al('#ffffff', 0.3), 3); }); });
  C(c, X + 6, Y + 10, 118, al('#0a2a22', 0.35)); C(c, X, Y, 116, LG(c, X - 80, Y - 90, X + 80, Y + 90, '#8a5a2a', '#5a3516')); A(110, (i) => { const r = 9.8 * Math.sqrt(i), a = i * 2.39996 + 0.3 * sn(t); C(c, X + Math.cos(a) * r, Y + Math.sin(a) * r, 4.6, i % 3 ? '#e5a83a' : '#ffd873'); }); A(3, (i) => { C(c, 210, 430 + i * 90, 22, [LV[0][3][1], LV[1][3][1], LV[2][3][1]][i]); R(c, 256, 420 + i * 90, [330, 260, 190][i], 20, 10, al('#fff6dc', 0.85)); }); GR(c, 0.06);
};

export const U0115SunburstBloom: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
