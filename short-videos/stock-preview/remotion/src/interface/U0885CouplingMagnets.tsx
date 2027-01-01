import {TAU, wave} from '../lib';
import {al, Cv, gate, mix, P, sh} from './U0801LoadSeesaw';
// Serbuk besi mengikut medan dua magnet bar
const GX: [number, number][] = []; for (let y = 0; y < 30; y++) for (let x = 0; x < 52; x++) GX.push([20 + x * 37 + (y % 2) * 18, 18 + y * 37]);
const draw = (p: P, t: number) => {
  p.bg('#c9d3cb', '#a9b7ae'); p.glow(500, 200, 1000, '#ffffff', 0.55); const g = gate(t, 0.1, 0.34, 0.6, 0.86), gap = 90 + (1 - g) * 460 - (g > 0.999 ? 0 : 0), vib = Math.sin(TAU * 40 * t) * 2.4 * Math.exp(-(((t - 0.35) / 0.02) ** 2)), L = 420, Y = 600, x0 = 960 - gap / 2 + 44 - L + vib, x1 = 960 + gap / 2 - 44 + vib, rotA = (1 - g) * wave(t, 1, 0.1) * 0.14, rotB = -(1 - g) * wave(t, 1, 0.35) * 0.14;
  const M = [[x0 + L / 2, rotA], [x1 + L / 2, rotB]], pole: [number, number, number][] = []; M.forEach(([cx, a]) => { pole.push([cx - Math.cos(a) * (L / 2 - 24), Y - Math.sin(a) * (L / 2 - 24), 1], [cx + Math.cos(a) * (L / 2 - 24), Y + Math.sin(a) * (L / 2 - 24), -1]); });
  GX.forEach(([x, y], i) => { let fx = 0, fy = 0; pole.forEach(([a, b, q]) => { const dx = x - a, dy = y - b, d = Math.hypot(dx, dy) + 30, k = (q * 1e5) / (d * d * d); fx += dx * k; fy += dy * k; }); const m = Math.hypot(fx, fy), s = Math.min(1, m * 1.15), A = Math.atan2(fy, fx), l = 7 + s * 10; p.line([[x - Math.cos(A) * l, y - Math.sin(A) * l + 2], [x + Math.cos(A) * l, y + Math.sin(A) * l + 2]], al('#ffffff', 0.25), 3 + s * 2); p.line([[x - Math.cos(A) * l, y - Math.sin(A) * l], [x + Math.cos(A) * l, y + Math.sin(A) * l]], al(mix('#75857c', '#27312c', s), 0.5 + s * 0.5), 2.4 + s * 3.4); void i; });
  // alir titik sepanjang jurang
  M.forEach(([cx, a], j) => p.at(cx, Y, a, 1, () => { p.shade(20, 40, L * 0.6, 110, 0.5, '#1f2a24'); const half = (s: number, c: string) => { p.rect(s < 0 ? -L / 2 : 0, -74, L / 2, 148, s < 0 ? [26, 0, 0, 26] : [0, 26, 26, 0], p.lin(0, -74, 0, 74, sh(c, 0.35), c, sh(c, -0.3))); }; half(-1, '#d9382e'); half(1, '#dfe5ea'); p.rect(-L / 2 + 16, -62, L - 32, 14, 7, al('#ffffff', 0.5)); p.rect(-L / 2, -74, L, 148, 26, null, al('#1f2a24', 0.35), 3); [-1, 1].forEach((s) => { const c = s < 0 ? '#ffffff' : '#7b868f'; p.rect(s * 105 - 48, -14, 96, 13, 6, al(c, 0.85)); p.rect(s * 105 - 48, 12, 60, 13, 6, al(c, 0.5)); }); void j; }));
  p.a(g, () => { p.glow(960, Y, 190, '#ffe27a', 0.5 * g); }); const im = Math.exp(-(((t - 0.35) / 0.03) ** 2)) * (t > 0.33 ? 1 : 0.4); p.circ(960, Y, 60 + Math.max(0, t - 0.33) * 3000 * (t < 0.45 ? 1 : 0), null, al('#ffffff', 0.8 * im), 7); p.vig(0.2, '#1f2a24');
};
export const U0885CouplingMagnets = () => <Cv draw={draw} />;
