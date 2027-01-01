import {TAU} from '../lib';
import {al, Cv, fr, lp, P} from './U0801LoadSeesaw';
// Bola mengikut laluan poligon tertutup antara bumper; setiap segmen masa sama ikut panjang
const BP: [number, number, number, string][] = [[1120, 300, 92, '#28e0ff'], [1520, 420, 104, '#ff4fd8'], [1200, 640, 110, '#9b6bff'], [1620, 800, 84, '#28e0ff'], [1340, 920, 70, '#ff4fd8'], [880, 480, 80, '#ffd24d'], [900, 850, 88, '#28e0ff']];
const mk = (seq: [number, number][]) => { const V = seq.map(([b, a]) => [BP[b][0] + Math.cos(a) * (BP[b][2] + 24), BP[b][1] + Math.sin(a) * (BP[b][2] + 24)]), D = V.map((v, i) => { const w = V[(i + 1) % V.length]; return Math.hypot(w[0] - v[0], w[1] - v[1]); }), S = D.reduce((a, b) => a + b, 0), T: number[] = [0]; D.forEach((d) => T.push(T[T.length - 1] + d / S)); return {V, T, b: seq.map((q) => q[0])}; };
const R = [mk([[0, 0.9], [1, 2.9], [2, -0.7], [6, -0.5], [5, 0.9], [2, 3.3]]), mk([[1, 1.7], [3, -1.9], [2, 0.5], [4, -2.2], [6, 0.1], [2, 2.6], [0, 1.5]]), mk([[5, -0.5], [0, 3.4], [1, 3.6], [2, -1.2], [5, 0.2], [6, -1.3]])], COL = ['#ffffff', '#ffe27a', '#8dffcf'], K = [2, 2, 2];
const at = (q: any, u: number) => { const v = fr(u); let i = 0; while (i < q.T.length - 2 && v >= q.T[i + 1]) i++; const k = (v - q.T[i]) / (q.T[i + 1] - q.T[i]), a = q.V[i], b = q.V[(i + 1) % q.V.length]; return [lp(a[0], b[0], k), lp(a[1], b[1], k)]; };
const draw = (p: P, t: number) => {
  p.bg('#120626', '#1d0a3a'); p.glow(1300, 600, 900, '#5b1fb0', 0.5); for (let i = 0; i < 26; i++) for (let j = 0; j < 15; j++) p.circ(50 + i * 76, 20 + j * 76, 2.2, al('#8a6bff', 0.3));
  const tube = (d: () => void, c: string, w: number) => { d(); p.pen(null, al(c, 0.14), w * 5); d(); p.pen(null, al(c, 0.28), w * 2.6); d(); p.pen(null, c, w); d(); p.pen(null, '#ffffff', w * 0.35); };
  tube(() => { p.c.beginPath(); p.c.roundRect(700, 90, 1120, 940, 150); }, '#6a4dff', 9);
  for (let k = 0; k < 24; k++) { const a = fr(k / 24 - t * 2); p.circ(740 + (k % 12) * 0 + 0, 0, 0, '#fff'); void a; }
  const hit = BP.map(() => 0), dir = BP.map(() => 0); R.forEach((q, j) => q.b.forEach((b: number, i: number) => { const d = fr(t * K[j] + (j * 0.31 + 0.07) - q.T[i]); const e = d < 0.3 ? Math.exp(-d * 26) : 0; if (e > hit[b]) { hit[b] = e; dir[b] = 1; } }));
  BP.forEach(([x, y, r, c], i) => { const h = hit[i], rr = r * (1 + h * 0.09); p.glow(x, y, r * 2.5, c, 0.28 + h * 0.6); p.circ(x, y, rr, p.rad(x, y, rr, al(c, 0.55 * h + 0.1), al('#1b0b38', 0.95))); tube(() => { p.c.beginPath(); p.c.arc(x, y, rr, 0, TAU); }, c, 8); p.circ(x, y, rr * 0.66, null, al(c, 0.6), 3); const s = rr * 0.36; for (let k = 0; k < 3; k++) { p.rect(x - s, y - s * 0.95 + k * s * 0.7, s * 2, s * 0.5, s * 0.15, al(c, 0.25 + h * 0.5), al('#ffffff', 0.8), 2); p.circ(x + s * 0.7, y - s * 0.7 + k * s * 0.7, s * 0.1, '#fff'); } const u = 1 - h; if (h > 0.02) p.circ(x, y, rr + u * 70, null, al(c, h), 5); });
  R.forEach((q, j) => { for (let k = 22; k >= 0; k--) { const [x, y] = at(q, t * K[j] + (j * 0.31 + 0.07) - k * 0.0035); p.circ(x, y, 19 * (1 - k / 26), al(COL[j], k ? 0.16 * (1 - k / 23) : 1)); } const [x, y] = at(q, t * K[j] + (j * 0.31 + 0.07)); p.glow(x, y, 90, COL[j], 0.7); p.circ(x, y, 19, p.c2(x, y, 19, COL[j])); });
  p.vig(0.45, '#05010f');
};
export const U0839BumperTraffic = () => <Cv draw={draw} />;
