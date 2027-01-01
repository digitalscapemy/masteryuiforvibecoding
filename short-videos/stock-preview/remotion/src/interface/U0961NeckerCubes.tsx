import {TAU} from '../lib';
import {Cv, mix, P, sh, ss} from './U0801LoadSeesaw';
// Ilusi kiub: nilai tiga muka bertukar sehingga cembung <-> cekung
const A = 104, hx = A * 0.866, hy = A * 0.5;
const draw = (p: P, t: number) => {
  p.bg('#20262b'); const T = '#2fd0c0', M = '#1a8f8a', D = '#12323a', C3 = [T, M, D]; for (let j = -1; j < 8; j++) for (let i = -1; i < 12; i++) { const X = i * hx * 2 + (j % 2 ? hx : 0), Y = j * A * 1.5, u = ((t - (X * 0.00022 + Y * 0.0003)) % 1 + 1) % 1, e = ss(0.1, 0.3, u) - ss(0.6, 0.8, u), c = (k: number) => mix(C3[k], C3[2 - k], e), top: [number, number][] = [[X, Y], [X - hx, Y - hy], [X, Y - A], [X + hx, Y - hy]], L: [number, number][] = [[X, Y], [X - hx, Y - hy], [X - hx, Y + hy], [X, Y + A]], R: [number, number][] = [[X, Y], [X + hx, Y - hy], [X + hx, Y + hy], [X, Y + A]]; [[top, 0], [L, 1], [R, 2]].forEach(([q, k]: any) => { const col = c(k), m = (f: number) => { const cx = q.reduce((s: number, v: any) => s + v[0], 0) / 4, cy = q.reduce((s: number, v: any) => s + v[1], 0) / 4; return q.map(([x, y]: any) => [cx + (x - cx) * f, cy + (y - cy) * f]); }; p.poly(q, col, col, 1.5); p.poly(m(0.66), sh(col, k === 2 ? 0.1 : -0.14)); p.poly(m(0.32), sh(col, k === 2 ? 0.24 : 0.2)); }); } void TAU;
};
export const U0961NeckerCubes = () => <Cv draw={draw} />;
