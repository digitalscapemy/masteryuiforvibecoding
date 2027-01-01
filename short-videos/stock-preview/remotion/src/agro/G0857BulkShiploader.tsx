// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave} from '../lib';
import {Scene, PI, sin, cos, fr, lp, al, pt, P, C, R, L, at, clip, grain, N, line, fill, steam} from './G0801CaneRollers';

/* poster geometri: pemuat kapal menuang bijirin */
const NV = '#10254a', GD = '#f2b233', RD = '#e0452f', CR = '#f6ead0', BLU = '#2a5c9a';
const BG = (c) => { fill(c, CR); C(c, 480, 330, 210, '#f7cf7a'); C(c, 480, 330, 150, GD); N(5, (i) => R(c, 0, 250 + i * 46, 980 - i * 90, 9 + i * 3, CR)); R(c, 0, 690, W, 400, BLU); P(c, [[1380, 690], [W, 690], [W, H], [1380, H]], '#8a93a0'); P(c, [[1380, 690], [1440, 690], [1440, H], [1380, H]], '#6b7480'); R(c, 1380, 680, 560, 22, NV); N(3, (i) => { const x = 1590 + i * 130; R(c, x, 330, 112, 354, i % 2 ? '#fff6e0' : '#e9dcc0'); R(c, x + 74, 330, 38, 354, al(NV, 0.15)); c.beginPath(); c.arc(x + 56, 330, 56, PI, 0); pt(c, RD); L(c, x, 430, x + 112, 430, al(NV, 0.25), 4); L(c, x, 540, x + 112, 540, al(NV, 0.25), 4); }); };
const DRAW = (c, t) => {
  const fill0 = 0.5 - 0.5 * cos(TAU * t), dy = 16 * fill0 + 5 * wave(t, 2), sw = 130 * sin(TAU * t);
  N(2, (m) => N(1, () => { const x = (fr(t) + m - 1) * W; }));
  // kapal
  at(c, 0, dy, 0.004 * wave(t, 2, 0.2), 1, () => { P(c, [[70, 640], [1330, 640], [1290, 900], [200, 900]], NV); P(c, [[70, 640], [1330, 640], [1322, 690], [92, 690]], '#1c3a6e'); P(c, [[156, 830], [1302, 830], [1290, 900], [200, 900]], RD); R(c, 180, 430, 160, 212, CR); R(c, 204, 380, 112, 54, '#fff6e0'); N(4, (i) => R(c, 212 + i * 26, 394, 17, 22, NV)); N(3, (j) => N(4, (i) => C(c, 206 + i * 36, 480 + j * 50, 9, NV))); R(c, 120, 350, 48, 292, RD); R(c, 120, 384, 48, 26, CR); steam(c, 144, 344, t, 6, 180, 50, '#8a93a0', 0.5, 2, 3);
    // ruang kargo terbuka (keratan)
    N(3, (i) => { const x = 420 + i * 290; R(c, x, 600, 250, 44, '#8a93a0'); R(c, x, 592, 250, 14, '#c9ced6'); }); N(3, (i) => { const x = 420 + i * 290, on = i === 1; const h = on ? 34 + 76 * fill0 : [86, 0, 70][i]; clip(c, (c) => c.rect(x + 10, 400, 230, 196), () => { c.beginPath(); c.moveTo(x - 20, 600); c.lineTo(x + 125 + (on ? sw * 0.45 : 0), 600 - h); c.lineTo(x + 270, 600); pt(c, GD); c.beginPath(); c.moveTo(x + 125 + (on ? sw * 0.45 : 0), 600 - h); c.lineTo(x + 270, 600); c.lineTo(x + 125, 600); pt(c, '#d9931f'); }); }); N(16, (i) => C(c, 250 + i * 68, 740, 8, CR)); });
  // ombak
  N(6, (j) => { const y = 860 + j * 44; line(c, (x) => y + 13 * sin(TAU * (x / 240 + (j % 2 ? 2 : -2) * t) + j), j % 2 ? '#5a96cf' : '#1d4680', 14, -20, 1400, 12); });
  R(c, 1380, 690, 60, 400, '#6b7480'); R(c, 1440, 702, 500, 400, '#8a93a0'); N(5, (i) => R(c, 1396, 760 + i * 66, 28, 30, NV, 6));
  // menara pemuat
  P(c, [[1440, 690], [1560, 690], [1530, 220], [1470, 220]], RD); P(c, [[1510, 690], [1560, 690], [1530, 220], [1500, 220]], '#a82c1c'); N(6, (i) => { const y = 260 + i * 72; L(c, 1470 - i * 5, y, 1530 + i * 5, y + 60, CR, 7); L(c, 1530 + i * 5, y, 1470 - i * 5, y + 60, CR, 7); }); R(c, 1440, 180, 120, 60, NV, 8);
  const tx = 835 + sw * 0.45, ty = 250; P(c, [[1500, 190], [1500, 238], [tx - 20, ty + 20], [tx - 20, ty - 24]], NV); N(12, (i) => { const u = i / 12, x = lp(1490, tx, u), y = lp(214, ty - 2, u); L(c, x, y - 20, x - 26, y + 20, '#5a7cb4', 5); }); c.setLineDash([30, 22]); c.lineDashOffset = -t * 52 * 9; L(c, 1480, 176, tx, ty - 36, GD, 15); c.setLineDash([]); L(c, 1500, 180, lp(1500, tx, 0.7), lp(190, ty, 0.7) - 20, NV, 6);
  P(c, [[tx - 36, ty - 30], [tx + 40, ty - 30], [tx + 24, ty + 120], [tx - 22, ty + 120]], RD); P(c, [[tx + 4, ty - 30], [tx + 40, ty - 30], [tx + 24, ty + 120], [tx + 2, ty + 120]], '#a82c1c');
  const y1 = 600 + dy - 34 - 76 * fill0; P(c, [[tx - 15, ty + 118], [tx + 17, ty + 118], [tx + 30, y1 + 14], [tx - 28, y1 + 14]], GD); N(16, (i) => { const u = fr(i / 16 + t * 8), y = lp(ty + 118, y1, u); R(c, tx - 18 + ((i * 11) % 34), y, 6, 26, i % 2 ? '#ffe08a' : '#d9931f', 3); }); N(8, (i) => { const u = fr(i / 8 + t * 3), s = i % 2 ? 1 : -1; C(c, tx + s * (20 + u * 90), y1 + 6 - 40 * sin(PI * u), 26 * sin(PI * u), al('#f7dfa0', 0.6)); });
  N(4, (i) => { const u = fr(t + i / 4), x = lp(-80, W + 80, u), y = 120 + i * 30 + 24 * sin(TAU * (2 * u)), f = 20 * wave(t, 7, i * 0.3); P(c, [[x - 40, y - f], [x - 12, y - 4], [x, y], [x + 12, y - 4], [x + 40, y - f]], null, NV, 7, true); });
};
const FG = (c) => grain(c, 0.16, 6);
export const G0857BulkShiploader = () => <Scene bg={BG} d={DRAW} fg={FG} />;
