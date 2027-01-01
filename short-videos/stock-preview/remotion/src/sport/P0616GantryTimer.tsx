import React from 'react';
import {mulberry32, useT} from '../lib';
import {Cv, fr, seq} from './P0601StartCorral';

const U = 8, r = mulberry32(41), STAR = seq(46, () => [Math.floor(r() * 240), Math.floor(r() * 62), r()]), WIN = seq(30, (i) => ({x: i * 8 + Math.floor(r() * 3), w: 7 + Math.floor(r() * 5), h: 10 + Math.floor(r() * 22), s: Math.floor(r() * 99)}));
/** Gantri garisan pixel art: papan LED mengisi bar titik, jalan malam berlampu. */
export const P0616GantryTimer: React.FC = () => {
  const f = Math.floor(useT() * 80) / 80;
  return <Cv draw={(c) => {
    const R = (x: number, y: number, w: number, h: number, q: string) => { c.fillStyle = q; c.fillRect(Math.round(x) * U, Math.round(y) * U, Math.round(w) * U, Math.round(h) * U); };
    ['#120b2e', '#1b1040', '#281653', '#3a1d63', '#54276d', '#7a3470', '#a64a6b', '#d06a62'].forEach((q, i) => R(0, i * 11, 240, 11, q));
    for (let i = 0; i < 8; i++) for (let x = (i % 2); x < 240; x += 2) R(x, i * 11 + 10, 1, 1, ['#1b1040', '#281653', '#3a1d63', '#54276d', '#7a3470', '#a64a6b', '#d06a62', '#d06a62'][i]);
    STAR.forEach(([x, y, p]) => fr(f * 4 + p) < 0.75 && R(x, y, 1, 1, p > 0.7 ? '#fff' : '#b9a7e8'));
    WIN.forEach((w, i) => { const y = 88 - w.h; R(w.x, y, w.w, w.h, i % 2 ? '#1d1338' : '#241845'); for (let a = 1; a < w.w - 1; a += 2) for (let b = 2; b < w.h; b += 3) if ((a * 7 + b * 13 + w.s) % 5 < 2) R(w.x + a, y + b, 1, 1, (a + b + w.s + Math.floor(f * 8)) % 11 === 0 ? '#3b2a63' : '#ffc76a'); });
    R(0, 88, 240, 47, '#171225'); // jalan
    for (let y = 88; y < 135; y++) { const k = (y - 86) / 49, hw = 8 + k * 92; R(120 - hw, y, hw * 2, 1, y % 2 ? '#2b2540' : '#2e2845'); R(120 - hw - 1 - k * 3, y, 1 + k * 3, 1, '#e8e2f5'); R(120 + hw, y, 1 + k * 3, 1, '#e8e2f5'); const z = 1 / k; if (fr(z * 1.6 + f * 6) < 0.5) R(120 - Math.max(0.5, k * 2), y, Math.max(1, k * 4), 1, '#ffd35c'); if (k > 0.06) { R(0, y, Math.max(0, 120 - hw - 4 - k * 3), 1, y % 2 ? '#16301f' : '#1a3a25'); R(124 + hw + k * 3, y, 240, 1, y % 2 ? '#16301f' : '#1a3a25'); } }
    // kon
    for (let i = 0; i < 7; i++) { const z = fr(i / 7 + f * 2), k = z * z, y = 89 + k * 46, hw = 11 + k * 98, h = 1 + k * 8; for (const d of [-1, 1]) for (let a = 0; a < h; a++) { const w = 1 + ((a + 1) / h) * k * 6; R(120 + d * hw - w / 2, y - h + a, w, 1, a > h * 0.4 && a < h * 0.65 ? '#fff' : '#ff7a2f'); } }
    // gantri
    const col = (x: number) => { R(x, 30, 8, 82, '#3a4258'); R(x, 30, 2, 82, '#7f8cad'); for (let y = 34; y < 108; y += 8) for (let a = 0; a < 6; a++) R(x + 1 + a, y + a, 1, 1, '#aab6d3'); R(x - 3, 110, 14, 4, '#6a7592'); R(x - 3, 110, 14, 1, '#aab6d3'); };
    col(26); col(206); R(22, 24, 196, 4, '#aab6d3'); R(22, 28, 196, 26, '#11131f'); R(22, 54, 196, 3, '#5a6582'); R(24, 29, 192, 1, '#2c3350');
    // papan titik LED: 3 baris bar + ekualizer
    const on = '#ffb52e', dim = '#3a2a14';
    for (let i = 0; i < 44; i++) for (let j = 0; j < 3; j++) { const q = fr(f * [1, 2, 4][j]), n = Math.floor(q * 46); R(28 + i * 2, 33 + j * 7, 1, 4, i < n ? (j === 0 ? '#5ce08a' : on) : dim); }
    for (let i = 0; i < 24; i++) { const h = Math.round(8 + 6 * Math.sin(6.283 * (f * 2 + i / 12)) + 3 * Math.sin(6.283 * (f * 5 + i / 5))); for (let b = 0; b < 9; b++) R(122 + i * 4, 50 - b * 2, 3, 1, b * 2 < h ? (b > 6 ? '#ff5a4f' : b > 4 ? on : '#5ce08a') : '#1f2233'); }
    for (let i = 0; i < 24; i++) R(24 + i * 8, 58, 4, 2, (i + Math.floor(f * 16)) % 4 === 0 ? '#fff6c9' : '#7a6a3f');
    [60, 90, 120, 150, 180].forEach((x, i) => { const k = (i + Math.floor(f * 10)) % 5 === 0; R(x - 2, 57, 5, 3, '#39415a'); R(x - 1, 60, 3, 1, k ? '#fff' : '#ffe9a8'); });
    // pokok depan
    [[6, 104], [232, 104], [15, 96], [224, 96]].forEach(([x, y], i) => { const s = i < 2 ? 1 : 0.7, w = Math.round(Math.sin(6.283 * (f * 2 + i * 0.2))); R(x - 1, y - 6 * s, 2, 8, '#4b3226'); R(x - 7 * s + w, y - 18 * s, 14 * s, 9 * s, '#1f5b3a'); R(x - 5 * s + w, y - 24 * s, 10 * s, 7 * s, '#2c7a4a'); R(x - 3 * s + w, y - 23 * s, 4 * s, 3 * s, '#4aa868'); });
  }} />;
};
