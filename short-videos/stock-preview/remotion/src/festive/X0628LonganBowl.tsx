import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C2, fr, Px, ring, rnd} from './k13';
const R = (c: C2, x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), w, h); };
const disc = (c: C2, x: number, y: number, r: number, f: string) => { for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r + r * 0.8 - j * j)); R(c, x - w, y + j, 2 * w + 1, 1, f); } };
const fruit = (c: C2, x: number, y: number, rot: number) => { x = Math.round(x); y = Math.round(y); disc(c, x, y, 8, '#4a2412'); disc(c, x, y, 7, '#a8672c'); disc(c, x - 1, y - 1, 5, '#c98a44'); R(c, x - 4, y - 4, 2, 2, '#efc27e'); R(c, x - 2, y - 5, 2, 1, '#efc27e'); const k = ((rot % 4) + 4) % 4; for (const [a, b] of [[[2, 1], [-3, 2], [1, 4]], [[3, -2], [-1, 3], [-4, 0]], [[-1, -2], [3, 2], [0, 5]], [[-4, 1], [1, 0], [4, -1]]][k] as [number, number][]) R(c, x + a, y + b, 1, 1, '#7d4518'); };
const peeled = (c: C2, x: number, y: number) => { disc(c, x, y, 8, '#4a2412'); disc(c, x, y, 7, '#e8dcc6'); disc(c, x - 1, y - 1, 5, '#fbf6ea'); disc(c, x + 1, y + 1, 3, '#3a1a14'); R(c, x, y, 1, 1, '#a87868'); R(c, x - 5, y - 4, 2, 2, '#fff'); disc(c, x - 2, y + 6, 4, '#a8672c'); R(c, x - 6, y + 4, 9, 1, '#4a2412'); };
const r = rnd(5), PILE = ring(15).map((i) => { const row = i < 7 ? 0 : i < 12 ? 1 : 2, n = [7, 5, 3][row], k = i - [0, 7, 12][row]; return [222 + (k - (n - 1) / 2) * 14, 116 - row * 11, Math.floor(r(4))]; });
const ST = ring(40).map(() => [Math.floor(r(320)), Math.floor(r(100)), r()]);
const N = 6;
export const X0628LonganBowl: React.FC = () => (
  <AbsoluteFill style={{background: '#b3202c'}}><Px draw={(c, t) => {
    const F = Math.floor(t * 120) / 120; for (let j = 0; j < 9; j++) R(c, 0, j * 16, 320, 16, ['#8f1424', '#9a1827', '#a61c2a', '#b2212d', '#bd2830', '#c83133', '#d23d38', '#dc4a3d', '#e35842'][j]);
    for (let j = 1; j < 9; j++) for (let x = (j % 2); x < 320; x += 2) R(c, x, j * 16 - 1, 1, 1, ['#8f1424', '#9a1827', '#a61c2a', '#b2212d', '#bd2830', '#c83133', '#d23d38', '#dc4a3d', '#e35842'][j]);
    disc(c, 222, 74, 58, '#f0b24a'); disc(c, 222, 74, 54, '#f7cf72');
    for (const [x, y, p] of ST) { const q = Math.floor(fr(F + p) * 8); if (q < 3) { R(c, x, y, 1, 1, '#ffd98a'); if (q === 1) { R(c, x - 1, y, 3, 1, '#ffd98a'); R(c, x, y - 1, 1, 3, '#ffd98a'); } } }
    R(c, 0, 148, 320, 32, '#5a2a1c'); R(c, 0, 148, 320, 2, '#a35a34'); R(c, 0, 150, 320, 3, '#7a3d26'); for (let i = 0; i < 20; i++) R(c, (i * 53) % 320, 156 + ((i * 7) % 22), 14 + (i % 5) * 4, 1, '#3f1c14');
    for (const [x, y, k] of [...PILE].reverse()) fruit(c, x, y, k);
    for (let i = 0; i < N; i++) { const q = fr(F + i / N); let x = 0, y = 0; if (q < 0.34) { const u = q / 0.34; x = 214 + i * 3; y = -12 + 104 * u * u; } else if (q < 0.62) { const u = (q - 0.34) / 0.28, d = i % 2 ? 1 : -1; x = 214 + i * 3 + d * 62 * u; y = 92 - 120 * u * (1 - u) + 46 * u * u; if (d < 0) { void 0; } } else { const u = (q - 0.62) / 0.38, d = i % 2 ? 1 : -1; x = 214 + i * 3 + d * (62 + 190 * u); y = 138 - Math.abs(Math.sin(u * Math.PI * 3)) * 26 * (1 - u); } fruit(c, x, y, Math.floor(q * 24) * (i % 2 ? 1 : -1)); }
    const bowl = (y: number) => { const k = (y - 110) / 32; return Math.round(56 * Math.sqrt(Math.max(0, 1 - k * k * 0.72))); }; for (let y = 112; y < 142; y++) { const w = bowl(y); R(c, 222 - w, y, 2 * w, 1, '#1f3c7a'); R(c, 222 - w + 2, y, 2 * w - 4, 1, '#f2f4f0'); R(c, 222 + Math.round(w * 0.45), y, Math.round(w * 0.5), 1, '#c9d5e2'); }
    R(c, 164, 110, 116, 3, '#1f3c7a'); R(c, 168, 111, 108, 1, '#8fb0dc'); for (let i = 0; i < 9; i++) { const x = 180 + i * 10; R(c, x, 124, 3, 3, '#2f5fb0'); R(c, x + 1, 122, 1, 7, '#2f5fb0'); R(c, x - 1, 125, 5, 1, '#2f5fb0'); } for (let i = 0; i < 46; i++) R(c, 178 + i * 2, 133 + (i % 2), 1, 1, '#2f5fb0');
    R(c, 198, 142, 48, 6, '#1f3c7a'); R(c, 200, 142, 44, 4, '#dfe7ee'); R(c, 170, 148, 104, 2, '#3f1c14');
    peeled(c, 128, 139); fruit(c, 108, 141, 1); R(c, 98, 128, 12, 4, '#3f7a34'); R(c, 94, 125, 10, 4, '#5aa048'); R(c, 104, 131, 4, 5, '#4a2412'); 
  }} /></AbsoluteFill>
);
