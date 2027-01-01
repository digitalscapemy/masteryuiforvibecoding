import {TAU, wave} from '../lib';
import {al, Cv, P, rng, ss} from './U0801LoadSeesaw';
const r = rng(880), CO = ['#2f6fdb', '#f2b32c', '#16325c', '#7fb0f2'], LN = Array.from({length: 13}, (_, i) => ({i: [0, 1, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0][i], w: Array.from({length: 2 + Math.floor(r() * 3)}, () => [60 + r() * 150, Math.floor(r() * 4)])}));
const cut = (p: P, fn: (c: string) => void, c: string, d = 9) => { p.at(d * 0.6, d, 0, 1, () => fn(al('#16325c', 0.2))); fn(c); };
const lines = (p: P, mark: number) => LN.forEach((l, j) => { let x = 330 + l.i * 80; const y = 150 + j * 62; cut(p, (c) => p.circ(262, y + 14, 9, c), '#c9d7ec', 3); l.w.forEach(([w, c], k) => { const bad = j === 4 && k === 1, ok = j === 9 && k === 0; cut(p, (q) => p.rect(x, y, w, 28, 14, q), bad ? (mark > 0.5 ? '#3fb27a' : '#ef5a4a') : ok ? '#3fb27a' : CO[c], 4); x += w + 22; }); });
const draw = (p: P, t: number) => {
  p.bg('#dbe7f8'); cut(p, (c) => p.curve([[1300, -60], [1500, 200], [1420, 520], [1640, 800], [1560, 1140], [1980, 1140], [1980, -60]], c, null, 0, true), '#f2b32c', -12); cut(p, (c) => p.curve([[1500, -60], [1680, 260], [1600, 560], [1800, 820], [1740, 1140], [1980, 1140], [1980, -60]], c, null, 0, true), '#2f6fdb', -12);
  cut(p, (c) => p.rect(190, 70, 1180, 940, 18, c), '#ffffff', 16); [0, 1, 2].forEach((k) => cut(p, (c) => p.circ(1310, 130 + k * 46, 12, c), ['#ef5a4a', '#f2b32c', '#3fb27a'][k], 3)); const mark = ss(0.28, 0.32, t) * (1 - ss(0.93, 0.98, t)); lines(p, mark);
  // laluan kanta: berhenti pada baris 4, kemudian 9
  const a = TAU * t, x = 760 + Math.sin(a * 2) * 330, y = 540 - Math.cos(a) * 250 + Math.sin(a * 3) * 30, R = 176, Z = 1.55, tl = -0.72 + wave(t, 1) * 0.06;
  p.at(x, y, tl + Math.PI / 2 + 0.72, 1, () => undefined); const hx = x + Math.cos(0.8 + wave(t, 1) * 0.08) * (R + 20), hy = y + Math.sin(0.8 + wave(t, 1) * 0.08) * (R + 20), ang = 0.8 + wave(t, 1) * 0.08;
  p.at(hx, hy, ang, 1, () => { cut(p, (c) => p.rect(-10, -24, 70, 48, 8, c), '#9fb3cf', 14); cut(p, (c) => p.rect(46, -38, 270, 76, 30, c), '#16325c', 14); cut(p, (c) => p.rect(80, -18, 190, 14, 7, c), '#3c5c8f', 1); });
  p.circ(x + 12, y + 20, R + 24, al('#16325c', 0.24)); p.circ(x, y, R, '#ffffff'); p.clip(() => { p.c.beginPath(); p.c.arc(x, y, R, 0, TAU); }, () => { p.rect(x - R, y - R, R * 2, R * 2, 0, '#f3f8ff'); p.at(x, y, 0, Z, () => p.at(-x, -y, 0, 1, () => lines(p, mark))); p.ell(x - 70, y - 90, 90, 36, -0.7, al('#ffffff', 0.55)); }); p.circ(x, y, R + 11, null, '#16325c', 24); p.arc(x, y, R + 15, -2.6, -1.2, '#4b6da3', 7);
};
export const U0880ReviewLens = () => <Cv draw={draw} />;
