import {TAU} from '../lib';
import {al, Cv, P, sh, ss} from './U0801LoadSeesaw';
// Jalinan tiga helai mengalir ke kanan; kiri = tali longgar terpisah
const CO = ['#efe2c6', '#c8383f', '#2f5fa8'], PR = 320, A = 78;
const pos = (k: number, x: number, t: number): [number, number, number] => { const m = ss(260, 820, x), a = TAU * (x / PR - t * 2 + k / 3); return [x, 560 + (k - 1) * 230 * (1 - m) + Math.sin(a) * (A * m + 16 * (1 - m)), Math.sin(2 * a) * m]; };
const draw = (p: P, t: number) => {
  p.bg('#d9cfbd', '#c9bda7'); for (let i = 0; i < 240; i++) p.line([[i * 8, 0], [i * 8, 1080]], al(i % 2 ? '#ffffff' : '#8c7c60', 0.12), 2.5); for (let i = 0; i < 135; i++) p.line([[0, i * 8], [1920, i * 8]], al(i % 2 ? '#ffffff' : '#8c7c60', 0.1), 2.5); p.glow(500, 160, 900, '#ffffff', 0.35);
  const ST = 9, segs: {k: number; x: number; z: number}[] = []; for (let k = 0; k < 3; k++) for (let x = -40; x < 1960; x += ST) segs.push({k, x, z: pos(k, x + ST / 2, t)[2]}); for (let k = 0; k < 3; k++) { const q: any = []; for (let x = -40; x <= 1960; x += 30) { const [a, b] = pos(k, x, t); q.push([a + 8, b + 26]); } p.line(q, al('#3b2c16', 0.22), 76); }
  segs.sort((a, b) => a.z - b.z || a.x - b.x).forEach(({k, x}) => { const a = pos(k, x - 1, t), b = pos(k, x + ST + 1, t), w = 74, c = CO[k], n = Math.atan2(b[1] - a[1], b[0] - a[0]), nx = -Math.sin(n), ny = Math.cos(n); p.c.lineCap = 'butt'; const Q = (o: number, W2: number, col: string) => { p.c.beginPath(); p.c.moveTo(a[0] + nx * o, a[1] + ny * o); p.c.lineTo(b[0] + nx * o, b[1] + ny * o); p.pen(null, col, W2); }; Q(0, w + 7, sh(c, -0.62)); Q(0, w, sh(c, -0.28)); Q(-5, w * 0.72, c); Q(-16, w * 0.24, sh(c, 0.28)); });
  // pilin benang (bergerak bersama helai)
  const tw: {k: number; x: number; z: number}[] = []; for (let k = 0; k < 3; k++) for (let j = -2; j < 100; j++) { const x = j * 20 + ((t * 2 * PR) % 20); tw.push({k, x, z: pos(k, x, t)[2]}); } tw.forEach(({k, x}) => { const a = pos(k, x, t); const top = [0, 1, 2].every((q) => q === k || Math.abs(pos(q, x, t)[1] - a[1]) > 66 || pos(q, x, t)[2] <= a[2]); if (!top) return; const b = pos(k, x + 4, t), n = Math.atan2(b[1] - a[1], b[0] - a[0]); p.at(a[0], a[1], n, 1, () => p.curve([[-15, -32], [-2, -12], [4, 10], [17, 32]], null, al(sh(CO[k], -0.5), 0.5), 4)); });
  // nod commit pada helai bebas
  for (let k = 0; k < 3; k++) for (let j = -1; j < 5; j++) { const x = j * 160 + ((t * 2 * PR) % 160), m = 1 - ss(420, 620, x); if (m <= 0 || x < -60) continue; const a = pos(k, x, t); p.circ(a[0] + 4, a[1] + 8, 27 * m, al('#3b2c16', 0.4)); p.circ(a[0], a[1], 27 * m, p.c2(a[0], a[1], 27, '#d9a441')); p.circ(a[0], a[1], 10 * m, '#5b3f10'); }
};
export const U0890BraidedHistory = () => <Cv draw={draw} />;
