import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Robot piksel menyusun blok halaman. Teknik: pixel art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const os = (t: number, k = 1, ph = 0) => 0.5 - 0.5 * Math.cos(TAU * (k * t + ph));
const sm = (x: number, a = 0, b = 1) => { const u = cl((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint | null, s?: Paint | null, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint | null, s?: Paint | null, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const S = 12, px = (c: Ctx, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); };
const BK = [[84, 66, 30, 8, '#4f8df5'], [116, 66, 22, 8, '#ffb13c'], [84, 57, 16, 8, '#3fd08a'], [102, 57, 36, 8, '#8a6cf0'], [84, 42, 54, 14, '#ff6f8a'], [84, 35, 54, 6, '#e8ecff']] as [number, number, number, number, string][], r0 = mulberry32(8), SR = A(60, () => [Math.floor(r0() * 160), Math.floor(r0() * 60), r0()]);
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 150 + 1e-6) / 150; px(c, 0, 0, 160, 90, '#141a3c'); px(c, 0, 30, 160, 60, '#1b2350'); px(c, 0, 54, 160, 36, '#242f66'); SR.forEach((s) => { if (os(t, 3, s[2]) > 0.25) px(c, s[0], s[1], 1, 1, s[2] > 0.6 ? '#ffffff' : '#7f8fd8'); }); C(c, 18 * S, 16 * S, 0, '#fff'); [[14, 8, 8, 16], [12, 10, 12, 12], [10, 12, 16, 8]].forEach((q) => px(c, q[0], q[1], q[2], q[3], '#fff2c0')); px(c, 14, 12, 3, 3, '#e5d596'); px(c, 19, 16, 2, 2, '#e5d596');
  A(8, (i) => { const h = 8 + (i * 7) % 15; px(c, i * 21 - 4, 76 - h, 17, h, '#1a2148'); A(3, (k) => { if ((i + k) % 2) px(c, i * 21 + k * 5 - 1, 79 - h, 2, 2, '#ffd970'); }); }); px(c, 0, 76, 160, 14, '#3f9a5a'); px(c, 0, 76, 160, 2, '#63c777'); A(30, (i) => px(c, (i * 17) % 160, 80 + (i * 5) % 9, 3, 1, '#2f7d48'));
  px(c, 80, 30, 62, 46, '#0e1430'); px(c, 81, 31, 60, 2, '#3a4890'); A(3, (i) => px(c, 83 + i * 3, 31, 2, 1, ['#ff6f8a', '#ffb13c', '#3fd08a'][i])); px(c, 81, 33, 60, 42, '#1c2554');
  const n = 7, f = fr(t) * n, i0 = Math.floor(f), u = f - i0; BK.forEach((b, i) => { if (f > i + 0.5 && !(i0 === 6 && u > 0.35 + (5 - i) * 0.06)) { px(c, b[0], b[1], b[2], b[3], mx(b[4], '#000000', 0.25)); px(c, b[0], b[1], b[2] - 1, b[3] - 1, b[4]); px(c, b[0], b[1], b[2] - 1, 1, mx(b[4], '#ffffff', 0.45)); if (b[3] > 10) { px(c, b[0] + 4, b[1] + 4, 20, 2, '#ffffff'); px(c, b[0] + 4, b[1] + 8, 12, 1, '#ffd3db'); px(c, b[0] + 36, b[1] + 3, 12, 8, '#ffd3db'); } else if (b[3] > 6) px(c, b[0] + 3, b[1] + 3, b[2] * 0.5, 1, '#ffffff'); } });
  const ca = i0 < 6 && u < 0.5, b = BK[Math.min(5, i0)], x1 = b[0] - 2, px0 = 26, rx = i0 < 6 ? (u < 0.5 ? lp(px0, Math.min(x1, 96) - 14 + 14, sm(u, 0.02, 0.4)) : lp(Math.min(x1, 96), px0, sm(u, 0.55, 0.98))) : px0, mv = i0 < 6 && ((u > 0.04 && u < 0.38) || (u > 0.57 && u < 0.96)), wk = mv ? Math.floor(t * 75) % 2 : 0, dir = u < 0.5 ? 1 : -1, ry = 60 + (i0 === 6 ? (Math.floor(u * 10) % 2) * -2 : 0);
  if (ca) { const v = sm(u, 0.4, 0.5), bx = lp(rx + 8 - b[2] / 2, b[0], v), by = lp(ry - 2 - b[3], b[1], v); px(c, bx, by, b[2], b[3], mx(b[4], '#000000', 0.25)); px(c, bx, by, b[2] - 1, b[3] - 1, b[4]); px(c, bx, by, b[2] - 1, 1, mx(b[4], '#ffffff', 0.45)); px(c, rx - 1, ry - 2, 2, 6, '#9fb0d8'); px(c, rx + 14, ry - 2, 2, 6, '#9fb0d8'); } else { px(c, rx - 2, ry + 7, 2, 5, '#9fb0d8'); px(c, rx + 15, ry + 7, 2, 5, '#9fb0d8'); }
  px(c, rx + 1, ry, 13, 8, '#dfe7fb'); px(c, rx + 2, ry + 1, 11, 6, '#18224e'); px(c, rx + (dir > 0 ? 6 : 3), ry + 3, 2, 2, '#63f0c0'); px(c, rx + (dir > 0 ? 10 : 7), ry + 3, 2, 2, '#63f0c0'); px(c, rx + 1, ry + 9, 13, 5, '#ffb13c'); px(c, rx + 1, ry + 13, 13, 1, '#c9801a'); px(c, rx + 6, ry + 10, 3, 2, '#ffffff'); px(c, rx + 2, ry + 14, 4, 2 - wk, '#5a6690'); px(c, rx + 9, ry + 14, 4, 1 + wk, '#5a6690'); if (!ca) { px(c, rx + 7, ry - 3, 1, 3, '#9fb0d8'); px(c, rx + 6, ry - 5, 3, 2, Math.floor(t * 30) % 2 ? '#ff6f8a' : '#ffd970'); }
  px(c, 8, 68, 14, 8, '#7a4f2a'); px(c, 8, 68, 14, 1, '#b27f4a'); A(3, (i) => px(c, 9 + i * 4, 64 + (i % 2), 4, 4, [BK[(i0 + 1) % 6][4], BK[(i0 + 2) % 6][4], BK[(i0 + 3) % 6][4]][i])); px(c, 8, 72, 14, 1, '#5a3819');
};

export const U0090PixelBuilderBot: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
