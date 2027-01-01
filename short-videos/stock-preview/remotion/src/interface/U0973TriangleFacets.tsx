import {TAU, wave} from '../lib';
import {al, Cv, mix, P, rng} from './U0801LoadSeesaw';
const r = rng(973), NX = 15, NY = 9, V = Array.from({length: (NX + 1) * (NY + 1)}, () => [(r() - 0.5) * 76, (r() - 0.5) * 76, r(), r()]);
const draw = (p: P, t: number) => {
  p.bg('#0e4a5c'); const la = TAU * t, L = [Math.cos(la) * 0.62, Math.sin(la) * 0.62, 0.62], v = (i: number, j: number): [number, number, number] => { const q = V[j * (NX + 1) + i]; return [-100 + i * 142 + (j % 2) * 71 + q[0] + Math.sin(TAU * (t + q[2])) * 14, -80 + j * 140 + q[1] + Math.cos(TAU * (t + q[2])) * 14, q[3] * 130 + 26 * Math.sin(TAU * (t + q[3]))]; }; const F = (a: any, b: any, c: any, k: number) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; let n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; const m = Math.hypot(...n) * Math.sign(n[2] || 1) || 1; n = n.map((q) => q / m); const d = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]), s = d ** 5, col = d < 0.5 ? mix('#0a3346', '#157a8c', d * 2) : mix('#157a8c', '#8ff0e4', (d - 0.5) * 2); p.poly([[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]], col, col, 1.4); if (s > 0.35) p.poly([[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]], al('#ffffff', (s - 0.35) * 0.55)); void k; };
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = v(i, j), b = v(i + 1, j), c = v(i, j + 1), d = v(i + 1, j + 1); if (j % 2) { F(a, b, d, i); F(a, d, c, i); } else { F(a, b, c, i); F(b, d, c, i); } } void wave;
};
export const U0973TriangleFacets = () => <Cv draw={draw} />;
