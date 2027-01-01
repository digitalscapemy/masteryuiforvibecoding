import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, cam, clipP, Ctx, Cv, lg, mix, mod, poly, P3, rg, sm} from './kit1720';

/** Velodrom kosong: lampu siling dinyalakan satu demi satu, kilau merebak di papan kayu. */
const draw = (c: Ctx, t: number) => {
  const cm = cam([0, 0, 150], Math.PI + 0.02 * wave(t, 1), 0.05, 1000, 900, 960, 560), g = (p: P3[]) => clipP(cm, p, 30), N = 7;
  const on = (i: number) => { const p = mod(t + 0.45) * 10; return sm(0.5 + i * 0.7, 0.62 + i * 0.7, p) * (0.85 + 0.15 * Math.sin(Math.min(1, Math.max(0, p - 0.5 - i * 0.7)) * 26)) * (1 - sm(8.2 + i * 0.12, 9.1 + i * 0.12, p)); };
  const tot = arr(N, on).reduce((a, b) => a + b, 0) / N, warm = (x: number) => 0.1 + arr(N, (i) => on(i) * Math.exp(-(((x - (-400 + i * 620)) / 620) ** 2))).reduce((a, b) => a + b, 0) * 0.62;
  c.fillStyle = mix('#050507', '#1d1712', tot); c.fillRect(0, 0, W, H);
  const Z = (y: number) => { const a = Math.abs(y); return a < 420 ? 0 : (a - 420) * 0.62; }, LN = 34;
  // dinding hujung melengkung
  for (let i = 15; i >= 0; i--) { const x0 = -700 + i * 320, x1 = x0 + 320, w = Math.min(1, warm((x0 + x1) / 2));
    for (const s of [-1, 1]) { for (let j = 0; j < LN / 2; j++) { const y0 = s * (420 + j * 30), y1 = s * (450 + j * 30), k = w * (0.72 + 0.28 * Math.sin(j * 1.7 + i * 2.3)); const col = mix('#120a05', '#e6a559', k * (0.55 + 0.45 * (j / 17))); poly(c, g([[x0, y0, Z(y0)], [x1, y0, Z(y0)], [x1, y1, Z(y1)], [x0, y1, Z(y1)]]), col, mix(col, '#2a1608', 0.35), 1); } poly(c, g([[x0, s * 930, Z(930)], [x1, s * 930, Z(930)], [x1, s * 930, Z(930) + 110], [x0, s * 930, Z(930) + 110]]), mix('#0a0c12', '#f3efe6', w * 0.8)); for (let r = 0; r < 6; r++) poly(c, g([[x0, s * (960 + r * 90), 440 + r * 60], [x1, s * (960 + r * 90), 440 + r * 60], [x1, s * (1040 + r * 90), 440 + r * 60], [x0, s * (1040 + r * 90), 440 + r * 60]]), mix('#08090d', r % 2 ? '#5c6f8f' : '#4b5b78', w * 0.7)); }
    poly(c, g([[x0, -420, 0], [x1, -420, 0], [x1, 420, 0], [x0, 420, 0]]), mix('#06080c', '#3f6a8a', w * 0.85)); }
  for (const s of [-1, 1]) for (const [y, w, col] of [[432, 6, '#101114'], [500, 5, '#d8392f'], [640, 5, '#3a6fd0']] as const) poly(c, g([[-700, s * y, Z(y) + 1], [4400, s * y, Z(y) + 1], [4400, s * (y + w), Z(y + w) + 1], [-700, s * (y + w), Z(y + w) + 1]]), mix('#08080a', col, 0.2 + tot * 0.8));
  // garis penamat
  for (let i = 0; i < 20; i++) for (let j = 0; j < 2; j++) { const a = -930 + i * 93, b = a + 93; poly(c, g([[-60 + j * 50, a, Z(a) + 1], [-10 + j * 50, a, Z(a) + 1], [-10 + j * 50, b, Z(b) + 1], [-60 + j * 50, b, Z(b) + 1]]), mix('#050507', (i + j) % 2 ? '#ffffff' : '#15171c', 0.12 + 0.88 * Math.min(1, warm(-60)))); }
  const e = cm([4400, 0, 220]); c.fillStyle = mix('#06070a', '#6a4a2c', tot * 0.8); c.fillRect(e[0] - 220, e[1] - 110, 440, 190); c.fillStyle = mix('#0a0a0c', '#f5efe2', tot * 0.9); c.fillRect(e[0] - 90, e[1] - 70, 180, 54);
  // kekuda dan lampu
  for (let i = N - 1; i >= 0; i--) { const x = -400 + i * 620, k = on(i), q = arr(25, (j) => { const a = (j / 24) * Math.PI; return [x, -1500 * Math.cos(a), 620 + 380 * Math.sin(a)] as P3; }); poly(c, g(q).slice(0, 25), undefined, mix('#101218', '#8d7a63', k * 0.5 + tot * 0.2), Math.max(2, 26 * cm([x, 0, 900])[2]), false);
    for (let j = -2; j <= 2; j++) { const p = cm([x, j * 260, 940 - Math.abs(j) * 26]), w = 84 * p[2], r = 430 * p[2] * k; if (p[3] < 60 || r > 1600) continue; if (k > 0.02) { c.fillStyle = rg(c, p[0], p[1], r + 1, [[0, al('#fff0cc', 0.75 * k)], [0.25, al('#ffcf85', 0.28 * k)], [1, '#ffb55c00']]); c.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); } c.fillStyle = mix('#1c1e25', '#fffaf0', k); c.beginPath(); c.ellipse(p[0], p[1], w, w * 0.34, 0, 0, TAU); c.fill(); } }
  c.fillStyle = lg(c, 0, 700, 0, H, [[0, '#00000000'], [1, '#000000aa']]); c.fillRect(0, 700, W, 380);
};
export const P0835VelodromeLights: React.FC = () => <Cv draw={draw} />;
