import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Pixel art: palma acai tepi Amazon; tandan berayun, hujan petang, beri jatuh ke bakul. Grid 240x135. */
export const G0186AcaiPalm: React.FC = () => {
  const t = useT(), ft = t;
  return (
    <AbsoluteFill style={{background: '#3a3f7a'}}>
      <Cv w={3840} h={2160} draw={(c) => { c.imageSmoothingEnabled = false; const P = 16, px = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * P, Math.round(y) * P, Math.round(w) * P, Math.round(h) * P); }, ln = (x0: number, y0: number, x1: number, y1: number, f: string, w = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) px(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, w, w, f); };
        ['#4a3f7f', '#5f4a8f', '#7f5a9a', '#a56a9a', '#d08590', '#eaa585'].forEach((f, i) => { px(0, i * 12, 240, 13, f); for (let x = (i % 2); x < 240; x += 2) px(x, i * 12 + 12, 1, 1, f); });
        for (let k = 0; k < 4; k++) { const x = ((k * 68 + ft * 272) % 272) - 34, y = 8 + k * 7; [[0, 3, 30], [4, 1, 20], [9, -1, 11], [3, 6, 24]].forEach(([a, b, w]) => px(x + a, y + b, w, 3, k % 2 ? '#6b5f9f' : '#8f7fb5')); }
        for (let x = 0; x < 240; x++) { const h = 16 + Math.round(6 * Math.sin(x / 11) + 4 * Math.sin(x / 4.3) + 3 * Math.sin(x / 2)); px(x, 82 - h, 1, h, '#3f5f6b'); } for (let x = 0; x < 240; x++) { const h = 7 + Math.round(4 * Math.sin(x / 6 + 2) + 3 * Math.sin(x / 2.6)); px(x, 84 - h, 1, h, '#2f4f4f'); }
        px(0, 84, 240, 51, '#5f6a8f'); for (let i = 0; i < 90; i++) { const x = ((rnS(i) * 260 - ft * 260 * (1 + (i % 2))) % 260 + 260) % 260 - 10, y = 86 + Math.floor(rnS(i + 99) * 34); px(x, y, 4 + (i % 4) * 3, 1, i % 3 ? '#8a8fb5' : '#4a557a'); }
        for (let i = 0; i < 20; i++) { const u = (ft * 6 + rnS(i + 300)) % 1, x = 6 + rnS(i + 330) * 228, y = 88 + rnS(i + 360) * 26, r = Math.floor(u * 5); px(x - r, y, 1, 1, '#c9cfe9'); px(x + r, y, 1, 1, '#c9cfe9'); if (r > 1) px(x - r + 1, y + 1, r * 2 - 1, 1, '#a5adcf'); }
        for (let x = 110; x < 240; x++) { const h = Math.round(16 + Math.min(10, (x - 110) / 5) + Math.sin(x / 5) * 1.6); px(x, 135 - h, 1, h, '#5f4038'); px(x, 135 - h, 1, 3, '#4f8a4a'); if (x % 3 === 0) px(x, 134 - h - (x % 2), 1, 2, '#6fae55'); }
        const palm = (bx: number, by: number, hh: number, lean: number, ph: number, big: boolean) => { const sw = Math.sin((ft + ph) * TAU) * 1.6; let tx = bx, ty = by; for (let i = 0; i <= hh; i++) { const u = i / hh; tx = bx + lean * u * u + sw * u * u; ty = by - i; const w = big ? 4 : 3; px(tx, ty, w, 1, i % 6 === 0 ? '#6b5a55' : '#a5958a'); px(tx + w - 1, ty, 1, 1, '#6b5a55'); } const cx = tx + 1, L = big ? 40 : 28; for (let k = 0; k < 9; k++) { const a = -Math.PI + (k / 8) * Math.PI, f = k % 2 ? '#3f8a55' : '#2f6f4a', hl = '#6fbf6a'; for (let i = 0; i <= L; i++) { const u = i / L, x = cx + Math.cos(a) * L * u, y = ty + Math.sin(a) * L * 0.62 * u + u * u * (L * 0.62) + Math.sin((ft * 2 + k * 0.1 + ph) * TAU) * u * 1.5; px(x, y, 1, 1, hl); const d = Math.round(7 * Math.sin(Math.PI * Math.min(1, u * 0.9 + 0.12)) * (big ? 1 : 0.7)); if (i % 2 === 0) { px(x, y + 1, 1, d, f); px(x, y - Math.ceil(d * 0.5), 1, Math.ceil(d * 0.5), f); } } } [-1, 1].forEach((d, m) => { const s2 = Math.sin((ft * 2 + ph + m * 0.3) * TAU) * 1.4; for (let q = 0; q < 7; q++) { const X = cx + d * (3 + q * 1.5), n = big ? 15 - Math.abs(q - 3) : 9 - Math.abs(q - 3); for (let i = 0; i < n; i++) { const x = X + d * 2 + (s2 * i) / n, y = ty + 5 + i + q * 0.6; px(x, y, 1, 1, '#a5855a'); if ((i + q) % 2) { px(x, y, 2, 2, (i * 3 + q) % 4 ? '#3a1f55' : '#6b3f8a'); px(x, y, 1, 1, '#8f6ab5'); } } } }); return [cx, ty]; };
        palm(214, 112, 66, 8, 0.3, false); palm(128, 118, 58, -12, 0.6, false); const [cx, ty] = palm(168, 116, 84, 6, 0, true);
        const bk = (x: number, y: number) => { px(x, y, 30, 2, '#e9c07a'); for (let j = 0; j < 9; j++) for (let i = 0; i < 28 - j; i++) px(x + 1 + j * 0.5 + i, y + 2 + j, 1, 1, (i + j) % 3 ? '#c9954f' : '#8f6230'); for (let i = 0; i < 26; i++) { px(x + 2 + i, y - 1 - (i % 5 === 2 ? 1 : 0) - (i > 7 && i < 19 ? 1 : 0), 1, 2, i % 3 ? '#3a1f55' : '#6b3f8a'); } }; bk(Math.round(cx) - 30, 106); bk(Math.round(cx) + 4, 107);
        for (let i = 0; i < 12; i++) { const u = (ft * 3 + i / 12) % 1; if (u > 0.7) continue; const e = u / 0.7, m = i % 2 ? 1 : -1, x = cx + m * 14 + Math.round(rnS(i + 600) * 6 - 3), y = ty + 22 + e * e * (104 - ty - 22); px(x, y, 2, 2, '#4a2a6a'); px(x, y, 1, 1, '#a57fd0'); }
        for (let i = 0; i < 120; i++) { const u = (ft * (4 + (i % 3)) + rnS(i + 700)) % 1, x = rnS(i + 850) * 260 - u * 20, y = u * 150 - 8; px(x, y, 1, 3, i % 3 ? '#a5b5e0' : '#d5def5'); }
      }} />
    </AbsoluteFill>
  );
};
const RN = R(11, 1000, (r) => r()); const rnS = (i: number) => RN[i % 1000];
