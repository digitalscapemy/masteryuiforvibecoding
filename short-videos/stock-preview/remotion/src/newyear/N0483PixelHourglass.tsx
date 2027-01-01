import React from 'react';
import {useT} from '../lib';
import {BM, cl, Cv, fr} from './N0401Kit';

/** Pixel art petak 16 px (120x68): jam pasir mengalir berlangkah, 2028 muncul blok demi blok di kanan; kemudian jam pasir terbalik 4 rangka. 8 langkah/saat. */
const S = 16;
export const N0483PixelHourglass: React.FC = () => {
  const t = fr(useT() + 0.6), st = Math.floor(t * 80), run = cl((st - 4) / 50), flip = st >= 72 ? (st - 72) / 8 : 0;
  return <Cv draw={(c) => {
    const px = (x: number, y: number, col: string, w = 1, h = 1) => { c.fillStyle = col; c.fillRect(Math.round(x) * S, Math.round(y) * S - 4, w * S, h * S); };
    for (let y = 0; y < 69; y++) { const k = y / 68; px(0, y, k < 0.2 ? '#1b1040' : k < 0.38 ? '#2a1658' : k < 0.54 ? '#431f74' : k < 0.68 ? '#6a2b8a' : '#8f3a92', 120); if ([13, 25, 36, 45].includes(y)) for (let x = y % 2; x < 120; x += 2) px(x, y, ['#2a1658', '#431f74', '#6a2b8a', '#8f3a92'][[13, 25, 36, 45].indexOf(y)]); }
    for (let i = 0; i < 46; i++) { const x = (i * 37) % 120, y = (i * 23) % 40, on = (st + i * 3) % 16 < 11; if (on) px(x, y, i % 4 ? '#c9b6ff' : '#fff'); if (i % 9 === 0 && on) { px(x - 1, y, '#8f7ad0'); px(x + 1, y, '#8f7ad0'); px(x, y - 1, '#8f7ad0'); px(x, y + 1, '#8f7ad0'); } }
    const mt = (b: number, a: number, f: number, col: string) => { for (let x = 0; x < 120; x++) { const h = Math.round(b + a * Math.abs(((x * f) % 1) - 0.5) * 2); px(x, 68 - h, col, 1, h); } }; mt(10, 9, 0.031, '#5b2380'); mt(6, 7, 0.047, '#3a1766'); for (let x = 0; x < 120; x++) px(x, 63, x % 2 ? '#22e0d0' : '#17a8a8', 1, 1); px(0, 64, '#160b34', 120, 6);
    // jam pasir
    const cx = 31, top = 12, R = (y: number) => { const q = Math.abs(y); return q > 17 ? 13 : q > 11 ? 12 : q > 8 ? 10 : q > 5 ? 7 : q > 2 ? 4 : 1; }, cy = 35, rot = flip > 0 ? (flip < 0.34 ? 1 : flip < 0.67 ? 2 : 3) : 0, P2 = (x: number, y: number, col: string) => { if (rot === 0) px(cx + x, cy + y, col); else if (rot === 2) px(cx - y, cy + x, col); else { const a = rot === 1 ? 0.785 : 2.356, X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a); px(cx + X, cy + Y, col); px(cx + X + 0.5, cy + Y + 0.5, col); } };
    for (let y = -20; y <= 20; y++) { const r = R(y); for (let x = -r; x <= r; x++) { const ed = Math.abs(x) >= r - (r > 1 ? 0 : 0); P2(x, y, ed ? '#eafcff' : x < -r + 3 ? '#4f4a9a' : '#2b2266'); } }
    const sandTop = Math.round(17 * run), sandBot = Math.round(15 * run); for (let y = -17 + sandTop; y < 0; y++) { const r = R(y) - 1; for (let x = -r; x <= r; x++) P2(x, y, (x + y * 2 + 60) % 5 === 0 ? '#fff0a0' : y === -17 + sandTop ? '#fff0a0' : '#ffb52e'); }
    for (let y = 19; y > 19 - sandBot; y--) { const k = 19 - y, r = Math.min(R(y) - 1, Math.round((sandBot - k) * 1.5)); for (let x = -r; x <= r; x++) P2(x, y, Math.abs(x) === r ? '#fff0a0' : (x * 3 + y + 60) % 7 === 0 ? '#ff8a2e' : '#ffb52e'); }
    if (run > 0 && run < 1) for (let y = -1; y < 19 - sandBot; y++) if ((y + st) % 3 !== 0) P2(0, y, '#ffe066');
    for (const y of [-22, -21, 21, 22]) for (let x = -16; x <= 16; x++) P2(x, y, Math.abs(y) === 22 ? '#ff5fa8' : '#b32a78'); for (const x of [-15, 15]) for (let y = -20; y <= 20; y++) P2(x, y, y % 7 === 0 ? '#ff9ac8' : '#b32a78');
    // 2028
    const cells: [number, number][] = []; [...'2028'].forEach((ch, n) => BM[ch].forEach((r, j) => [...r].forEach((b, i) => { if (b === '1') cells.push([56 + n * 14 + i * 2, 24 + j * 2 + 0]); }))); const order = cells.map((q, i) => [q, (i * 29) % cells.length] as [[number, number], number]), nOn = flip > 0 ? Math.round(cells.length * (1 - flip)) : Math.round(cells.length * run);
    for (const [[x, y], o] of order) { const w = (Math.floor(x / 2 + y / 2 - st / 2) % 9 + 9) % 9 === 0 && run === 1, yy = (y - 24) * 1 + 26; if (o < nOn) { px(x + 1, yy + 1, '#160b34', 2, 2); px(x, yy, w ? '#ffffff' : '#22e0d0', 2, 2); px(x, yy, w ? '#fff' : '#b8fff4', 2, 1); } else px(x, yy, '#35215f', 2, 2); }
    for (let i = 0; i < 12; i++) { const on = i < Math.round(12 * (flip > 0 ? 1 - flip : run)); px(56 + i * 4 + 3, 46, on ? '#ff5fa8' : '#35215f', 3, 2); } px(top * 0, 0, '#1b1040', 0, 0);
  }} />;
};
