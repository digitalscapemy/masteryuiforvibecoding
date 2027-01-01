import {TAU} from '../lib';
import {al, Cv, P, rng} from './U0801LoadSeesaw';
// Kolam: garis cermin pada grid titik -> satu gelung tertutup, dilukis berterusan
const G = 7, S = 118, OX = 1060 - ((G - 1) * S) / 2, OY = 540 - ((G - 1) * S) / 2, r = rng(958), ST = Array.from({length: 700}, () => [r() * 1920, r() * 1080, r()]);
// laluan: pantulan dalam segi empat G x G (unit setengah sel), gelung Lissajous-seperti lengkung diagonal
const mk = (m: number, n: number, ph: number) => Array.from({length: 601}, (_, i) => { const u = (i / 600) * TAU, tri = (v: number) => (2 / Math.PI) * Math.asin(Math.sin(v) * 0.985); return [OX + ((G - 1) / 2 + tri(m * u) * (G / 2)) * S, OY + ((G - 1) / 2 + tri(n * u + ph) * (G / 2)) * S] as [number, number]; });
const LP = [mk(7, 6, 0), mk(6, 7, Math.PI / 14)];
const draw = (p: P, t: number) => {
  p.bg('#8f3f26', '#7a3320'); ST.forEach(([x, y, k]) => p.ell(x, y, 2 + k * 9, 1.5 + k * 5, k * 6, al(k > 0.5 ? '#a8532f' : '#6a2a18', 0.4))); p.glow(1060, 540, 760, '#c9693f', 0.35);
  const chalk = (q: [number, number][], a: number, w: number) => { for (let k = 0; k < 3; k++) p.line(q.map(([x, y], i) => [x + Math.sin(i * 1.7 + k * 2) * 1.6, y + Math.cos(i * 2.3 + k) * 1.6] as [number, number]), al('#fff8ec', a * 0.42), w * (1 - k * 0.22)); };
  const n = 600, L = LP[0], h = t * n, len = n * 0.72; chalk(L, 0.22, 8); for (let s = 0; s < 24; s++) { const a = Math.floor(h - len + (s * len) / 24), b = Math.floor(h - len + ((s + 1) * len) / 24), q: [number, number][] = []; for (let i = a; i <= b; i++) q.push(L[((i % n) + n) % n]); chalk(q, Math.min(1, ((s + 1) / 24) * 2.2), 11); }
  for (let y = 0; y < G; y++) for (let x = 0; x < G; x++) { const X = OX + x * S, Y = OY + y * S, d = Math.abs(x - 3) + Math.abs(y - 3), b = 1 + 0.22 * Math.sin(TAU * (t * 2 - d * 0.13)); p.circ(X + 2, Y + 3, 13 * b, al('#4a1c10', 0.4)); p.circ(X, Y, 12 * b, '#fff8ec'); p.circ(X, Y, 5, '#f0b64a'); }
  const H = L[Math.floor(h) % n]; p.glow(H[0], H[1], 70, '#fff3c8', 0.9); p.circ(H[0], H[1], 15, '#ffffff'); for (let k = 0; k < 14; k++) { const q = L[((Math.floor(h - 4 - k * 5) % n) + n) % n]; p.circ(q[0] + Math.sin(k * 5) * 18, q[1] + Math.cos(k * 7) * 18, 3.5 * (1 - k / 14), al('#fff8ec', 0.8)); } p.grain(0.14, 300, 58);
};
export const U0958KolamLoops = () => <Cv draw={draw} />;
