import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Pixel art 240×135: kapsul perisai menembak kuman yang turun berbaris; letupan piksel, kuman baru turun. */
const PW = 240, PH = 135, r = mulberry32(331);
const G: Record<string, string[]> = {
  a: ['..#..#..#..', '...#####...', '..#######..', '.##o###o##.', '###########', '.#########.', '..#######..', '.#..#.#..#.', '#...#.#...#'],
  b: ['#..........#', '.##########.', '##.##..##.##', '############', '.##########.', '..#..##..#..', '.#........#.'],
  c: ['....##....', '..######..', '.########.', '##o####o##', '##########', '.##.##.##.', '#..#..#..#', '.#......#.'],
};
const COL: Record<string, [string, string]> = {a: ['#ff5d8f', '#ffd0df'], b: ['#8cff6b', '#1b5e2a'], c: ['#b388ff', '#f0e4ff']};
const SHIP = ['.....ww.....', '....wggw....', '....wggw....', '...wwggww...', '..wwggggww..', '.wwwwggwwww.', 'wwwwwggwwwww', 'wbwwwwwwwwbw', 'wb.wbbbbw.bw', '....y..y....'];
const ST = Array.from({length: 70}, () => ({x: Math.floor(r() * PW), y: Math.floor(r() * PH), k: 1 + Math.floor(r() * 2), p: r(), c: r()}));
const COLS = 9, ROWS = 4, KIND = ['a', 'c', 'b', 'a'];
// setiap 1/8 loop satu tembakan; sasaran ditentukan, kembali selepas setengah loop
const SHOT = Array.from({length: 8}, (_, i) => ({c: [4, 1, 7, 2, 6, 3, 0, 5][i], row: 3 - (i % 2), t: i / 8 + 0.03}));

export const D331PixelDefender: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(16, 0, 0, 16, 0, 0);
    const px = (x: number, y: number, w: number, h: number, c: string) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), w, h); };
    ['#0b0a22', '#0d0c2a', '#110f33', '#17133d', '#1f1849'].forEach((c, i) => px(0, i * 27, PW, 27, c));
    ST.forEach((s) => { const y = (s.y + t * PH * s.k) % PH; px(s.x, y, 1, 1, Math.sin(TAU * (t * 3 + s.p)) > -0.3 ? (s.c < 0.3 ? '#7fe9ff' : s.c < 0.6 ? '#ff9ec4' : '#fff') : '#4b4480'); });
    const spr = (m: string[], x: number, y: number, f: (ch: string) => string | null) => m.forEach((l, j) => [...l].forEach((ch, i) => { const c = f(ch); if (c) px(x + i, y + j, 1, 1, c); }));
    const sw = Math.round(9 * Math.sin(TAU * t)), step = Math.floor(t * 40) % 2, gx = (c: number) => 31 + c * 19 + sw, gy = (q: number) => 31 + q * 14 + Math.round(2 * Math.sin(TAU * t * 2));
    const seen = (tt: number) => { const s = Math.abs(tt); return s; };
    for (let q = 0; q < ROWS; q++) for (let c = 0; c < COLS; c++) {
      const s = SHOT.find((o) => o.c === c && o.row === q); let y = gy(q), hide = false;
      if (s) { const u = (((t - s.t - 0.055) % 1) + 1) % 1; if (u < 0.42) hide = true; else if (u < 0.6) y -= Math.round((1 - (u - 0.42) / 0.18) * (y + 14)); }
      if (hide) continue; const k = KIND[q], m = G[k], x = gx(c) - Math.floor(m[0].length / 2); spr(m, x, y + (step && (c + q) % 2 ? 1 : 0), (ch) => (ch === '#' ? COL[k][0] : ch === 'o' ? COL[k][1] : null)); px(x + 2, y + 2, 2, 1, COL[k][1]);
    }
    // kapal ikut sasaran
    const T = SHOT.map((s) => 31 + s.c * 19 + 9 * Math.sin(TAU * (s.t + 0.055))), n = t * 8, i0 = ((Math.floor(n - 0.24) % 8) + 8) % 8, f = (((n - 0.24) % 1) + 1) % 1, e = f < 0.12 ? 0 : Math.min(1, (f - 0.12) / 0.6), ee = e * e * (3 - 2 * e), sx = T[i0] + (T[(i0 + 1) % 8] - T[i0]) * ee;
    SHOT.forEach((s, i) => { const u = (((t - s.t) % 1) + 1) % 1; const ty = gy(s.row) + 6; if (u < 0.055) { const y = 112 - (112 - ty) * (u / 0.055); px(T[i] - 1, y - 5, 3, 8, '#7fe9ff'); px(T[i], y - 6, 1, 10, '#fff'); } const b = u - 0.055; if (b > 0 && b < 0.07) { const d = 2 + (b / 0.07) * 13; for (let a = 0; a < 12; a++) { const an = (a / 12) * TAU; px(T[i] + Math.cos(an) * d, ty + Math.sin(an) * d, b < 0.035 ? 2 : 1, b < 0.035 ? 2 : 1, a % 3 ? '#ffe66b' : '#fff'); } if (b < 0.025) px(T[i] - 3, ty - 3, 7, 7, '#fff'); } });
    spr(SHIP, sx - 6, 111, (ch) => ({w: '#f4f7ff', g: '#35d49a', b: '#4b7dff', y: step ? '#ffb347' : '#ff6b4a'} as Record<string, string>)[ch] ?? null); px(sx - 1, 121, 2, 3 + step * 2, '#ffe66b');
    // perisai & tanah sel
    [38, 96, 154, 212].forEach((x, k) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 18; i++) { if ((j === 0 && (i < 3 || i > 14)) || (j === 1 && (i < 1 || i > 16)) || (j > 4 && i > 5 && i < 12)) continue; px(x - 9 + i, 98 + j - 2, 1, 1, (i + j + Math.floor(t * 20) + k) % 9 === 0 ? '#b6ffe3' : j < 2 ? '#5fe8b8' : '#2aa87c'); } });
    for (let x = 0; x < PW; x++) { const h = Math.round(5 + 2 * Math.sin((x / PW) * TAU * 3) + 1.5 * Math.sin((x / PW) * TAU * 7)); px(x, PH - h, 1, h, '#c43a5c'); px(x, PH - h, 1, 1, '#ff8fa8'); }
    for (let i = 0; i < 3; i++) { const X = 6 + i * 11; [[0, 1, 2, 2], [4, 1, 2, 2], [-1, 2, 8, 2], [0, 4, 6, 1], [1, 5, 4, 1], [2, 6, 2, 1]].forEach(([a, b, w, h]) => px(X + a, 3 + b, w, h, i < 2 || Math.sin(TAU * t * 4) > 0 ? '#ff5d8f' : '#5a2a4a')); }
    for (let i = 0; i < 26; i++) px(PW - 60 + i * 2, 5, 1, 4, i / 26 < 0.55 + 0.35 * Math.sin(TAU * t) ? '#35d49a' : '#2c2a5a'); seen(0);
    g.fillStyle = 'rgba(0,0,0,.13)'; for (let y = 0; y < PH; y++) g.fillRect(0, y + 0.75, PW, 0.25);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
