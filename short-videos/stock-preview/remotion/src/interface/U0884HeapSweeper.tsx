import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
import {TAU} from '../lib';
// Pixel art 12px; gerakan berlangkah 15 fps
const S = 12, r = rng(884), GN = '#58d68d', PU = '#8e5bd0', DK = '#1c1233';
const BOT = ['...yyyyyy...', '..ywwwwwwy..', '..wkkkkkkw..', '..wkckkckw..', '..wkkkkkkw..', '..wwwwwwww..', '.ggggggggggg', 'pggwggggwgg.', 'pgggggggggg.', '.gggggggggg.', '..kk....kk..'], CC: any = {y: '#ffd24d', w: '#e9e4ff', k: '#241a44', c: '#6ff7e0', g: '#ff8a5c', p: '#c25a3a'};
const BLK = Array.from({length: 4}, () => Array.from({length: 20}, () => ({u: r() < 0.45, c: [GN, '#3fa9f5', '#f5d442', GN][Math.floor(r() * 4)]})));
const draw = (p: P, tt: number) => {
  const t = Math.floor(tt * 150) / 150, c = p.c, px = (x: number, y: number, w: number, h: number, col: string) => { c.fillStyle = col; c.fillRect(x * S, y * S, w * S, h * S); };
  px(0, 0, 160, 90, '#251846'); for (let y = 0; y < 8; y++) px(0, y * 7, 160, 1, '#2c1d52'); for (let i = 0; i < 70; i++) px((i * 37) % 160, (i * 23) % 52, 1, 1, (i + Math.floor(t * 12)) % 5 ? '#4a3585' : '#bda4ff'); for (let i = 0; i < 9; i++) { const h = 10 + ((i * 29) % 17); px(i * 18 + 2, 56 - h, 13, h, '#35246a'); for (let q = 0; q < 3; q++) for (let j = 0; j < Math.floor(h / 4); j++) px(i * 18 + 4 + q * 3, 58 - h + j * 4, 2, 1, (i + q + j + Math.floor(t * 6)) % 4 ? '#4a3585' : '#6ff7e0'); }
  px(0, 56, 160, 34, DK); // lantai memori: 4 baris blok 8x
  const bx = -16 + Math.floor(Math.min(1, t / 0.7) * 192), rg = (X: number, y: number) => 0.74 + ((X * 7 + y * 31) % 20) / 100, cell = (x: number, y: number) => (t > rg(x, y) ? 0.72 + (t - rg(x, y)) * 4 : Math.min(0.71, (bx + 14 - x) / 192)); for (let y = 0; y < 4; y++) for (let x = 0; x < 20; x++) { const b = BLK[y][x], X = x * 8, Y = 58 + y * 8, d = cell(X, y), swept = b.u && d > 0 && d < 0.72, pop = b.u && d > 0 && d < 0.05; px(X, Y, 7, 7, '#2d1e55'); if (!b.u) { px(X, Y, 7, 7, b.c); px(X, Y, 7, 1, '#ffffff55'); px(X, Y + 6, 7, 1, '#00000044'); px(X + 1, Y + 2, 4, 1, DK); px(X + 1, Y + 4, 3, 1, DK); } else if (!swept) { const g = d <= 0 ? 1 : (d - 0.72) / 0.2; if (d > 0.72 && g < 0.5) { px(X + 2, Y + 2, 3, 3, '#6b6289'); } else { px(X, Y, 7, 7, '#6b6289'); px(X + 1, Y + 1, 2, 2, '#4b4369'); px(X + 4, Y + 3, 2, 3, '#4b4369'); px(X + 2, Y + 5, 1, 1, '#8b82ab'); } } else if (pop) { const e = Math.floor(d / 0.05 * 5); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, q]) => px(X + 3 + a * (e + 1), Y + 3 + q * (e + 1), 1, 1, '#ffd24d')); } }
  // robot di atas lantai + penyapu tegak menyapu semua lajur
  const wk = Math.floor(t * 48) % 2, ry = 34 - wk; px(bx + 13, 54, 3, 34, PU); px(bx + 13, 54, 1, 34, '#b98cf0'); for (let k = 0; k < 11; k++) px(bx + 16, 55 + k * 3 + wk, 2, 2, '#ffd24d'); px(bx + 8, ry + 15, 6, 2, '#c25a3a'); px(bx + 12, ry + 14, 3, 20, PU);
  BOT.forEach((l, j) => [...l].forEach((q, i) => { if (q !== '.') px(bx - 2 + i * 1.0, ry + 7 + j + (j === 10 ? wk : 0), 1, 1, CC[q]); })); [0, 1, 2].forEach((k) => { const u = fr(t * 8 + k / 3); px(bx + 19 + Math.floor(u * 8), 52 - Math.floor(u * 8) + k * 5, 1 + (k % 2), 1, al('#bda4ff', 1 - u)); });
  // bar memori di atas
  px(8, 6, 62, 6, DK); px(9, 7, 60, 4, '#35246a'); const use = 0.45 + 0.5 * Math.abs(fr(t + 0.1) - 0.5) * 1.6; px(9, 7, Math.round(60 * Math.min(1, use)), 4, use > 0.8 ? '#ff6b6b' : GN); void TAU;
};
export const U0884HeapSweeper = () => <Cv draw={draw} />;
