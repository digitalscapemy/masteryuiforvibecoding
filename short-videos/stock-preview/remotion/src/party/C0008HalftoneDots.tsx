import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, grain, mod, put, sm} from './C0001TissueSquares';

/** Percikan halftone: gelombang letupan dari sudut kanan membesarkan titik grid. */
const C = ['#ffe14d', '#1f4bff', '#ffffff', '#ff2f6d', '#15c8c8'], r = mulberry32(8), S = 42, R = Array.from({length: 2000}, () => r());
export const C0008HalftoneDots: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg8', (k) => { fillAll(k, '#ff8fb6'); for (let j = 0; j < 32; j++) for (let i = 0; i < 56; i++) el(k, i * 36 + (j % 2) * 18, j * 36, 5, 5, '#ff7ba8'); grain(k, 0.05); });
  let n = 0;
  for (let j = -1; j < 28; j++) for (let i = -1; i < 47; i++) {
    const x = i * S + (j & 1) * (S / 2), y = j * S * 0.94, a = Math.atan2(y - H * 0.52, x - W * 0.8), d = Math.hypot(x - W * 0.8, y - H * 0.52), rays = 0.5 + 0.5 * Math.sin(a * 9 + 1.3 * Math.sin(a * 2 + 1)), ph = d / 620 - t * 2, w = mod(ph), ring = Math.exp(-(((w - 0.35) / 0.2) ** 2)), reach = 1 - sm(560, 1250, d + 260 * (1 - rays)), s = S * 0.66 * reach * (0.22 + 0.95 * ring) * (0.45 + 0.55 * rays) + 3 * wave(t, 1, d / 500) * reach, sz = Math.min(S * 0.47, s * sm(40, 150, d) + 6 * (1 - sm(40, 150, d)));
    const q = R[n++ % 2000]; if (s < 2) continue;
    const col = C[mod(Math.floor(a / (TAU / 18) + 9) * 3 + (q < 0.12 ? 1 : 0), 5)];
    el(c, x + 6, y + 7, sz, sz, 'rgba(40,20,90,.9)'); el(c, x, y, sz, sz, col);
  }
}} />;
