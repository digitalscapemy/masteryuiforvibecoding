import {TAU, wave} from '../lib';
import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
// Lorong masa berulang 1920 px: tugas + titik segerak menegak
const r = rng(899), L = 6, LW = 1920, TS = Array.from({length: L}, (_, l) => { const o: number[][] = []; [0, 640, 1280].forEach((b) => { let x = b + 40; while (x < b + 540) { const w = Math.min(b + 590 - x, 90 + r() * 230); if (w > 50) o.push([x, w]); x += w + 26 + r() * 40; } }); return {o, c: ['#28e7ff', '#ff3fd0', '#8d6bff'][l % 3]}; });
const draw = (p: P, t: number) => {
  p.bg('#05060f', '#0c0820'); const Y = (l: number) => 250 + l * 124, off = fr(t) * LW, NX = 1120; p.glow(NX, 560, 620, '#5a2fd0', 0.35);
  for (let i = 0; i < 25; i++) { const x = ((i * 80 - off) % 2000 + 2000) % 2000 - 40; p.line([[x, 170], [x, 950]], al('#8d9bff', 0.07), 2); } for (let l = 0; l < L; l++) p.line([[0, Y(l)], [1920, Y(l)]], al('#8d9bff', 0.2), 3);
  const bar = (x: number, y: number, w: number, c: string) => { const act = NX > x && NX < x + w, done = NX >= x + w, g = act ? 1 : done ? 0.5 : 0.28; if (act) { p.rect(x - 16, y - 46, w + 32, 92, 46, al(c, 0.1)); p.rect(x - 8, y - 38, w + 16, 76, 38, al(c, 0.16)); } p.rect(x, y - 29, w, 58, 29, al(c, 0.1 + g * 0.12), al(c, 0.35 + g * 0.65), act ? 6 : 4); if (act || done) { const k = done ? w : NX - x; p.clip(() => { p.c.beginPath(); p.c.roundRect(x + 7, y - 22, w - 14, 44, 22); }, () => p.rect(x, y - 29, k, 58, 0, p.lin(x, 0, x + k, 0, al(c, 0.15 * g + 0.05), al(c, act ? 0.85 : 0.28)))); } if (act) { p.rect(x, y - 29, w, 58, 29, null, al('#ffffff', 0.7), 2); } };
  for (let l = 0; l < L; l++) for (const o of [0, LW]) TS[l].o.forEach(([x, w]) => { const X = x - off + o; if (X > -400 && X < 1960) bar(X, Y(l), w, TS[l].c); });
  // palang segerak
  for (let k = 0; k < 7; k++) { const x = k * 640 + 612 - off - 640; if (x < -40 || x > 1960) continue; const d = NX - x, h = d > -10 && d < 260 ? Math.exp(-Math.max(0, d) / 70) : 0, c = h > 0.03 ? '#ffffff' : '#8d9bff'; p.line([[x, Y(0)], [x, Y(5)]], al(c, 0.14 + h * 0.5), 14); p.line([[x, Y(0)], [x, Y(5)]], al(c, 0.55 + h * 0.45), 4); for (let l = 0; l < L; l++) { p.circ(x, Y(l), 13 + h * 9, '#05060f', al(c, 0.7 + h * 0.3), 5); if (h > 0.05) p.glow(x, Y(l), 80, TS[l].c, h); } }
  // garis sekarang
  p.line([[NX, 130], [NX, 980]], al('#ffffff', 0.12), 22); p.line([[NX, 130], [NX, 980]], '#ffffff', 4); p.poly([[NX - 22, 106], [NX + 22, 106], [NX, 140]], '#ffffff'); for (let l = 0; l < L; l++) { p.circ(NX, Y(l), 9, '#ffffff'); p.glow(NX, Y(l), 46 + 10 * wave(t, 8, l / 6), TS[l].c, 0.8); } p.vig(0.5, '#000'); void TAU;
};
export const U0899ParallelThreads = () => <Cv draw={draw} />;
