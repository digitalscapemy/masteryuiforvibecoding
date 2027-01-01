import {TAU, wave} from '../lib';
import {al, Cv, fr, gate, lp, P, rng, sh} from './U0801LoadSeesaw';
const r = rng(845), TR = Array.from({length: 46}, () => [-14 + r() * 28, (r() < 0.5 ? -1 : 1) * (5 + r() * 8), 0.6 + r() * 0.6, r()]).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
const CC = ['#ef5a4a', '#ffffff', '#3f8fd8', '#ffc43a', '#5b6472', '#35b596'];
const draw = (p: P, t: number) => {
  p.bg('#9fd08a', '#82bd70'); p.iso = [960, 470, 66]; const W0 = 1.05, half = lp(W0, W0 * 3, gate(t, 0.1, 0.32, 0.72, 0.94));
  for (let i = -16; i < 16; i += 2) for (let j = -14; j < 14; j += 2) if ((i + j) % 4 === 0) p.poly([p.i(i, j), p.i(i + 2, j), p.i(i + 2, j + 2), p.i(i, j + 2)], al('#b6e09f', 0.4));
  const quad = (y0: number, y1: number, c: string, z = 0) => p.poly([p.i(-20, y0, z), p.i(20, y0, z), p.i(20, y1, z), p.i(-20, y1, z)], c);
  quad(-half - 0.45, half + 0.45, '#d8b67c'); quad(half + 0.06, half + 0.3, '#b8925a'); quad(-half, half, '#4c535e'); quad(-half + 0.06, -half + 0.13, '#ffffff'); quad(half - 0.13, half - 0.06, '#ffffff');
  for (let l = -2; l <= 2; l++) { const y = l * W0; if (Math.abs(y) > half - 0.4) continue; if (l === 0) { quad(-0.07, -0.02, '#ffc43a'); quad(0.02, 0.07, '#ffc43a'); continue; } for (let k = -14; k < 14; k++) { const x = k * 1.4; p.poly([p.i(x, y - 0.04), p.i(x + 0.7, y - 0.04), p.i(x + 0.7, y + 0.04), p.i(x, y + 0.04)], '#ffffff'); } }
  const tree = (x: number, y: number, s: number) => { const q = p.i(x, y); p.shade(q[0] + 14, q[1] + 6, 44 * s, 20 * s, 0.35, '#234a1c'); p.rect(q[0] - 6 * s, q[1] - 34 * s, 12 * s, 36 * s, 3, '#8a5c33'); [0, 1, 2].forEach((k) => p.poly([[q[0] - (44 - k * 9) * s, q[1] - (24 + k * 30) * s], [q[0] + (44 - k * 9) * s, q[1] - (24 + k * 30) * s], [q[0], q[1] - (84 + k * 30) * s]], k % 2 ? '#3f9a56' : '#348a4b')); };
  TR.filter((q) => q[1] < 0).forEach(([x, y, s]) => tree(x, y, s));
  const car = (x: number, y: number, c: string, d: number, big: boolean) => { const L = big ? 1.5 : 0.95; p.poly([p.i(x - 0.05, y - 0.02), p.i(x + L + 0.14, y - 0.02), p.i(x + L + 0.14, y + 0.66), p.i(x - 0.05, y + 0.66)], al('#1a1f28', 0.35)); p.box(x, y, 0.1, L, 0.54, 0.26, c); if (big) p.box(d > 0 ? x : x + 0.3, y, 0.36, L - 0.3, 0.54, 0.5, sh(c, 0.15)); else p.box(x + 0.22, y + 0.05, 0.36, 0.5, 0.44, 0.22, '#2c3947'); const q = p.i(x + 0.25, y + 0.56, 0.1), w = p.i(x + L - 0.2, y + 0.56, 0.1); [q, w].forEach((e) => p.ell(e[0], e[1], 8, 9, 0, '#1a1f28')); };
  const L: [number, () => void][] = []; for (let l = 0; l < 6; l++) { const y = (l - 3) * W0 + 0.25, d = l < 3 ? -1 : 1, edge = l < 3 ? -y : y + 0.55; const vis = Math.min(1, Math.max(0, (half - edge) * 4)); if (vis <= 0) continue; const sp = [1, 1, 1, 1, 1, 1][l], n = 5; for (let k = 0; k < n; k++) { const u = fr(t * sp * 3 / 1 + k / n + l * 0.137), x = d > 0 ? lp(-15, 15, u) : lp(15, -15, u); L.push([l * 100 + x, () => p.a(vis, () => car(x, y, CC[(k * 2 + l) % 6], d, (k + l) % 4 === 0))]); } } L.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]());
  // kon jalan semasa melebar
  const mv = Math.abs(Math.sin(Math.PI * ((half - W0) / (2 * W0)))); if (mv > 0.03) p.a(mv, () => { for (let k = -10; k < 11; k++) { const q = p.i(k * 1.3, half + 0.55); p.poly([[q[0] - 12, q[1]], [q[0] + 12, q[1]], [q[0], q[1] - 34]], '#ff7a2f'); p.rect(q[0] - 7, q[1] - 18, 14, 6, 1, '#fff'); } });
  TR.filter((q) => q[1] > 0).forEach(([x, y, s]) => tree(x, y, s)); void TAU; void wave;
};
export const U0845LaneWidening = () => <Cv draw={draw} />;
