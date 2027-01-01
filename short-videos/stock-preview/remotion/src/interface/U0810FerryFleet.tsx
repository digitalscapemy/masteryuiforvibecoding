import {wave} from '../lib';
import {al, Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
const SEA = '#3f7f7a', CR = '#f5e6c5', BR = '#b8432f', DK = '#20413f';
const car = (p: P, x: number, y: number, c: string, v = 0) => p.at(x, y, v, 1, () => { p.rect(-24, -13, 52, 30, 9, al(DK, 0.35)); p.rect(-27, -15, 54, 30, 9, c); p.rect(-10, -12, 22, 24, 5, DK); p.rect(-4, -11, 12, 22, 4, al(CR, 0.5)); });
const C = [BR, '#e2a13c', CR, '#2f6a67', '#d9724a'];
const ferry = (p: P, t: number, ph: number, y: number) => {
  // 0-.12 muat di kiri, .12-.5 belayar, .5-.62 turun, .62-1 balik kosong
  const u = fr(t + ph), x = u < 0.14 ? 520 : u < 0.5 ? lp(520, 1400, ss(0.14, 0.5, u)) : u < 0.64 ? 1400 : lp(1400, 520, ss(0.64, 1, u)), full = u < 0.5 ? 1 : 0;
  const v = (u > 0.14 && u < 0.5 ? Math.sin(Math.PI * (u - 0.14) / 0.36) : 0) - (u > 0.64 ? Math.sin(Math.PI * (u - 0.64) / 0.36) : 0);
  for (let k = 0; k < 7; k++) { const q = fr(t * 4 + k / 7); p.a(Math.abs(v) * (1 - q) * 0.8, () => p.line([[x - Math.sign(v) * (150 + q * 230), y - 20 - q * 42], [x - Math.sign(v) * (190 + q * 230), y - 22 - q * 48]], CR, 7)); p.a(Math.abs(v) * (1 - q) * 0.8, () => p.line([[x - Math.sign(v) * (150 + q * 230), y + 20 + q * 42], [x - Math.sign(v) * (190 + q * 230), y + 22 + q * 48]], CR, 7)); }
  p.at(x, y + wave(t, 2, ph) * 3, 0, 1, () => { p.a(0.3, () => p.rect(-160, -44, 330, 110, 50, DK)); p.rect(-165, -56, 330, 104, [46, 46, 46, 46], BR); p.rect(-150, -46, 300, 84, 34, CR); p.rect(-128, -34, 256, 60, 10, '#d8c79f');
    for (let i = 0; i < 6; i++) { const inK = u < 0.14 ? ss(i * 0.018, i * 0.018 + 0.03, u) : u < 0.5 ? 1 : 1 - ss(0.5 + (5 - i) * 0.018, 0.53 + (5 - i) * 0.018, u); if (inK > 0.01) p.a(inK, () => car(p, -84 + (i % 3) * 84 + (1 - inK) * (full ? -60 : 60), i < 3 ? -18 : 12, C[(i + Math.round(ph * 4)) % 5])); }
    p.rect(-34, -70, 68, 20, 6, DK); p.rect(-34, 42, 68, 20, 6, DK); });
};
const draw = (p: P, t: number) => {
  p.bg('#4d918a', SEA);
  for (let j = 0; j < 17; j++) for (let i = 0; i < 12; i++) { const x = fr((i + (j % 2) * 0.5) / 12 + t * (j % 2 ? 1 : -1) / 12) * 2100 - 90; p.curve([[x, 160 + j * 58], [x + 20, 152 + j * 58], [x + 40, 160 + j * 58], [x + 60, 152 + j * 58]], null, al(CR, 0.2), 4); }
  const shore = (s: number) => { const q: any = [[s < 0 ? -20 : 1940, -20]]; for (let i = 0; i <= 12; i++) q.push([(s < 0 ? 300 : 1620) + Math.sin(i * 1.9 + s) * 24, -20 + i * 94]); q.push([s < 0 ? -20 : 1940, 1120]); p.a(0.35, () => p.at(s < 0 ? 16 : -16, 12, 0, 1, () => p.curve(q, DK))); p.curve(q, '#e7cf94'); p.at(s * 26, 0, 0, 1, () => p.curve(q, '#87a35c')); };
  shore(-1); shore(1);
  p.rect(0, 430, 290, 420, 0, '#8b8878'); p.rect(1630, 430, 300, 420, 0, '#8b8878');
  [500, 640, 780].forEach((y) => { p.rect(260, y - 40, 100, 80, 6, '#c9bb93'); p.rect(1560, y - 40, 100, 80, 6, '#c9bb93'); for (let k = 0; k < 4; k++) { p.rect(20 + k * 76, y + 62, 40, 6, 3, CR); p.rect(1660 + k * 76, y + 62, 40, 6, 3, CR); } });
  [500, 640, 780].forEach((y, l) => { for (let k = 0; k < 7; k++) { const m = fr(t * 6 + 0) ; const x = 232 - k * 72 + ss(0.3, 0.9, m) * 72; p.a(k === 0 ? 1 - ss(0.3, 0.8, m) : 1, () => car(p, x, y, [...C, '#e9d9a8'][(k + Math.floor(t * 6) + l) % 6])); } for (let k = 0; k < 4; k++) { const x = lp(1680, 2000, fr(t * 3 + k / 4 + l * 0.1)); p.a(ss(1680, 1720, x), () => car(p, x, y, C[(k + l) % 4])); } });
  ferry(p, t, 0, 500); ferry(p, t, 1 / 3, 640); ferry(p, t, 2 / 3, 780);
  const tree = (x: number, y: number) => { p.circ(x + 8, y + 10, 34, al(DK, 0.3)); p.circ(x, y, 34, '#4f7a3c'); p.circ(x - 8, y - 8, 20, '#6b9a4c'); };
  [[90, 90], [190, 200], [70, 310], [110, 960], [220, 1010], [1780, 120], [1860, 260], [1740, 320], [1800, 950], [1880, 1020]].forEach(([x, y]) => tree(x, y));
  p.grain(0.1, 300, 8);
};
export const U0810FerryFleet = () => <Cv draw={draw} />;
