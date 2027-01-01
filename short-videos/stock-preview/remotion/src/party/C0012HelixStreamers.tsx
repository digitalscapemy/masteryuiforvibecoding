import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, grain, mix, poly, put, rg, sh} from './C0001TissueSquares';

/** Reben logam berpilin skru, pilinan merambat ke bawah. */
const B = [[150, 46, '#e9b23c', 3, 1, 0], [330, 30, '#c9713a', 4, 2, 0.3], [470, 58, '#1fa67a', 2, 1, 0.6], [660, 34, '#f3d58a', 4, 2, 0.15], [850, 44, '#d98a4e', 3, 1, 0.45], [1040, 22, '#37c795', 5, 2, 0.8]] as const;
const r = mulberry32(5), D = Array.from({length: 46}, () => [r() * W, r() * H, 1 + r() * 2.5, r()]);
export const C0012HelixStreamers: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, rg(k, 520, 380, 1500, '#0f6b4f', '#06392c', '#02170f')); grain(k, 0.05); });
  for (const [x, y, s, p] of D) el(c, x, y, s, s, `rgba(240,210,130,${0.25 + 0.25 * Math.sin(TAU * (2 * t + p))})`);
  for (const [x0, w, col, n, k, p] of B) {
    const N = 190, e = (i: number) => { const u = i / N, a = TAU * (n * u - k * t + p) , cx = x0 + 34 * Math.sin(TAU * (u * 0.9 - t + p)), y = -20 + u * (H + 40); return [cx, y, Math.cos(a) * w * (1 + 0.1 * Math.sin(u * 9)), Math.sin(a)]; };
    for (let i = 0; i < N; i++) {
      const a = e(i), b = e(i + 1), face = a[2] > 0, l = a[3], hi = Math.max(0, Math.cos(TAU * (n * (i / N) - k * t + p) - 0.9)) ** 8, lo = Math.max(0, Math.cos(TAU * (n * (i / N) - k * t + p) + 2.2)) ** 10;
      poly(c, [[a[0] - a[2], a[1] - l * 7], [a[0] + a[2], a[1] + l * 7], [b[0] + b[2], b[1] + b[3] * 7 + 1], [b[0] - b[2], b[1] - b[3] * 7 + 1]], face ? mix(sh(col, 0).startsWith('rgba') ? '#' + [0, 1, 2].map((q) => Math.round(parseInt(col.slice(1 + q * 2, 3 + q * 2), 16) * (0.45 + 0.35 * (1 - l * 0.5))).toString(16).padStart(2, '0')).join('') : col, '#fffbe0', hi * 0.95) : mix('#' + [0, 1, 2].map((q) => Math.round(parseInt(col.slice(1 + q * 2, 3 + q * 2), 16) * 0.34).toString(16).padStart(2, '0')).join(''), '#ffeebb', lo * 0.55));
    }
  }
}} />;
