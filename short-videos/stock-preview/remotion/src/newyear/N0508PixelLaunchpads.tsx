import React from 'react';
import {useT} from '../lib';
import {BM, Cv, fr} from './N0401Kit';

/** Pixel art 15 px (128x72): lima pad menembak roket; letupan berlangkah (gelang, silang, bunga); di tengah 2028 dibina oleh empat roket digit lalu berkelip. 10 langkah/saat = 100 langkah. */
const S = 15, HU = ['#ff4f6a', '#ffd23a', '#4fe0ff', '#9aff6a', '#ff8af0'];
const SP: [number, number, number, number, number][] = [[4, 14, 20, 0, 0], [12, 112, 16, 1, 1], [22, 30, 12, 2, 2], [70, 100, 24, 3, 0], [78, 20, 22, 4, 2], [88, 118, 14, 1, 1], [94, 40, 10, 2, 0]];
export const N0508PixelLaunchpads: React.FC = () => {
  const t = fr(useT() + 0.52), n = Math.floor(t * 100);
  return <Cv draw={(c) => {
    const p = (x: number, y: number, col: string, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(Math.round(x) * S, Math.round(y) * S, w * S, h * S); };
    for (let y = 0; y < 72; y++) p(0, y, y < 16 ? '#0b0a2a' : y < 30 ? '#141244' : y < 42 ? '#1f1a63' : y < 51 ? '#332383' : '#4a2c9c', 128); for (const y of [16, 30, 42, 51]) for (let x = y % 2; x < 128; x += 2) p(x, y, {16: '#0b0a2a', 30: '#141244', 42: '#1f1a63', 51: '#332383'}[y]!);
    for (let i = 0; i < 44; i++) if ((n + i * 5) % 14 > 3) p((i * 47) % 128, (i * 19) % 46, i % 5 ? '#8f8ad0' : '#fff');
    for (let x = 0; x < 128; x++) { const h = 6 + Math.round(5 * Math.abs(Math.sin(x * 0.07)) + 3 * Math.sin(x * 0.19)); p(x, 58 - h, '#241a5c', 1, h); } p(0, 58, '#2fa060', 128, 2); for (let x = 0; x < 128; x += 3) p(x, 57, '#3fc878'); p(0, 60, '#7a4a2c', 128, 12); for (let i = 0; i < 90; i++) p((i * 53) % 128, 61 + ((i * 7) % 11), i % 2 ? '#5f361e' : '#96603a');
    const rk = (x: number, y: number, col: string, f: boolean) => { p(x, y, '#fff'); p(x - 1, y + 1, col, 3, 3); p(x, y + 1, '#fff', 1, 1); p(x - 2, y + 4, col); p(x + 2, y + 4, col); p(x - 1, y + 4, '#c9c9dc', 3, 1); if (f) { p(x, y + 5, '#ffe14a', 1, 1 + (n % 2)); p(x - 1, y + 5, '#ff8a2a'); p(x + 1, y + 5, '#ff8a2a'); } };
    const pad = (x: number) => { p(x - 4, 56, '#9a9ab8', 9, 1); p(x - 3, 57, '#5f5f86', 7, 1); p(x - 5, 52, '#c8445a', 1, 5); p(x - 4, 52, '#c8445a', 2, 1); };
    for (const x of [14, 112, 30, 100, 47, 58, 69, 80]) pad(x);
    for (const [s, x, y, h, k] of SP) { let a = n - s; if (a < 0) a += 100; const col = HU[h]; if (a < 9) { rk(x, Math.round(51 - ((51 - y) * a) / 9), col, true); continue; } const b = a - 9; if (b > 14) { if (b > 88) rk(x, 51, col, false); continue; } const r = [1, 3, 5, 7, 8, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10][b], fade = b > 9, d = Math.max(0, b - 7); if (b < 2) p(x - 1, y - 1, '#fff', 3, 3); const dot = (dx: number, dy: number, cc: string) => { if (!fade || (Math.abs(dx + dy * 3) + b) % 3) p(x + dx, y + dy + d * 0.6, cc); }; for (let i = 0; i < 16; i++) { const q = (i * Math.PI) / 8, rr = k === 2 && i % 2 ? r * 0.6 : r; dot(Math.round(rr * Math.cos(q)), Math.round(rr * Math.sin(q)), b > 6 ? '#fff' : col); if (b > 1) dot(Math.round(rr * 0.66 * Math.cos(q)), Math.round(rr * 0.66 * Math.sin(q)), col); if (k === 1 && b > 2) dot(Math.round(rr * 0.36 * Math.cos(q)), Math.round(rr * 0.36 * Math.sin(q)), HU[(h + 1) % 5]); } }
    [47, 58, 69, 80].forEach((x0, i) => { const s = 24 + i * 5, a = n - s, tx = 30 + i * 18, ty = 20; if (a < 0 || n >= 97) { rk(x0, 51, HU[i], false); return; } if (a < 8) { rk(Math.round(x0 + ((tx + 5 - x0) * a) / 8), Math.round(51 - (28 * a) / 8), HU[i], true); return; } const e = n >= 90 ? n - 90 : 0; BM['2028'[i]].forEach((r, j) => [...r].forEach((b, q) => { if (b !== '1') return; const o = a < 11 ? (q + j) % 3 <= a - 8 : true; if (!o || (e && (q * 3 + j * 5) % 7 < e)) return; const X = tx + q * 3 - 2, Y = ty + j * 3 + (e ? e * ((q + j) % 3) * 0.4 : 0), fl = (Math.floor(n / 2) + q + j + i) % 8 === 0; p(X + 1, Y + 1, '#0b0a2a', 3, 3); p(X, Y, fl ? '#fff' : HU[i], 3, 3); p(X, Y, fl ? '#fff' : ['#ffb0bc', '#fff0a0', '#c2f5ff', '#d9ffc2'][i], 3, 1); })); if (a < 12) for (let q = 0; q < 12; q++) { const w = (q * Math.PI) / 6, rr = (a - 7) * 4; p(tx + 5 + rr * Math.cos(w), ty + 10 + rr * Math.sin(w), '#fff'); } });
    p(3, 3, '#0b0a2a', 40, 4); for (let i = 0; i < 9; i++) p(4 + i * 4, 4, i < Math.min(9, Math.floor(n / 8)) ? HU[i % 5] : '#332383', 3, 2); for (let i = 0; i < 3; i++) { const x = 106 + i * 7; p(x, 3, '#ff4f6a', 2, 1); p(x + 3, 3, '#ff4f6a', 2, 1); p(x, 4, '#ff4f6a', 5, 1); p(x + 1, 5, '#ff4f6a', 3, 1); p(x + 2, 6, '#ff4f6a'); }
  }} />;
};
