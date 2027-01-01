import React from 'react';
import {TAU, useT} from '../lib';
import {BM, Cv, fr} from './N0401Kit';

/** Bilik pesta piksel 12 px (160x90): dinding corak, papan 2028 belon piksel, pembesar suara berdegup, lantai petak lampu, bebola disko, sofa, meja minuman; 8 rentak setiap 10 s * 2. 120 langkah. */
const S = 12, PU = ['#1e1240', '#2c1a5c', '#3f2580', '#5a34a8'], HU = ['#ffd23a', '#ff5fa0', '#4fe0ff', '#9aff6a', '#ff8a3a'];
export const N0594PixelPartyRoom: React.FC = () => {
  const t = fr(useT() + 0.02), n = Math.floor(t * 120 + 0.5) % 120, bt = Math.floor(n / 6), on = n % 6 < 2;
  return <Cv draw={(c) => {
    const p = (x: number, y: number, col: string, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(Math.round(x) * S, Math.round(y) * S, Math.round(w) * S, Math.round(h) * S); };
    p(0, 0, PU[1], 160, 62); for (let y = 2; y < 60; y += 8) for (let x = (y / 8) % 2 > 0.5 ? 2 : 6; x < 160; x += 8) { p(x, y + 1, PU[2], 3, 1); p(x + 1, y, PU[2], 1, 3); } p(0, 58, PU[3], 160, 1); p(0, 59, '#14092e', 160, 3); p(0, 0, PU[0], 160, 2);
    // cahaya lampu siling
    for (let i = 0; i < 4; i++) { const x = 22 + i * 38, a = Math.round(10 * Math.sin(TAU * (n / 120 + i * 0.25) * 1)), col = HU[(bt + i) % 5]; for (let y = 6; y < 60; y++) { const w = 2 + y * 0.22, cx = x + (a * y) / 56; for (let q = -w; q <= w; q++) if ((Math.round(cx + q) + y) % 3 === 0) { c.globalAlpha = 0.34; p(cx + q, y, col); c.globalAlpha = 1; } } p(x - 3, 2, '#14092e', 7, 3); p(x - 2, 5, col, 5, 2); }
    // lantai petak lampu (perspektif tangga)
    for (let r = 0; r < 7; r++) { const y = 62 + r * 4, w = 12 + r * 2; for (let i = -9; i < 9; i++) { const k = (i * 3 + r * 5 + bt * 2 + 200) % 7, col = k < 3 ? HU[(i + r + bt + 50) % 5] : (i + r) % 2 ? '#2c1a5c' : '#3f2580'; p(80 + i * w, y, '#14092e', w, 4); p(80 + i * w + 1, y, col, w - 1, 3); if (k < 3) { p(80 + i * w + 2, y, '#ffffff', 2, 1); } } }
    // tali lampu & bunting
    for (let x = 0; x < 160; x++) { const y = 8 + Math.round(5 * Math.abs(Math.sin((x / 40) * Math.PI))); p(x, y, '#14092e'); if (x % 5 === 2) { const k = (x + bt) % 5; p(x, y + 1, HU[k]); p(x, y + 2, (x / 5 + bt) % 2 > 1 ? '#fff' : HU[k]); } }
    // bebola disko
    p(80, 2, '#c9c9dc', 1, 7); for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) if (x * x + y * y < 54) { const k = (Math.round(Math.asin(x / Math.sqrt(54.5 - y * y)) * 4.2) + Math.floor(n / 3) + (y + 7) * 2 + 400) % 5; p(80 + x, 15 + y, k === 0 ? '#ffffff' : k === 1 ? HU[(bt + y + 20) % 5] : k === 2 ? '#8f8ac0' : x * x + y * y > 42 ? '#4a4680' : '#b8b4e4'); } for (const [x, y] of [[20, 20], [130, 24], [46, 40], [116, 46], [10, 46], [150, 38], [34, 14], [104, 18]]) if ((x + bt) % 3) { p(x, y, '#fff', 2, 2); }
    // 2028 belon
    '2028'.split('').forEach((d, i) => { const ox = 40 + i * 21, dy = Math.round(Math.sin(TAU * ((n / 120) * 2 + i * 0.2))), oy = 27 + dy, col = HU[[0, 1, 2, 3][i]], dk = ['#c98a12', '#c02a70', '#1f98c0', '#4fb02a'][i]; p(ox + 7, oy + 21, '#c9c9dc', 1, 58 - oy - 21); BM[d].forEach((r, j) => [...r].forEach((b, q) => { if (b === '1') p(ox + q * 3 + 1, oy + j * 3 + 1, '#14092e', 4, 4); })); BM[d].forEach((r, j) => [...r].forEach((b, q) => { if (b !== '1') return; p(ox + q * 3, oy + j * 3, col, 3, 3); p(ox + q * 3, oy + j * 3 + 2, dk, 3, 1); if (!(j > 0 && BM[d][j - 1][q] === '1')) p(ox + q * 3, oy + j * 3, '#fff', 2, 1); if ((Math.floor(n / 2) + q * 2 + j + i * 5) % 22 === 0) p(ox + q * 3, oy + j * 3, '#fff', 3, 3); })); });
    // pembesar suara
    for (const x of [8, 134]) { const b = on ? 1 : 0; p(x - 1 - b, 30 - b, '#14092e', 20 + 2 * b, 34 + b); p(x - b, 31 - b, '#4a3a6a', 18 + 2 * b, 32); p(x - b, 31 - b, '#6a5690', 18 + 2 * b, 1); const cone = (cx: number, cy: number, r: number) => { for (let y = -r; y <= r; y++) for (let q = -r; q <= r; q++) { const d = Math.sqrt(q * q + y * y); if (d < r + 0.3) p(cx + q, cy + y, d > r - 1 ? '#14092e' : d > r * 0.45 ? '#2a2044' : on ? '#ffd23a' : '#8a78b0'); } }; cone(x + 9, 38, 4 + b); cone(x + 9, 52, 7 + b); p(x + 15, 33, on ? '#ff5fa0' : '#5a2a4a', 1, 1); if (on) for (const k of [0, 1]) { p(x + (x < 80 ? 22 : -4) + (x < 80 ? k * 2 : -k * 2), 46 - k * 2, '#fff', 1, 8 + k * 4); } }
    // sofa & meja
    p(30, 54, '#14092e', 26, 14); p(31, 55, '#c02a70', 24, 6); p(31, 55, '#ff8fbf', 24, 1); p(32, 61, '#ff5fa0', 22, 4); p(32, 61, '#ffb0d4', 22, 1); p(29, 58, '#14092e', 4, 10); p(30, 59, '#e0408a', 2, 7); p(53, 58, '#14092e', 4, 10); p(54, 59, '#e0408a', 2, 7); p(37, 57, '#ffd23a', 5, 4); p(46, 57, '#4fe0ff', 5, 4); p(33, 67, '#14092e', 2, 2); p(52, 67, '#14092e', 2, 2);
    p(104, 60, '#14092e', 26, 3); p(105, 60, '#d99a5a', 24, 1); p(105, 61, '#a8683a', 24, 1); p(107, 63, '#14092e', 2, 7); p(125, 63, '#14092e', 2, 7); p(108, 54, '#4fe0ff', 3, 6); p(108, 54, '#fff', 1, 6); p(113, 56, '#ff5fa0', 3, 4); p(113, 55, '#fff', 3, 1); p(118, 52, '#3fae5a', 3, 8); p(119, 49, '#3fae5a', 1, 3); p(119, 48, '#ffd23a', 1, 1); p(123, 57, '#fff', 5, 3); p(124, 55, '#ff8a3a', 3, 2); p(125, 53, on ? '#ffd23a' : '#ff8a3a', 1, 2);
    for (let i = 0; i < 46; i++) { const sp = 1 + (i % 2), y = (i * 37 + Math.floor((n * sp * 90) / 120)) % 90, x = ((i * i * 17 + i * 43) % 160) + ((Math.floor(n / 6) + i) % 2); p(x, y, HU[i % 5], (Math.floor(n / 6) + i) % 2 ? 2 : 1, (Math.floor(n / 6) + i) % 2 ? 1 : 2); }
  }} />;
};
