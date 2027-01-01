import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Permainan pinball rekaan atas telefon, bola melantun antara bumper. Teknik: kartun garis tebal. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
type Pt = number[];
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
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
const EL = (c: Ctx, x: number, y: number, a: number, b: number, f?: Paint | null, s?: Paint | null, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const PA = (c: Ctx, d: string, f?: Paint | null, s?: Paint | null, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ST = (x: number, y: number, r: number, n = 5, q = 0.45, rot = -Math.PI / 2) => A(n * 2, (i) => { const a = rot + (i * Math.PI) / n, k = i % 2 ? r * q : r; return [x + Math.cos(a) * k, y + Math.sin(a) * k]; });

const O = '#1c1238', WP: [number, number, number][] = [[372, 690, 0], [372, 120, 0.1], [300, 60, 0.13], [150, 96, 0.17], [110, 205, 0.215], [262, 190, 0.265], [180, 318, 0.315], [318, 330, 0.365], [92, 420, 0.425], [250, 470, 0.475], [136, 618, 0.54], [200, 150, 0.63], [292, 262, 0.68], [96, 330, 0.735], [212, 420, 0.785], [60, 540, 0.835], [188, 742, 0.9], [372, 742, 0.95]];
const draw = (c: Ctx, t: number) => {
  BG(c, '#ffcf3f', '#ffb52e'); A(20, (i) => { const a = (i / 20) * TAU + t * TAU / 20; P(c, [[700, 540], [700 + Math.cos(a) * 1600, 540 + Math.sin(a) * 1600], [700 + Math.cos(a + 0.157) * 1600, 540 + Math.sin(a + 0.157) * 1600]], '#ffdb66'); }); A(18, (i) => { const x = 1180 + ((i * 167) % 720), y = (i * 211) % 1080; T(c, x, y, i, 1, () => (i % 3 ? P(c, ST(0, 0, 24, 5, 0.5), al('#ffffff', 0.5)) : C(c, 0, 0, 15, null, al('#ffffff', 0.55), 7))); });
  T(c, 700, 540, 0.1, 1.06, () => { R(c, -240 + 26, -450 + 30, 480, 900, 76, O); R(c, -240, -450, 480, 900, 76, '#35c9e8', O, 13); R(c, -208, -412, 416, 824, 44, LG(c, 0, -412, 0, 412, '#5a2fb0', '#3a1c86'), O, 10); c.save(); c.translate(-208, -412); const u = fr(t); let k = 0; WP.forEach((p, i) => { if (p[2] <= u) k = i; }); const a = WP[k], b = WP[(k + 1) % WP.length], t1 = k === WP.length - 1 ? 1 : b[2], v = (u - a[2]) / (t1 - a[2]), gr = k > 2 && k !== 10 && k !== 16 ? 26 * Math.sin(Math.PI * v) : 0, bx = lp(a[0], b[0], v), by = lp(a[1], b[1], k === 0 ? 1 - (1 - v) ** 1.5 : k === 17 ? v : v) - gr; const hit = (x: number, y: number) => WP.reduce((m, p) => (Math.hypot(p[0] - x, p[1] - y) < 74 ? Math.max(m, Math.exp(-fr(u - p[2]) * 26)) : m), 0);
    L(c, [[342, 824], [342, 170]], O, 15); L(c, [[342, 824], [342, 170]], '#ffcf3f', 6); PA(c, 'M342 170C342 96 300 34 208 34C100 34 30 90 30 190V560L120 660', null, O, 17); PA(c, 'M342 170C342 96 300 34 208 34C100 34 30 90 30 190V560L120 660', null, '#ff5f9a', 7); PA(c, 'M330 560L254 660', null, O, 17); PA(c, 'M330 560L254 660', null, '#ff5f9a', 7); A(5, (i) => { const g = fr(u * 4 - i * 0.2) < 0.35; P(c, [[158 + i * 0, 520 - i * 26], [186, 498 - i * 26], [214, 520 - i * 26], [186, 508 - i * 26]], g ? '#ffe96a' : '#6a42c4'); });
    [[84, 168, '#ffcf3f', 46], [288, 152, '#ff5f9a', 42], [184, 268, '#35c9e8', 50], [300, 300, '#7fe06a', 36], [78, 376, '#ff8a3c', 38]].forEach(([x, y, kk, r], i) => { const h = hit(x as number, y as number), rr = (r as number) * (1 + 0.2 * h); if (h > 0.1) A(8, (q) => { const an = (q / 8) * TAU; L(c, [[(x as number) + Math.cos(an) * (rr + 10), (y as number) + Math.sin(an) * (rr + 10)], [(x as number) + Math.cos(an) * (rr + 12 + 22 * h), (y as number) + Math.sin(an) * (rr + 12 + 22 * h)]], '#fff6a8', 7); }); C(c, x as number, y as number, rr, mx(kk as string, '#ffffff', h * 0.7), O, 8); C(c, x as number, y as number, rr * 0.66, '#ffffff', O, 6); const s = i % 2 ? 1 : -1; C(c, (x as number) - 8, (y as number) - 4, 4, O); C(c, (x as number) + 8, (y as number) - 4, 4, O); AR(c, x as number, (y as number) + 2, 9, 0.2, Math.PI - 0.2, O, 4); void s; });
    const f1 = Math.exp(-(((fr(u - 0.54 + 0.5) - 0.5) / 0.018) ** 2)), f2 = Math.exp(-(((fr(u - 0.535 + 0.5) - 0.5) / 0.018) ** 2)); for (const [x, s, f] of [[120, 1, f1], [254, -1, f2]] as [number, number, number][]) T(c, x, 668, s * (0.45 - 0.95 * f), 1, () => { PA(c, `M0 -15A15 15 0 0 0 0 15L${s * 58} 8A8 8 0 0 0 ${s * 58} -8Z`, '#ffe96a', O, 7); C(c, 0, 0, 6, O); }); R(c, 350, 720 + 24 * Math.max(0, kf(t, [[0.95, 0], [0.985, 1], [0.999, 1], [0.02, 0]].sort((p, q) => p[0] - q[0]))), 44, 110, 8, '#ff5f9a', O, 7); A(5, (i) => { const q = WP.length ? i * 0.006 : 0; void q; }); EL(c, bx + 6, by + 10, 19, 16, al(O, 0.5)); C(c, bx, by, 19, LG(c, bx - 14, by - 16, bx + 14, by + 16, '#ffffff', '#b9c3d8', '#6f7a96'), O, 6); C(c, bx - 6, by - 7, 5, '#ffffff'); c.restore(); R(c, -60, -436, 120, 13, 6, O); });
  R(c, 1180, 400, 420, 44, 22, O); R(c, 1180, 400, 420 * (0.25 + 0.6 * os(t, 1)), 44, 22, '#ff5f9a', O, 8); R(c, 1180, 400, 420, 44, 22, null, O, 8); R(c, 1180, 478, 260, 26, 13, '#ffffff', O, 7); GR(c, 0.05);
};

export const U0181PinballApp: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
