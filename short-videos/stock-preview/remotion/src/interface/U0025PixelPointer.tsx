import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Penunjuk anak panah piksel menekan butang. Teknik: pixel art. */
type Ctx = CanvasRenderingContext2D;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sn = (t: number, k = 1, ph = 0) => Math.sin(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const kf = (t: number, k: number[][]) => { let q = fr(t), i = -1; k.forEach((v, j) => { if (v[0] <= q) i = j; }); if (i < 0) { i = k.length - 1; q += 1; } const e = i === k.length - 1, b = k[e ? 0 : i + 1]; return lp(k[i][1], b[1], sm(q, k[i][0], b[0] + (e ? 1 : 0))); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const al = (h: string, a: number) => `rgba(${hx(h).join(',')},${cl(a)})`;
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const S = 12, r0 = mulberry32(9), DT = A(90, () => [Math.floor(r0() * 160), Math.floor(r0() * 90), r0()]), AW = ['X', 'XX', 'XoX', 'XooX', 'XoooX', 'XooooX', 'XoooooX', 'XooooooX', 'XoooooooX', 'XooooooooX', 'XoooooXXXXX', 'XooXooX', 'XoX XooX', 'XX  XooX', 'X    XooX', '     XooX', '      XX'];
const px = (c: Ctx, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); };
const box = (c: Ctx, x: number, y: number, w: number, h: number, k: string) => { px(c, x + 1, y, w - 2, h, k); px(c, x, y + 1, w, h - 2, k); };
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 120 + 1e-6) / 120; px(c, 0, 0, 160, 90, '#2a1d55'); A(20, (i) => { px(c, i * 8, 0, 1, 90, '#33246a'); }); A(12, (i) => px(c, 0, i * 8, 160, 1, '#33246a')); DT.forEach((d) => { if (os(t, 3, d[2]) > 0.35) px(c, d[0], d[1], 1, 1, ['#6b54b8', '#39d0c4', '#ffd84d'][Math.floor(d[2] * 3)]); });
  px(c, 0, 76, 160, 14, '#1c1240'); px(c, 0, 75, 160, 1, '#5a44a6'); A(7, (i) => { box(c, 6 + i * 13, 79, 9, 8, ['#39d0c4', '#ff6f91', '#ffd84d', '#7a8cff', '#ff9b4a', '#8be36a', '#c9b8ff'][i]); px(c, 8 + i * 13, 81, 5, 1, al('#ffffff', 0.7)); });
  const pr = (fr(t) > 0.36 && fr(t) < 0.42) || (fr(t) > 0.48 && fr(t) < 0.54), o = pr ? 3 : 0, bx = 50, by = 44; box(c, bx + 2, by + 7, 60, 20, '#120a2e'); box(c, bx, by + 5, 60, 20, '#14807c'); box(c, bx, by + o, 60, 20, pr ? '#2bb5ab' : '#39d0c4'); px(c, bx + 2, by + 1 + o, 56, 2, '#a2fff2'); px(c, bx + 1, by + 17 + o, 58, 1, '#22a198'); px(c, bx + 12, by + 8 + o, 26, 4, '#ffffff'); px(c, bx + 41, by + 9 + o, 6, 2, '#ffffff'); A(3, (i) => { px(c, bx + 44 + i, by + 7 + i + o, 1, 1, '#ffffff'); px(c, bx + 44 + i, by + 12 - i + o, 1, 1, '#ffffff'); });
  [0.37, 0.49].forEach((s, j) => { const u = (fr(t) - s) / 0.22; if (u > 0 && u < 1) A(20, (i) => { const a = (i / 20) * TAU + j * 0.15, d = 8 + 34 * (1 - (1 - u) ** 2), z = u < 0.5 ? 2 : 1; px(c, 80 + Math.cos(a) * d * 1.25, 54 + Math.sin(a) * d * 0.72, z, z, ['#ffd84d', '#ff6f91', '#ffffff', '#39d0c4'][i % 4]); }); });
  const mx0 = kf(t, [[0, 128], [0.1, 128], [0.32, 76], [0.6, 76], [0.86, 128]]), my = kf(t, [[0, 20], [0.1, 20], [0.32, 53], [0.6, 53], [0.86, 20]]) + (pr ? 2 : 0) + Math.round(sn(t, 2) * 0.8) * (fr(t) < 0.1 || fr(t) > 0.88 ? 1 : 0); AW.forEach((r, j) => r.split('').forEach((q, i) => { if (q !== ' ') px(c, mx0 + i + 1, my + j + 2, 1, 1, al('#120a2e', 0.55)); })); AW.forEach((r, j) => r.split('').forEach((q, i) => { if (q !== ' ') px(c, mx0 + i, my + j, 1, 1, q === 'X' ? '#120a2e' : '#ffffff'); }));
};

export const U0025PixelPointer: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
