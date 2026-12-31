import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** Pixel art: lima hati nyawa terisi satu demi satu di atas padang malam, titisan darah melantun, bintang berkelip. */
const PX = 12, C = 160, RW = 90; // grid 160x90
const HEART = ['.11...11.', '1221.1221', '123222221', '122222221', '.1222221.', '..12221..', '...121...', '....1....'];
const DROP = ['...1...', '..121..', '..121..', '.12221.', '1232221', '1322221', '1222221', '.12221.', '..111..'];
const CLOUD = ['....1111....', '..11111111..', '.1111111111.', '111111111111'];
export const D118PixelLives: React.FC = () => {
  const t = (useT() + 0.75) % 1, ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2 * PX, 0, 0, 2 * PX, 0, 0);
    const f = Math.floor(t * 120 + 1e-6), T = f / 120; // 12 fps gaya permainan
    const p = (x: number, y: number, c: string, w = 1, h = 1) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    ['#10133a', '#151a4a', '#1c225c', '#262b6e', '#33357f', '#443f8e', '#584a9b', '#7056a4'].forEach((c, i) => p(0, i * 9, c, C, 10));
    for (let y = 9; y < 72; y += 9) for (let x = 0; x < C; x += 2) p(x + ((y / 9) % 2), y - 1, ['#10133a', '#151a4a', '#1c225c', '#262b6e', '#33357f', '#443f8e', '#584a9b'][y / 9 - 1]);
    for (let i = 0; i < 46; i++) { const x = (i * 61) % C, y = (i * 37) % 46, on = (f + i * 13) % 40; p(x, y, on < 5 ? '#ffffff' : '#8d90d6'); if (on < 3 && i % 5 === 0) { p(x - 1, y, '#b9bcf2'); p(x + 1, y, '#b9bcf2'); p(x, y - 1, '#b9bcf2'); p(x, y + 1, '#b9bcf2'); } }
    const spr = (S: string[], x: number, y: number, pal: string[], s = 1) => S.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') p(x + i * s, y + j * s, pal[+c - 1], s, s); }));
    for (let i = 0; i < 4; i++) { const x = ((i * 48 + T * 192) % 192) - 20; spr(CLOUD, x, 42 + (i % 2) * 6, ['#6a5fb0'], 1); }
    // bukit
    for (let x = 0; x < C; x++) { const h = Math.round(9 + 5 * Math.sin(x / 13) + 3 * Math.sin(x / 5.5)), h2 = Math.round(4 + 3 * Math.sin(x / 9 + 2)); p(x, 72 - h, '#2f2a68', 1, h + 4); p(x, 73 - h2, '#3f3a80', 1, h2 + 2); }
    p(0, 73, '#49c48f', C, 3); p(0, 76, '#2c8f74', C, 2); p(0, 78, '#6a3b54', C, 12); for (let x = 0; x < C; x += 8) for (let y = 78; y < 90; y += 6) { p(x + ((y / 6) % 2) * 4, y, '#532b45', 7, 1); p(x + ((y / 6) % 2) * 4, y, '#532b45', 1, 6); } for (let x = 1; x < C; x += 5) p(x, 72 - ((x + f) % 24 < 3 ? 1 : 0), '#49c48f', 1, 2);
    // hati nyawa besar
    const N = 5, S = 2;
    for (let i = 0; i < N; i++) {
      const st = 0.06 + i * 0.13, fl = Math.min(1, Math.max(0, (T - st) / 0.1)), end = T > 0.9 ? Math.min(1, (T - 0.9) / 0.09) : 0, k = Math.max(0, fl - end), hop = fl > 0 && fl < 1 ? Math.round(3 * Math.sin(Math.PI * fl)) : k === 1 && (f + i * 3) % 20 < 3 ? 1 : 0, x = 32 + i * 21, y = 16 - hop;
      HEART.forEach((r, j) => [...r].forEach((c, m) => { if (c === '.') return; const lit = 8 - j <= Math.round(k * 8); p(x + m * S, y + j * S, c === '1' ? (lit ? '#7d1038' : '#23265c') : c === '3' ? (lit ? '#ffd9dc' : '#5a5fa6') : lit ? (j < 4 ? '#ff4c61' : '#e02a4c') : '#3a3f82', S, S); }));
      if (fl > 0.1 && fl < 1) for (let q = 0; q < 6; q++) { const a = q * 1.05, d = 6 + fl * 9; p(x + 9 + Math.cos(a) * d, y + 8 + Math.sin(a) * d, q % 2 ? '#ffe27a' : '#ff9fb0', 1, 1); }
    }
    // titisan darah melompat melepasi kotak + kesan mendarat
    const run = (T * 7 + 0.625) % 1, jy = Math.round(20 * 4 * run * (1 - run) * 0.7), dx = 74, sq = run < 0.08 || run > 0.92; p(dx - 1, 72, '#2c8f74', 13, 1);
    DROP.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') p(dx + i * 1.6, 72 - 14 - jy + j * 1.6 + (sq && jy < 2 && j < 4 ? 1 : 0), ['#7d1038', '#ff3f58', '#ffc6cc'][+c - 1], 2, 2); }));
    p(dx + 3, 67 - jy, '#2a0b22', 1, 2); p(dx + 7, 67 - jy, '#2a0b22', 1, 2);
    for (let i = 0; i < 7; i++) { const x = ((i * 32 - T * 224) % 224 + 224) % 224 - 24; if (i % 2) { p(x, 67, '#3bbf9a', 8, 5); p(x, 67, '#bff5df', 8, 1); p(x + 3, 68, '#ffffff', 2, 3); p(x + 2, 69, '#ffffff', 4, 1); } else { const s = [1, 3, 4, 3][Math.floor(f / 3) % 4]; p(x + 2 - s / 2, 58, '#ffcf4a', s, 5); p(x + 2 - s / 2, 58, '#fff1a8', 1, 5); } }
  }, [t]);
  return <AbsoluteFill style={{background: '#10133a'}}><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
