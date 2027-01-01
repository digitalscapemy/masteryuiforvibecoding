import {TAU, wave} from '../lib';
import {al, Cv, P, ss} from './U0801LoadSeesaw';
const orb = (p: P, x: number, y: number, R: number, k: number, a: string, b: string, c: string) => { p.glow(x, y, R * 2.5, a, 0.25 + 0.6 * k); const g = p.c.createRadialGradient(x - R * 0.35, y - R * 0.45, R * 0.05, x, y, R); g.addColorStop(0, al('#ffffff', 0.55 + 0.45 * k)); g.addColorStop(0.3, al(a, 0.55 + 0.45 * k)); g.addColorStop(0.75, al(b, 0.6 + 0.4 * k)); g.addColorStop(1, al(c, 0.75)); p.circ(x, y, R, g); p.circ(x, y, R, null, al('#ffffff', 0.35 + 0.4 * k), 3); p.ell(x - R * 0.34, y - R * 0.55, R * 0.34, R * 0.13, -0.5, al('#ffffff', 0.4 + 0.3 * k)); };
const draw = (p: P, t: number) => {
  p.bg('#dfe9ff', '#ffe9df'); [[300, 200, 700, '#a9c3ff', 0], [1650, 300, 760, '#ffc7ad', 0.3], [1500, 980, 700, '#b7d3ff', 0.6], [420, 940, 720, '#ffd9c4', 0.8]].forEach(([x, y, R, c, f]: any) => p.glow(x + wave(t, 1, f) * 90, y + wave(t, 1, f + 0.25) * 60, R, c, 0.85));
  const a = TAU * t, X = (o: number) => 960 + Math.cos(a + o) * 430, Y = (o: number) => 500 + Math.sin(a + o) * 130, Z = (o: number) => Math.sin(a + o);
  for (let k = 0; k < 90; k++) { const b = (k / 90) * TAU; p.circ(960 + Math.cos(b) * 430, 500 + Math.sin(b) * 130, 3.2, al('#5b78c9', 0.3)); }
  const os = [0, Math.PI].map((o, i) => ({o, i, z: Z(o), k: ss(-0.55, 0.55, Z(o))})).sort((m, n) => m.z - n.z);
  const [bk, ft] = os; // titik data berpindah
  os.forEach(({o, i, z, k}) => { const R = 150 + z * 46; p.shade(X(o), 850, R * 1.1, 26, 0.16 + 0.1 * k, '#4a3b6b'); orb(p, X(o), Y(o), R, k, i ? '#ff9b70' : '#6fa0ff', i ? '#f0643c' : '#3a63e0', i ? '#a93a52' : '#2a3594'); for (let q = 0; q < 2; q++) { const u = (t * 4 + q / 2) % 1; p.circ(X(o), Y(o), R + u * 110, null, al(i ? '#f0643c' : '#3a63e0', (1 - u) * 0.5 * k), 4); } });
  for (let q = 0; q < 14; q++) { const u = (t * 2 + q / 14) % 1, m = Math.sin(Math.PI * u), x = X(bk.o) + (X(ft.o) - X(bk.o)) * u, y = Y(bk.o) + (Y(ft.o) - Y(bk.o)) * u - m * 190; void x; void y; }
  for (let q = 0; q < 26; q++) { const u = (t * 2 + q / 26) % 1, k = q % 2; const o0 = k ? 0 : Math.PI, o1 = k ? Math.PI : 0, m = Math.sin(Math.PI * u), x = X(o0) + (X(o1) - X(o0)) * u, y = Y(o0) + (Y(o1) - Y(o0)) * u - m * 210 * (k ? 1 : -0.5); p.circ(x, y, 7 * m, al(k ? '#3a63e0' : '#f0643c', 0.7 * m)); }
  p.grain(0.03);
};
export const U0840ActivePassive = () => <Cv draw={draw} />;
