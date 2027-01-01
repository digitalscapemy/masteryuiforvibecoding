import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W} from '../lib';

/** Tali sawat piksel mengisih kad ikut bentuk. Teknik: pixel art. */
type Ctx = CanvasRenderingContext2D;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const lp = (a: number, b: number, u: number) => a + (b - a) * u;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mx = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(lp(v, q[i], cl(u))).toString(16).padStart(2, '0')).join(''); };
const T = (c: Ctx, x: number, y: number, r: number, k: number, f: () => void, ky = k) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, ky); f(); c.restore(); };

const S = 12, px = (c: Ctx, x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); };
const KC = ['#ff9a3c', '#3fd6e8', '#ff5f8f'], GX = [66, 94, 122], SEQ = [0, 2, 1, 1, 0, 2];
const shp = (c: Ctx, x: number, y: number, s: number) => { const p = [['.###.', '#####', '#####', '#####', '.###.'], ['#####', '#####', '#####', '#####', '#####'], ['..#..', '..#..', '.###.', '.###.', '#####']][s]; p.forEach((r, j) => r.split('').forEach((q, i) => { if (q === '#') px(c, x + i, y + j, 1, 1, '#ffffff'); })); };
const card = (c: Ctx, x: number, y: number, s: number) => { px(c, x, y, 13, 11, '#1a1038'); px(c, x + 1, y + 1, 11, 9, KC[s]); px(c, x + 1, y + 9, 11, 1, mx(KC[s], '#000000', 0.3)); px(c, x + 1, y + 1, 11, 1, mx(KC[s], '#ffffff', 0.5)); shp(c, x + 4, y + 3, s); };
const draw = (c: Ctx, t0: number) => {
  const t = Math.floor(t0 * 150 + 1e-6) / 150; px(c, 0, 0, 160, 90, '#2b1a5a'); px(c, 0, 40, 160, 50, '#241549'); A(10, (i) => { px(c, 4 + i * 17, 6, 10, 14, '#3a2774'); px(c, 5 + i * 17, 7, 8, 12, '#4a3490'); px(c, 5 + i * 17, 7, 8, 2, '#6a52b8'); }); A(160, (i) => { if (i % 4 === 0) px(c, i, 39, 2, 1, '#4a3490'); });
  const Y = 50, n = 6; px(c, 0, Y, 160, 6, '#151030'); px(c, 0, Y + 1, 160, 4, '#5c5f86'); A(24, (i) => px(c, Math.floor(fr(i / 24 + t * 6 / 24 * 4) * 168) - 6, Y + 1, 2, 4, '#7d81ad')); A(12, (i) => { px(c, 3 + i * 14, Y + 6, 5, 4, '#151030'); px(c, 4 + i * 14 + Math.floor(t * 60) % 2, Y + 7, 2, 2, '#9aa0cc'); });
  GX.forEach((g, i) => { px(c, g - 2, Y - 1, 17, 8, '#151030'); px(c, g, Y, 13, 7, '#0c0820'); px(c, g - 4, 74, 21, 16, mx(KC[i], '#000000', 0.35)); px(c, g - 4, 74, 21, 2, KC[i]); px(c, g - 2, 78, 17, 10, mx(KC[i], '#000000', 0.55)); shp(c, g + 4, 80, i); });
  A(n, (i) => { const u = fr(t + i / n), s = SEQ[i], x0 = -16, sp = 190, gx = GX[s], tg = (gx - x0) / sp, x = x0 + u * sp, d = (u - tg) * 10; if (d < 0) { const nr = tg - u; card(c, x, Y - 11, s); if (nr < 0.07) { const a = Math.sin(Math.PI * (1 - nr / 0.07)); px(c, gx + 5, 24, 3, 6 + a * 6, '#8f93bd'); px(c, gx + 1, 29 + a * 7, 11, 3, '#ffd84d'); } } else if (d < 1) { const y = Y - 11 + d * d * 40; if (y < 76) { c.save(); c.beginPath(); c.rect((gx) * S, 0, 13 * S, 74 * S); c.clip(); card(c, gx, y, s); c.restore(); } } });
  GX.forEach((g, i) => { px(c, g + 3, 20, 7, 6, '#151030'); px(c, g + 4, 21, 5, 4, KC[i]); const near = SEQ.some((s, k) => { const u = fr(t + k / n), tg = (GX[i] + 16) / 190; return s === i && u > tg && u < tg + 0.1; }); px(c, g - 4, 72, 21, 1, near ? '#ffffff' : mx(KC[i], '#ffffff', 0.4)); if (near) A(5, (k) => px(c, g - 2 + k * 4, 66 + ((k * 3 + Math.floor(t * 75)) % 5), 1, 1, '#ffd84d')); }); px(c, 48, 22, 90, 1, '#151030'); px(c, 48, 21, 90, 1, '#8f93bd');
  px(c, 0, 26, 24, 24, '#151030'); px(c, 0, 27, 23, 23, '#7a4fd0'); px(c, 0, 27, 23, 2, '#a67ff0'); px(c, 15, 36, 9, 15, '#0c0820'); A(3, (i) => px(c, 3 + i * 4, 31, 2, 2, KC[(i + Math.floor(t * 30)) % 3])); px(c, 3, 38, 9, 1, '#a67ff0'); px(c, 3, 41, 7, 1, '#a67ff0');
};

export const U0082CardSortingLine: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1; c.setLineDash([]);
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
