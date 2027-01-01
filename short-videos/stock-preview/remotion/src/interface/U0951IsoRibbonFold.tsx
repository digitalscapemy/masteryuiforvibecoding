import {TAU} from '../lib';
import {al, Cv, fr, P, sh} from './U0801LoadSeesaw';
// Reben zigzag isometrik memenuhi skrin; jalur bergerak sepanjang reben
const A = 120, hx = A * 0.866, hy = A * 0.5, CO = ['#2b2f86', '#3f46b8', '#5a63dc', '#ff7a66'];
const draw = (p: P, t: number) => {
  p.bg('#1d2064'); const c = p.c; for (let j = -2; j < 9; j++) { const Y = j * A * 1.5; for (let i = -1; i < 11; i++) { const X = i * hx * 2 + (j % 2 ? hx : 0), cc = ((j % 4) + 4) % 4 === 3 ? CO[3] : CO[((j % 4) + 4) % 4];
    const L: [number, number][] = [[X - hx, Y - hy], [X, Y], [X, Y + A], [X - hx, Y + A - hy]], R: [number, number][] = [[X, Y], [X + hx, Y - hy], [X + hx, Y + A - hy], [X, Y + A]], T: [number, number][] = [[X, Y], [X - hx, Y - hy], [X, Y - A], [X + hx, Y - hy]];
    const face = (q: [number, number][], col: string, u0: number, dir: number) => { p.poly(q, col, col, 1.2); p.clip(() => { c.beginPath(); q.forEach((v, k) => (k ? c.lineTo(...v) : c.moveTo(...v))); c.closePath(); }, () => { const [a, b, , d] = q; for (let s = 0; s < 3; s++) { const v = (s + 0.5) / 3; for (let k = -1; k < 3; k++) { const f = (k + fr(u0 + t * 2 * dir)) / 1.5, g = f + 0.34, P0 = (x: number, y: number): [number, number] => [a[0] + (b[0] - a[0]) * x + (d[0] - a[0]) * y, a[1] + (b[1] - a[1]) * x + (d[1] - a[1]) * y]; p.poly([P0(f, v - 0.07), P0(g, v - 0.07), P0(g, v + 0.07), P0(f, v + 0.07)], al('#ffffff', s === 1 ? 0.5 : 0.22)); } } }); };
    face(L, sh(cc, -0.1), 0, 1); face(R, sh(cc, -0.38), 1 / 3 * 0, 1); void T; if (((i * 7 + j * 3) % 5 + 5) % 5 === 0) { const gl = 0.5 + 0.5 * Math.sin(TAU * (t * 2 + i * 0.3 + j * 0.2)); p.poly([L[0], L[1], R[1]], al('#ffffff', 0.06 + 0.1 * gl)); }
  } for (let i = -1; i < 11; i++) { const X = i * hx * 2 + (j % 2 ? hx : 0); c.beginPath(); c.moveTo(X - hx, Y + A - hy); c.lineTo(X, Y + A); c.lineTo(X + hx, Y + A - hy); c.lineTo(X + hx, Y + A + 26 - hy); c.lineTo(X, Y + A + 26); c.lineTo(X - hx, Y + A + 26 - hy); c.closePath(); p.pen(al('#0b0d33', 0.4)); } }
};
export const U0951IsoRibbonFold = () => <Cv draw={draw} />;
