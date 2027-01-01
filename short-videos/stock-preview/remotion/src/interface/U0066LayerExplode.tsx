import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Skrin dipisah kepada lapisan reka bentuk isometrik. Teknik: isometrik. */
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
const GL = (c: Ctx, x: number, y: number, r: number, h: string, a = 0.5) => { c.fillStyle = RG(c, x, y, r, al(h, a), al(h, a * 0.35), al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };
const OP = (c: Ctx, a: number, f: () => void) => { if (a <= 0.003) return; const o = c.globalAlpha; c.globalAlpha = o * cl(a); f(); c.globalAlpha = o; };
const SE = (c: Ctx, x: number, y: number, a: number, b: number, o = 0.35, k = '#000000') => T(c, x, y, 0, a / 100, () => { c.fillStyle = RG(c, 0, 0, 100, al(k, o), al(k, o * 0.6), al(k, 0)); c.fillRect(-100, -100, 200, 200); }, b / 100);
let grain: HTMLCanvasElement | null = null;
const GR = (c: Ctx, a = 0.06) => { if (!grain) { grain = document.createElement('canvas'); grain.width = grain.height = 512; const g = grain.getContext('2d')!, d = g.createImageData(512, 512), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = r() < 0.5 ? 0 : 255; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grain, 'repeat')!; c.fillRect(0, 0, W, H); c.restore(); };
const ICD: Record<string, string> = {
  home: 'M-9 0L0-9L9 0V9H3V3H-3V9H-9Z', heart: 'M0 9C-14-1-9-9-4.500-9C-2-9 0-7 0-5C0-7 2-9 4.500-9C9-9 14-1 0 9Z', star: 'M0-10L3-3.500L10-3L4.500 1.500L6.500 9L0 5L-6.500 9L-4.500 1.500L-10-3L-3-3.500Z',
  bell: 'M-7 5C-5 3-6-2-5-5C-4-8 4-8 5-5C6-2 5 3 7 5ZM-2 7H2C2 9-2 9-2 7Z', play: 'M-6-9L9 0L-6 9Z', pause: 'M-7-8H-2V8H-7ZM2-8H7V8H2Z', chat: 'M-9-8H9V4H-1L-6 9V4H-9Z', pin: 'M0 10C-7 1-7-1-7-3A7 7 0 0 1 7-3C7-1 7 1 0 10ZM0-6A3 3 0 1 0 0 0A3 3 0 1 0 0-6Z',
  cloud: 'M-6 6A5 5 0 0 1-6-3A6 6 0 0 1 5-4A5 5 0 0 1 6 6Z', bolt: 'M2-10L-6 2H-1L-3 10L6-2H1Z', leaf: 'M-8 8C-9-4-2-9 9-9C9 2 4 9-5 6Z', bag: 'M-8-4H8L9 9H-9ZM-4-4C-4-11 4-11 4-4H2C2-8-2-8-2-4Z', drop: 'M0-10C5-3 7 0 7 3A7 7 0 0 1-7 3C-7 0-5-3 0-10Z',
  photo: 'M-10-8H10V8H-10ZM-7 5H7L2-3L-1 1L-3-1Z', note: 'M-3-9L8-9V5A3.500 3 0 1 1 5 2V-5H0V7A3.500 3 0 1 1-3 4Z', moon: 'M3-9A9 9 0 1 0 9 4A8 8 0 0 1 3-9Z', flag: 'M-7-10H-5V-8L8-5L-5 0V10H-7Z', cup: 'M-8-5H5V-3H8C10-3 10 4 5 3C4 7 2 8-1 8H-3C-7 8-8 4-8-5Z',
  sq: 'M-8-8H8V8H-8Z', dot: 'M0-7A7 7 0 1 0 0 7A7 7 0 1 0 0-7Z', tri: 'M0-9L9 8H-9Z', plane: 'M-10 1L10-9L3 10L-1 3Z', bars: 'M-9 9V1H-5V9ZM-2 9V-9H2V9ZM5 9V-4H9V9Z', gift: 'M-9-4H9V0H-9ZM-8 1H8V9H-8ZM-1-4C-9-12-9-4-1-4C9-12 9-4 1-4Z',
};
const IS = (ox: number, oy: number, u: number) => (x: number, y: number, z = 0): Pt => [ox + (x - y) * u * 0.866, oy + (x + y) * u * 0.5 - z * u];
const IT = (c: Ctx, q: (x: number, y: number, z?: number) => Pt, z: number, f: () => void) => { const o = q(0, 0, z), a = q(1, 0, z), b = q(0, 1, z); c.save(); c.transform(a[0] - o[0], a[1] - o[1], b[0] - o[0], b[1] - o[1], o[0], o[1]); f(); c.restore(); };

const q = IS(1180, 690, 110);
const draw = (c: Ctx, t: number) => {
  c.fillStyle = LG(c, 0, 0, W, H, '#eaf3ff', '#d5e6ff', '#bcd6ff'); c.fillRect(0, 0, W, H); GL(c, 380, 160, 900, '#ffffff', 0.9); const e = kf(t, [[0.05, 0], [0.32, 1], [0.64, 1], [0.9, 0]]), w = 2.5, h = 4; const s = q(0, 0, -0.5); SE(c, s[0], s[1] + 40, 520, 260, 0.35, '#24467f');
  const pl = (z: number, x0: number, y0: number, x1: number, y1: number, r: number, f: Paint, st?: Paint, th = 0) => { if (th) for (let i = 4; i >= 0; i--) IT(c, q, z - (th * i) / 4, () => R(c, x0, y0, x1 - x0, y1 - y0, r, mx('#5f8fd8', '#24467f', i / 5))); IT(c, q, z, () => R(c, x0, y0, x1 - x0, y1 - y0, r, f, st, 0.025)); };
  const Z = (i: number) => 0.06 + i * 0.05 + sm(e, i * 0.05, 0.75 + i * 0.05) * i * 1.02 + 0.03 * e * sn(t, 2, i * 0.15); const x0 = -w / 2, y0 = -h / 2;
  A(4, (i) => { if (e > 0.02) [[x0, y0 + h], [x0 + w, y0 + h], [x0 + w, y0]].forEach((p) => { c.setLineDash([9, 11]); L(c, [q(p[0], p[1], Z(i)), q(p[0], p[1], Z(i + 1))], al('#3f6fc0', 0.55 * e), 3); c.setLineDash([]); });
    const z = Z(i); if (i) OP(c, 0.2 * e, () => IT(c, q, Z(i - 1) + 0.02, () => R(c, x0 + 0.1, y0 + 0.1, w, h, 0.3, '#1b3566')));
    if (i === 0) { pl(z, x0, y0, x0 + w, y0 + h, 0.3, '#ffffff', undefined, 0.16); pl(z + 0.001, x0 + 0.08, y0 + 0.08, x0 + w - 0.08, y0 + h - 0.08, 0.24, LG(c, 0, y0, 0, y0 + h, '#3f7df2', '#7fb0ff')); } else if (i === 1) { OP(c, 0.35 + 0.35 * (1 - e) * 0, () => pl(z, x0, y0, x0 + w, y0 + h, 0.3, '#ffffff', '#ffffff')); IT(c, q, z, () => { A(4, (k) => R(c, x0 + 0.17 + k * 0.56, y0 + 0.1, 0.46, h - 0.2, 0.04, al('#ff7f66', 0.28 * sm(e, 0.1, 0.6)))); }); } else if (i === 2) { OP(c, e * 0.16, () => pl(z, x0, y0, x0 + w, y0 + h, 0.3, '#ffffff')); IT(c, q, z, () => { R(c, x0 + 0.17, y0 + 0.5, 2.16, 1.2, 0.16, '#ffffff'); A(2, (k) => R(c, x0 + 0.17 + k * 1.12, y0 + 1.86, 1.04, 0.92, 0.14, ['#ffd7cc', '#ffffff'][k])); R(c, x0 + 0.17, y0 + 2.94, 2.16, 0.5, 0.14, '#ffffff'); }); } else { OP(c, e * 0.14, () => pl(z, x0, y0, x0 + w, y0 + h, 0.3, '#ffffff')); IT(c, q, z, () => { R(c, x0 + 0.2, y0 + 0.2, 0.9, 0.14, 0.07, '#ffffff'); C(c, x0 + 2.16, y0 + 0.27, 0.13, '#ffd166'); C(c, x0 + 0.7, y0 + 1.1, 0.36, '#ff7f66'); R(c, x0 + 1.24, y0 + 0.86, 0.9, 0.15, 0.07, '#22345f'); R(c, x0 + 1.24, y0 + 1.13, 0.66, 0.1, 0.05, '#a9bde0'); R(c, x0 + 1.24, y0 + 1.33, 0.78, 0.1, 0.05, '#a9bde0'); T(c, x0 + 0.68, y0 + 2.3, 0, 0.025, () => PA(c, ICD.heart, '#ff7f66')); T(c, x0 + 1.8, y0 + 2.3, 0, 0.025, () => PA(c, ICD.bolt, '#3f7df2')); R(c, x0 + 0.3, y0 + 3.06, 1.2, 0.1, 0.05, '#a9bde0'); R(c, x0 + 0.3, y0 + 3.24, 0.8, 0.08, 0.04, '#d3def2'); R(c, x0 + 1.72, y0 + 3.07, 0.5, 0.24, 0.12, '#ff7f66'); A(4, (k) => C(c, x0 + 0.45 + k * 0.54, y0 + 3.7, 0.11, k ? '#ffffff' : '#ffd166')); }); } });
  A(4, (i) => { const p = q(x0, y0 + h, Z(i)), o = sm(e, 0.6, 0.95); OP(c, o, () => { L(c, [[p[0] - 20, p[1]], [p[0] - 150, p[1]]], '#3f6fc0', 3); C(c, p[0] - 20, p[1], 7, '#3f6fc0'); R(c, p[0] - 150 - 240, p[1] - 12, 220, 22, 11, ['#3f7df2', '#ff9d88', '#8fb0e6', '#22345f'][i]); }); }); GR(c, 0.03);
};

export const U0066LayerExplode: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
