import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, lerp, seq} from './P0601StartCorral';

const U = 8, NX = 240, NY = 135, q = (x: number) => Math.abs(Math.sin(x * 12.9898) * 43758.5453) % 1;
const LD = (x: number, y: number) => { const e = (a: number, b: number, r1: number, r2: number) => 1 - Math.hypot((x - a) / r1, (y - b) / r2); return Math.max(e(64, 60, 46, 34), e(104, 84, 38, 24), e(160, 52, 52, 30), e(186, 88, 34, 24), e(36, 104, 22, 14), e(128, 66, 26, 12)) + 0.09 * Math.sin(x * 0.3 + y * 0.17) + 0.06 * Math.sin(y * 0.43 - x * 0.11); };
const ND = [[34, 56], [56, 38], [84, 52], [80, 76], [104, 92], [128, 74], [146, 42], [172, 36], [196, 54], [186, 76], [200, 98]], RT = (() => { const o: number[][] = []; for (let i = 0; i < ND.length - 1; i++) { const [a, b] = ND[i], [c, d] = ND[i + 1], n = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let k = 0; k < n; k++) { const u = k / n, s = 3 * Math.sin(u * Math.PI) * (i % 2 ? 1 : -1); o.push([Math.round(lerp(a, c, u) + (Math.abs(d - b) > Math.abs(c - a) ? s : 0)), Math.round(lerp(b, d, u) + (Math.abs(d - b) > Math.abs(c - a) ? 0 : s))]); } } o.push(ND[ND.length - 1]); return o; })();
/** Peta dunia piksel: pulau permainan dengan laluan pusat semak berlari. */
export const P0780PixelCourseMap: React.FC = () => {
  const G = React.useMemo(() => seq(NX * NY, (i) => LD(i % NX, Math.floor(i / NX))), []);
  return <Cv draw={(c, t) => {
    const f = Math.floor(t * 120), R = (x: number, y: number, w: number, h: number, s: string) => { c.fillStyle = s; c.fillRect(Math.round(x) * U, Math.round(y) * U, w * U, h * U); };
    // laut
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const g = G[y * NX + x]; let s = '#2f7fe0'; if (g > 0.13) { const k = q(x * 3 + y * 91); s = g > 0.2 ? ((x + y * 3) % 7 === 0 && k > 0.5 ? '#4fae4a' : (Math.floor(x / 4) + Math.floor(y / 4)) % 2 ? '#6fcf5a' : '#66c452') : '#f2dc9a'; if (g < 0.155 ) s = '#e0c27a'; } else if (g > 0.06 + 0.025 * Math.sin(TAU * (t * 2) + x * 0.1)) s = '#8fdcff'; else if (g > -0.06) s = '#4fa8f5'; else if ((x + Math.floor(f / 5) + (y % 9) * 11) % 24 < 3 && y % 9 === 4) s = '#5f9ff5'; c.fillStyle = s; c.fillRect(x * U, y * U, U, U); }
    for (let y = 1; y < NY; y++) for (let x = 0; x < NX; x++) if (G[y * NX + x] <= 0.13 && G[(y - 1) * NX + x] > 0.13) { R(x, y, 1, 2, '#b98a4a'); }
    // hiasan: gunung, pokok, istana/menara, rumah
    const mt = (x: number, y: number) => { for (let i = 0; i < 11; i++) { R(x - i, y + i, i * 2 + 1, 1, '#9a7a6a'); R(x, y + i, i + 1, 1, '#7a5a54'); if (i < 4) R(x - i, y + i, i * 2 + 1 - (i === 3 ? 2 : 0), 1, '#fff'); } }, tr = (x: number, y: number, k: number) => { const s = Math.floor(f / 15 + k) % 2; R(x + 2, y + 6, 2, 2, '#7a4a2a'); R(x + s, y, 4, 2, '#2f8f3a'); R(x - 1, y + 2, 7, 4, '#2f8f3a'); R(x, y + 2, 2, 2, '#5fbf5a'); };
    [[62, 44], [72, 48], [158, 44], [150, 50]].forEach(([x, y]) => mt(x, y)); [[42, 68], [50, 72], [92, 66], [112, 76], [118, 98], [90, 92], [178, 48], [184, 42], [206, 74], [166, 66], [176, 92], [30, 98], [40, 102], [142, 62], [60, 62], [212, 88]].forEach(([x, y], i) => tr(x, y, i));
    [[38, 104], [164, 60]].forEach(([x, y]) => { R(x, y, 9, 6, '#fff0d0'); R(x - 1, y - 1, 11, 1, '#d9482f'); R(x, y - 2, 9, 1, '#d9482f'); R(x + 1, y - 3, 7, 1, '#f0603f'); R(x + 4, y + 2, 2, 4, '#7a4a2a'); });
    // laluan titik-titik; menyala ikut kepala
    const N = RT.length, hd = Math.floor(t * N * 1) % N; RT.forEach(([x, y], i) => { const w = i % 4 < 2; if (w) { const on = i <= hd; R(x - 1, y - 1, 3, 3, '#8a5a34'); R(x - 1, y - 1, 2, 2, on ? '#fff' : '#f0c890'); } });
    // jambatan atas laut: papan di bawah laluan
    // nod
    let acc = 0; ND.forEach(([x, y], i) => { if (i) acc = RT.findIndex((p, k) => k >= acc && p[0] === x && p[1] === y); const on = hd >= acc, b = Math.floor(f / 6) % 2; R(x - 4, y - 2, 9, 6, '#4a2a3a'); R(x - 3, y - 3, 7, 8, '#4a2a3a'); R(x - 3, y - 2, 7, 5, on ? '#ff5f4a' : '#4f7fe0'); R(x - 2, y - 2, 5, 1, on ? '#ffb09a' : '#a5c4ff'); R(x - 1, y - 1, 3, 2, '#fff'); if (i === N) R(0, 0, 0, 0, '#fff'); if (i % 2 === 1 || i === ND.length - 1) { R(x + 3, y - 14, 1, 13, '#fff'); R(x + 4, y - 14 + b, 7, 2, on ? '#ffd23f' : '#c9d3e6'); R(x + 4, y - 12 + b, 5, 1, on ? '#ffd23f' : '#c9d3e6'); R(x + 4, y - 11 + b, 3, 1, on ? '#f0a51f' : '#a5b2cc'); } });
    // garisan penamat besar di nod terakhir
    const [ex, ey] = ND[ND.length - 1]; R(ex - 9, ey - 18, 2, 18, '#e8392f'); R(ex + 8, ey - 18, 2, 18, '#e8392f'); R(ex - 9, ey - 21, 19, 5, '#e8392f'); for (let i = 0; i < 7; i++) { R(ex - 6 + i * 2, ey - 20, 2, 1, i % 2 ? '#fff' : '#222'); R(ex - 6 + i * 2, ey - 19, 2, 1, i % 2 ? '#222' : '#fff'); }
    // kepala: kasut kecil melompat
    const [hx, hy] = RT[hd], j = [0, 2, 3, 2][Math.floor(f / 3) % 4], D = RT[Math.min(N - 1, hd + 3)][0] < hx ? -1 : 1, sp = ['.11....', '.111...', '.11111.', '1111111', '2222222', '.3.3.3.']; R(hx - 3, hy + 1, 7, 1, 'rgba(40,20,40,.35)'); sp.forEach((row, yy) => [...row].forEach((ch, xx) => { if (ch !== '.') R(hx - 3 + (D > 0 ? xx : 6 - xx), hy - 6 - j + yy, 1, 1, ch === '1' ? '#ffd23f' : ch === '2' ? '#fff' : '#c9482f'); })); R(hx - 1, hy - 4 - j, 1, 1, '#c9482f'); R(hx + 1, hy - 3 - j, 1, 1, '#c9482f');
    // bot, paus, awan, camar
    const bt = (x0: number, y: number, sp2: number, s: string) => { const x = ((x0 + Math.floor(t * 280) * sp2) % 280) - 20, b = Math.floor(f / 10) % 2; R(x, y + b, 12, 2, '#7a4a2a'); R(x + 1, y + 2 + b, 10, 2, '#5a3420'); R(x + 5, y - 9 + b, 1, 9, '#5a3420'); for (let i = 0; i < 7; i++) R(x + 6, y - 9 + i + b, Math.min(i + 1, 5), 1, s); R(x - 3, y + 3 + b, 2, 1, '#fff'); }; bt(20, 120, 1, '#fff'); bt(160, 14, 1, '#ffb09a');
    seq(4, (i) => { const x = ((i * 74 + Math.floor(t * 300)) % 300) - 30, y = [12, 30, 108, 70][i]; c.globalAlpha = 0.9; R(x + 3, y, 9, 2, '#fff'); R(x, y + 2, 18, 3, '#fff'); R(x + 1, y + 5, 15, 1, '#d5e8ff'); c.globalAlpha = 1; return 0; });
  }} />;
};
