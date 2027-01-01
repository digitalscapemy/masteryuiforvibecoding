import React, {useLayoutEffect, useRef} from 'react';
import {H, useT, W} from '../lib';

/** Kilang cip dengan tali sawat: cip bergerak, lampu kelip, asap. Teknik: pixel art. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ZP1 = 8, GW = 240, GH = 135;

const draw = (c: Ctx, t: number) => {
  const f12 = Math.floor(t * 120 + 1e-6), px = (x: number, y: number, w: number, h: number, k: string) => { c.fillStyle = k; c.fillRect(Math.round(x) * ZP1, Math.round(y) * ZP1, Math.round(w) * ZP1, Math.round(h) * ZP1); }; ['#1f1847', '#2f2260', '#4a2f7a', '#6f3f8a', '#a05590', '#d8748a', '#f2a07a'].forEach((k, i) => { px(0, i * 13, GW, 14, k); if (i) for (let x = 0; x < GW; x += 2) px(x + (i % 2), i * 13 - 1, 1, 1, k); }); for (let i = 0; i < 40; i++) if ((f12 + i * 7) % 40 > 6) px((i * 53) % GW, (i * 29) % 46, 1, 1, i % 4 ? '#d8c8ff' : '#fff0a8'); for (let y = -11; y < 12; y++) { const w = Math.floor(Math.sqrt(132 - y * y)); px(196 - w, 30 + y, w * 2, 1, y < 2 ? '#ffe9b0' : '#ffd08a'); } for (let i = 0; i < 20; i++) { const h = 14 + (i * 37) % 26, x = i * 13; px(x, 92 - h, 12, h + 4, '#3a2a66'); for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) if ((i * 3 + a * 5 + b * 7) % 4 < 2 && (f12 + i * 11 + a * 17 + b * 29) % 60 > 8) px(x + 2 + a * 3, 95 - h + b * 5, 2, 2, '#ffcf5a'); }
  for (const [x, h] of [[26, 52], [44, 44], [62, 58]]) { px(x, 84 - h + 6, 10, h, '#7a4a9a'); px(x, 84 - h + 6, 3, h, '#9a68ba'); px(x - 1, 84 - h + 4, 12, 4, '#c98ad0'); px(x, 84 - h + 14, 10, 3, '#f2a07a'); for (let k = 0; k < 7; k++) { const u = fr(Math.floor(fr(t * 2 + k / 7 + x * 0.01) * 40) / 40), r = 2 + Math.floor(u * 7), sx = x + 5 + Math.floor(u * 22 + 3 * Math.sin(u * 9 + k)), sy = 84 - h + 1 - Math.floor(u * 30); if (u < 0.92) for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); if (u < 0.6 || (y + k) % 2) px(sx - w, sy + y, w * 2 + 1, 1, y < 0 ? '#e8d4f0' : '#c0a0d4'); } } } px(12, 66, 150, 34, '#5a3a8a'); px(12, 66, 150, 3, '#8a5ab8'); for (let i = 0; i < 5; i++) for (let y = 0; y < 9; y++) px(14 + i * 30, 66 - y, 28 - y * 3, 1, y % 2 ? '#7a4aa8' : '#6a3f98'); for (let i = 0; i < 9; i++) { px(18 + i * 16, 74, 10, 9, '#2f2260'); px(19 + i * 16, 75, 8, 7, (f12 + i * 13) % 50 > 6 ? '#5fe0e8' : '#2f7a90'); px(19 + i * 16, 75, 8, 2, '#c8fbff'); }
  px(0, 98, GW, 40, '#241a4a'); px(0, 98, GW, 2, '#4a3a80'); for (let i = 0; i < 31; i++) px(i * 8, 130, 4, 2, '#3a2c68'); px(0, 112, GW, 5, '#4a4a6a'); px(0, 112, GW, 1, '#8a8ab0'); const off = Math.floor(t * 160 + 1e-6) % 8; for (let i = -1; i < 31; i++) { px(i * 8 + off, 113, 4, 2, '#2c2c48'); } for (let i = 0; i < 16; i++) { px(i * 16 + 2, 117, 6, 6, '#6a6a90'); px(i * 16 + 4, 119, 2, 2, (f12 >> 1) % 2 ? '#c8c8e8' : '#3a3a58'); } const mv = Math.floor(t * 160 + 1e-6) % 40; for (let i = -1; i < 7; i++) { const x = i * 40 + mv, st = x > 168 ? 3 : x > 110 ? 2 : x > 52 ? 1 : 0; px(x, 107, 16, 5, '#2f8a6a'); px(x, 107, 16, 1, '#5fc49a'); if (st > 0) { px(x + 3, 103, 10, 4, '#33334a'); px(x + 3, 103, 10, 1, '#6a6a8a'); } if (st > 1) { for (let k = 0; k < 4; k++) px(x + 4 + k * 2, 102, 1, 1, '#ffe08a'); } if (st > 2) { px(x + 5, 104, 6, 2, '#ffcf5a'); } }
  for (const [x, k] of [[62, '#ffcf5a'], [120, '#ff7a8a'], [178, '#5fe0e8']] as const) { const ph = ((mv + 40 - ((x - 8) % 40)) % 40) / 40, dn = ph < 0.16 || ph > 0.84 ? 6 : 0; px(x - 7, 82, 20, 5, '#6a6a90'); px(x - 7, 82, 20, 1, '#a8a8c8'); px(x, 87, 6, 7 + dn, k); px(x, 87, 2, 7 + dn, '#ffffff'); px(x - 2, 94 + dn, 10, 3, '#33334a'); if (dn) { px(x - 4, 99, 2, 2, '#ffffff'); px(x + 8, 98, 2, 2, '#fff0a8'); px(x + 2, 98, 2, 2, '#ffffff'); } px(x + 1, 76, 4, 6, '#4a4a6a'); } for (let i = 0; i < 6; i++) { px(206 + i * 2, 102 - i * 0, 0, 0, '#000000'); } px(214, 88, 26, 24, '#8a5ab8'); px(214, 88, 26, 3, '#c98ad0'); px(214, 102, 5, 10, '#1f1847'); px(224, 94, 10, 7, (f12 >> 2) % 2 ? '#8fff9a' : '#4ac46a');
};

export const Z0138PixelFab: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
