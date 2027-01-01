import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Gelang kemajuan sepusat terisi pada kadar berlainan. Teknik: 3D plastik lembut. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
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
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number | number[], f?: Paint | null, s?: Paint | null, l = 2) => { c.beginPath(); c.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); FS(c, f, s, l); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const AR = (c: Ctx, x: number, y: number, r: number, a0: number, a1: number, s: Paint, w: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a0, a1); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const ks = (g: CanvasGradient, k: string[]) => { k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => ks(c.createLinearGradient(x0, y0, x1, y1), k);
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => ks(c.createRadialGradient(x, y, 0, x, y, r), k);
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };

const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#ffffff', '#f2f4f8', '#dfe4ec'); c.fillRect(0, 0, W, H); const X = 1260, Y = 540, RG0 = [[410, '#ff5a5f', 0, 1], [308, '#ffc12e', 0.12, 1], [206, '#2f9bff', 0.24, 2], [112, '#2fcf9a', 0.3, 1]] as [number, string, number, number][]; SE(c, X + 36, Y + 60, 560, 540, 0.3, '#4a5a78');
  RG0.forEach(([r, k, p, m], i) => { const w = 78; C(c, X + 6, Y + 14, r, null, al('#4a5a78', 0.18), w + 8); C(c, X, Y, r, null, '#e6eaf1', w); C(c, X, Y - 4, r, null, '#f6f8fb', w - 16); AR(c, X, Y, r + w / 2 - 4, 0.3, 2.4, al('#ffffff', 0.9), 5); AR(c, X, Y, r - w / 2 + 5, 3.5, 5.6, al('#b9c3d4', 0.5), 5); const v = m > 1 ? kf(t, [[0.02, 0.12], [0.24, 0.72], [0.5, 0.3], [0.76, 0.9], [0.96, 0.12]]) : kf(t + p, [[0.04, 0.1], [0.46, [0.82, 0.94, 0, 0.7][i]], [0.6, [0.82, 0.94, 0, 0.7][i]], [0.96, 0.1]]), a0 = -Math.PI / 2, a1 = a0 + v * TAU, N = 48; AR(c, X + 4, Y + 11, r, a0, a1, al(mx(k, '#1a0a20', 0.5), 0.28), w - 18); for (let q = 0; q < N; q++) { const b0 = lp(a0, a1, q / N), b1 = lp(a0, a1, Math.min(1, (q + 1.25) / N)), u = q / N; c.lineCap = q === 0 || q === N - 1 ? 'round' : 'butt'; AR(c, X, Y, r, b0, b1, mx(mx(k, '#ffffff', 0.28), mx(k, '#3a0a30', 0.08), u), w - 16); } c.lineCap = 'round'; AR(c, X, Y - 2, r + 17, a0 + 0.04, a1 - 0.02, al('#ffffff', 0.42), 9); const e = [X + Math.cos(a1) * r, Y + Math.sin(a1) * r]; SE(c, e[0] + 8, e[1] + 12, 52, 50, 0.4, '#2a1030'); C(c, e[0], e[1], 36, LG(c, e[0] - 24, e[1] - 28, e[0] + 24, e[1] + 28, '#ffffff', '#dfe4ec')); C(c, e[0], e[1], 14, k); });
  A(4, (i) => { const y = 350 + i * 108; C(c, 200, y, 26, LG(c, 180, y - 24, 220, y + 24, mx(RG0[i][1], '#ffffff', 0.4), RG0[i][1])); R(c, 250, y - 18, [300, 250, 210, 170][i], 20, 10, '#56627a'); R(c, 250, y + 12, [190, 160, 130, 110][i], 11, 5, '#c3cbd8'); }); GR(c, 0.03);
};

export const U0125ConcentricProgress: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
