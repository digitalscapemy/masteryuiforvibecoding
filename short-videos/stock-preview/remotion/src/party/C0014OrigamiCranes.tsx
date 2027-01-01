import React from 'react';
import {H, mulberry32, W, wave} from '../lib';
import {at, Cv, el, fillAll, lg, mod, poly, put, rg, sh} from './C0001TissueSquares';

/** Bangau origami kecil dalam formasi, sayap mengepak, langit subuh. */
const C = ['#ffffff', '#ffd2c2', '#9fd0f5', '#ff9d8a', '#c9e3fb'], r = mulberry32(141);
const A = Array.from({length: 23}, (_, i) => { const row = Math.ceil(i / 2), s = i % 2 ? 1 : -1, z = r(); return {x: -row * 128 + (r() - 0.5) * 50, y: s * row * 46 * (i ? 1 : 0) - row * 14 + (r() - 0.5) * 40, s: 0.62 + z * 0.4, c: C[i % 5], p: -row * 0.07 + r() * 0.05}; });
export const C0014OrigamiCranes: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#7fb0e0', '#bcd3ec', '#ffe0cf', '#ffc0a3')); el(k, 1380, 900, 900, 900, rg(k, 1380, 900, 900, 'rgba(255,236,190,.95)', 'rgba(255,210,170,.35)', 'rgba(255,210,170,0)')); poly(k, [[0, H], [0, 930], [240, 850], [420, 940], [700, 800], [930, 950], [1180, 880], [1480, 970], [1700, 900], [W, 960], [W, H]], '#e9a796'); poly(k, [[700, 800], [930, 950], [760, 960], [640, 850]], '#d99287'); poly(k, [[0, H], [0, 1010], [330, 960], [640, 1030], [1020, 975], [1500, 1040], [W, 985], [W, H]], '#c97f80'); });
  for (let j = 0; j < 3; j++) { const x = mod(0.3 * j + t) * (W + 900) - 450, y = 210 + j * 190; c.globalAlpha = 0.45; poly(c, [[x - 260, y], [x - 120, y - 40], [x + 20, y - 62], [x + 170, y - 24], [x + 300, y + 8], [x + 40, y + 22]], '#ffffff'); poly(c, [[x + 20, y - 62], [x + 170, y - 24], [x + 40, y + 22]], '#e5eef8'); c.globalAlpha = 1; }
  const u = mod(t), X0 = 0;
  for (let g = 0; g < 2; g++) for (const o of A) {
    const q = mod(u + g * 0.5), x = X0 + q * (W + 1900) + o.x * (g ? 0.72 : 1) - 100, y = (g ? 250 : 420) + o.y * (g ? 0.7 : 1) + 190 * (q - 0.5) + 16 * wave(t, 3, o.p), f = wave(t, 8, o.p), s = o.s * (g ? 0.62 : 1), wy = -96 * f - 10, wy2 = -80 * f - 6; if (x < -160 || x > W + 160) continue;
    at(c, x, y, 0.1 + 0.05 * f, s, () => {
      poly(c, [[-6, 2], [-46, wy2], [30, 4]], sh(o.c, -0.22)); poly(c, [[-8, 6], [-112, -34], [-30, 20]], sh(o.c, -0.12)); poly(c, [[16, 4], [82, -46], [30, 22]], sh(o.c, -0.06)); poly(c, [[82, -46], [108, -34], [76, -33]], sh(o.c, -0.25));
      poly(c, [[-40, 12], [0, -8], [42, 12], [4, 38]], o.c); poly(c, [[0, -8], [42, 12], [4, 38]], sh(o.c, -0.1)); poly(c, [[-22, 8], [-30, wy], [34, 8]], sh(o.c, 0.35 - 0.1 * f)); poly(c, [[-30, wy], [34, 8], [8, 12]], sh(o.c, 0.05 + 0.1 * f));
    });
  }
}} />;
