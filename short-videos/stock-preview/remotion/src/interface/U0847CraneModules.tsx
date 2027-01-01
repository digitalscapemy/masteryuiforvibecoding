import {TAU, wave} from '../lib';
import {al, Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
const N = '#1c3357', O = '#f07a2b', PA = '#fdfcf8';
const mod = (p: P, x: number, y: number, k: number, t: number) => { p.rect(x - 110, y, 220, 110, 6, PA, N, 5); p.rect(x - 90, y + 20, 96, 9, 4, k % 3 === 0 ? O : N); p.rect(x - 90, y + 42, 70, 6, 3, al(N, 0.5)); p.rect(x - 90, y + 58, 84, 6, 3, al(N, 0.5)); p.circ(x + 62, y + 52, 26, null, N, 4); p.at(x + 62, y + 52, TAU * (t * 2 + k * 0.1), 1, () => { for (let i = 0; i < 4; i++) p.at(0, 0, (i * TAU) / 4, 1, () => p.curve([[3, 0], [13, -9], [21, -2]], null, N, 3.5)); }); for (let i = 0; i < 5; i++) p.line([[x - 90 + i * 14, y + 80], [x - 90 + i * 14, y + 94]], N, 4); };
const draw = (p: P, t: number) => {
  p.bg(PA); for (let i = 0; i < 9; i++) { const y = 150 + i * 90; p.line([[40, y], [1880, y]], al(N, 0.05), 2); } p.line([[60, 960], [1860, 960]], N, 6); for (let i = 0; i < 46; i++) p.line([[80 + i * 40, 984], [58 + i * 40, 1006]], al(N, 0.35), 3);
  [[140, 700, 120], [270, 620, 90], [380, 760, 130]].forEach(([x, y, w]) => { p.rect(x, y, w, 960 - y, 2, null, al(N, 0.2), 3); for (let k = 0; k < 5; k++) p.line([[x + 16, y + 26 + k * 34], [x + w - 16, y + 26 + k * 34]], al(N, 0.14), 3); });
  // 6 modul: 3 lajur x 2 angkat; kemudian turunkan semula dalam urutan songsang
  const C = [1180, 1420], slots = [[0, 2], [1, 2], [0, 3], [1, 3], [0, 4]], n = slots.length, D = 1 / (n * 2), q = t / D, i = Math.floor(q) % (n * 2), f = q % 1, placing = i < n, s = placing ? i : 2 * n - 1 - i, SX = 700, GY = 850;
  const sy = (r: number) => 850 - r * 110; for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) mod(p, C[c], sy(r), r * 2 + c, t);
  slots.forEach(([c, r], k) => { const there = placing ? k < s : k < s; if (there) mod(p, C[c], sy(r), k + 4, t); });
  const g = placing ? f : 1 - f, tx = C[slots[s][0]], ty = sy(slots[s][1]), top = 210, a1 = ss(0.02, 0.26, g), a2 = ss(0.28, 0.62, g), a3 = ss(0.64, 0.92, g), hx = lp(SX, tx, a2), hy = g < 0.45 ? lp(GY, top + 60, a1) : lp(top + 60, ty, a3);
  // timbunan di tanah
  const left = n - s - 1; for (let k = 0; k < Math.min(2, left); k++) mod(p, SX - 20 + 0, GY, 9, t); if (left <= 0) p.rect(SX - 110, 944, 220, 10, 3, al(N, 0.2));
  // kren
  const MX = 980, JY = 130; for (const [x0, x1] of [[MX - 34, MX + 34]]) { p.line([[x0, 960], [x0, JY]], N, 6); p.line([[x1, 960], [x1, JY]], N, 6); for (let k = 0; k < 12; k++) { const y = 960 - k * 69; p.line(k % 2 ? [[x0, y], [x1, y - 69]] : [[x1, y], [x0, y - 69]], N, 4); p.line([[x0, y], [x1, y]], N, 4); } }
  p.line([[500, JY], [1640, JY]], O, 8); p.line([[560, JY - 46], [1560, JY - 46]], O, 6); p.line([[500, JY], [560, JY - 46]], O, 6); p.line([[1640, JY], [1560, JY - 46]], O, 6); for (let k = 0; k < 20; k++) p.line([[560 + k * 50, k % 2 ? JY : JY - 46], [610 + k * 50, k % 2 ? JY - 46 : JY]], O, 4); p.rect(MX - 46, JY + 8, 92, 70, 6, PA, N, 5); p.rect(MX - 30, JY + 22, 44, 34, 3, al(O, 0.3), N, 3); p.line([[MX, JY - 46], [MX, 40], [560, JY - 46]], N, 4); p.line([[MX, 40], [1560, JY - 46]], N, 4);
  p.rect(hx - 34, JY - 6, 68, 24, 5, O, N, 4); p.line([[hx - 12, JY + 18], [hx - 12, hy - 54]], N, 3.5); p.line([[hx + 12, JY + 18], [hx + 12, hy - 54]], N, 3.5); p.rect(hx - 22, hy - 62, 44, 22, 5, N); p.line([[hx, hy - 40], [hx - 90, hy]], N, 4); p.line([[hx, hy - 40], [hx + 90, hy]], N, 4); mod(p, hx, hy, s + 4, t);
  void fr; void wave;
};
export const U0847CraneModules = () => <Cv draw={draw} />;
