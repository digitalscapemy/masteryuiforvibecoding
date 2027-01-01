import {TAU, wave} from '../lib';
import {al, Cv, fr, gate, P, rng} from './U0801LoadSeesaw';
const r = rng(838), SK = Array.from({length: 34}, () => [r() * TAU, 60 + r() * 190, r()]);
const cop = (p: P, x0: number, y0: number, x1: number, y1: number) => p.lin(x0, y0, x1, y1, '#ffd2a0', '#d98545', '#8f4717', '#e7a468');
const draw = (p: P, t: number) => {
  p.bg('#15161b', '#25262e'); p.glow(640, 420, 900, '#5a4636', 0.55);
  p.rect(290, 60, 720, 980, 36, al('#000', 0.45)); p.rect(270, 40, 720, 980, 36, p.lin(270, 40, 990, 1020, '#3d3e48', '#23242b', '#16171c'), '#4b4c57', 4); [[310, 82], [950, 82], [310, 978], [950, 978]].forEach(([x, y], k) => { p.circ(x, y, 20, p.c2(x, y, 20, '#8f8f99')); p.at(x, y, k, 1, () => p.rect(-14, -2.5, 28, 5, 2, '#33343c')); });
  const open = gate(t, 0.3, 0.37, 0.66, 0.72), a = open * 1.05, L = 520;
  // klip atas dan engsel bawah
  [[540, 250], [720, 250]].forEach(([x]) => { p.rect(x - 46, 190, 92, 150, 12, cop(p, x - 46, 0, x + 46, 0)); p.rect(x - 9, 176, 18, 120, 4, '#1a1b20'); p.rect(x - 52, 320, 104, 34, 8, '#2a2b33', '#4b4c57', 3); p.rect(x - 46, 790, 92, 130, 12, cop(p, x - 46, 0, x + 46, 0)); p.circ(x, 830, 27, p.c2(x, 830, 27, '#c9b79f')); });
  // wayar keluar
  const wire = (x: number, y0: number, y1: number) => { p.line([[x, y0], [x, y1]], '#0c0d10', 40); p.line([[x - 7, y0], [x - 7, y1]], '#7a2f1a', 20); }; [540, 720].forEach((x) => { wire(x, -20, 176); wire(x, 920, 1100); });
  const bl = (x: number) => { const s = Math.sin(a), c = Math.cos(a), tx = x + s * 150, ty = 830 - c * L, w = 26 + s * 12; p.poly([[x - 26, 830], [x + 26, 830], [tx + w, ty], [tx - w, ty]], cop(p, x - 26, 0, x + 60, 0), '#8f4717', 3); p.line([[x - 14, 820], [tx - w * 0.5, ty + 12]], al('#fff3e0', 0.6), 5); return [tx, ty]; };
  const A = bl(540), B = bl(720), hx = (A[0] + B[0]) / 2, hy = A[1] + 96 * Math.cos(a) + 10; p.rect(A[0] - 50, hy - 28, B[0] - A[0] + 100, 56, 14, p.lin(0, hy - 28, 0, hy + 28, '#5b3a24', '#22130a'), '#0e0805', 4); p.rect(hx - 32, hy - 10 , 64, 190, 30, p.lin(hx - 32, 0, hx + 32, 0, '#b0231b', '#f06a52', '#7d120d')); p.circ(hx, hy + 190, 48, p.c2(hx, hy + 190, 48, '#d23a2c'));
  // percikan semasa terbuka
  const u = (t - 0.31) / 0.1; if (u > 0 && u < 1) [540, 720].forEach((x, j) => { p.glow(x, 300, 210 * (1 - u), '#aee3ff', 0.9 * (1 - u)); SK.forEach(([an, d, q], k) => { if (k % 2 !== j) return; const e = 1 - (1 - u) ** 2, X = x + Math.cos(an) * d * e, Y = 310 + Math.sin(an) * d * e + 120 * u * u; p.line([[X, Y], [X - Math.cos(an) * 20 * (1 - u), Y - Math.sin(an) * 20 * (1 - u)]], al(q > 0.5 ? '#ffe6a8' : '#bfe9ff', 1 - u), 5); }); });
  // aliran titik
  const fl = 1 - open; [540, 720].forEach((x, j) => { for (let k = 0; k < 22; k++) { const v = fr(k / 22 + t * 4 * (j ? -1 : 1)), y = -20 + v * 1120, mid = y > 190 && y < 830; p.a((mid ? fl : j === 0 ? (y < 190 ? 1 : fl) : (y > 830 ? 1 : fl)), () => { p.glow(x, y, 34, '#ffc26b', 0.8); p.circ(x, y, 7, '#fff3d6'); }); } });
  // lampu status kanan
  [[1210, 340, '#4df08f', fl], [1210, 560, '#ff5440', open]].forEach(([x, y, c, k]: any) => { p.circ(x, y, 74, p.lin(x - 74, y - 74, x + 74, y + 74, '#70717c', '#1b1c22')); p.circ(x, y, 56, '#101116'); p.circ(x, y, 50, al(c, 0.16)); p.a(k, () => { p.circ(x, y, 50, p.c2(x, y, 50, c)); p.glow(x, y, 230, c, 0.55 + 0.1 * wave(t, 6)); }); p.ell(x - 16, y - 22, 18, 10, -0.5, al('#fff', 0.45)); }); p.vig(0.45, '#000');
};
export const U0838BreakerLever = () => <Cv draw={draw} />;
