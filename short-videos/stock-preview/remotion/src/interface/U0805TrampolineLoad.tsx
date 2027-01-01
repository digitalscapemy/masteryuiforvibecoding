import {TAU} from '../lib';
import {al, Cv, fr, mix, P} from './U0801LoadSeesaw';
// Rangka dawai berunjur: jaring bulat melendut bila bola mendarat bergilir
const B = [{x: -0.45, y: -0.15, r: 0.2, ph: 0, c: '#3346d3'}, {x: 0.42, y: 0.05, r: 0.15, ph: 1 / 3, c: '#ff5d73'}, {x: -0.02, y: 0.42, r: 0.11, ph: 2 / 3, c: '#16a6c9'}];
const pr = (x: number, y: number, z: number, a: number): [number, number, number] => { const X = x * Math.cos(a) - y * Math.sin(a), Y = x * Math.sin(a) + y * Math.cos(a), d = 3.4 + Y * 0.9, s = 2080 / d; return [960 + X * s, 660 + Y * s * 0.42 - z * s * 0.9, s]; };
const draw = (p: P, t: number) => {
  p.bg('#ffffff', '#dfe5f6'); p.shade(960, 930, 900, 130, 0.22, '#27307a');
  const h = B.map((b) => { const u = fr(t * 3 + b.ph), air = 0.72; if (u < air) { const k = u / air; return {z: 4 * k * (1 - k) * (0.42 + b.r), d: 0}; } const k = (u - air) / (1 - air); return {z: 0, d: Math.sin(Math.PI * k) * (0.14 + b.r * 1.5)}; });
  const ang = Math.sin(TAU * t) * 0.16;
  const Z = (x: number, y: number) => { const rr = Math.hypot(x, y), e = Math.max(0, 1 - rr * rr); let z = -0.035 * e; B.forEach((b, i) => { const q = Math.hypot(x - b.x, y - b.y); z -= h[i].d * e * Math.exp(-q * 2.9) * 0.8; const u = fr(t * 3 + b.ph); if (u < 0.35) z += 0.06 * (1 - Math.exp(-u * 30)) * Math.exp(-Math.max(0, u - 0.2) * 20) * e * Math.exp(-u * 9) * Math.cos(q * 12 - u * 40); }); return z; };
  for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + 0.3, q = pr(Math.cos(a) * 1.14, Math.sin(a) * 1.14, 0, ang), g = pr(Math.cos(a) * 1.2, Math.sin(a) * 1.2, -0.34, ang); p.line([[q[0], q[1]], [g[0], g[1]]], '#3a468f', 9); }
  for (let k = 0; k < 72; k++) { const a = (k / 72) * TAU, q = pr(Math.cos(a), Math.sin(a), Z(Math.cos(a), Math.sin(a)), ang), g = pr(Math.cos(a) * 1.14, Math.sin(a) * 1.14, 0, ang); p.line([[q[0], q[1]], [g[0], g[1]]], '#8b97d6', 3); }
  const n = 30, seg = (f: (s: number) => [number, number]) => { let prev: any = null; for (let i = 0; i <= 60; i++) { const [x, y] = f(-1 + i / 30); if (x * x + y * y > 1.0001) { prev = null; continue; } const z = Z(x, y), q = pr(x, y, z, ang); if (prev) p.line([prev, [q[0], q[1]]], mix('#9fb0ee', '#ff5d73', -z * 2.6), 2.2); prev = [q[0], q[1]]; } };
  for (let i = -n / 2; i <= n / 2; i++) { const c = (i / n) * 2; seg((s) => [c, s]); seg((s) => [s, c]); }
  const ring: any = []; for (let k = 0; k < 90; k++) { const a = (k / 90) * TAU, q = pr(Math.cos(a) * 1.14, Math.sin(a) * 1.14, 0, ang); ring.push([q[0], q[1]]); } p.poly(ring, null, '#26307c', 18); p.poly(ring.map(([x, y]: any) => [x, y - 4]), null, al('#8fa0ff', 0.8), 4);
  B.map((b, i) => ({b, i, q: pr(b.x, b.y, (h[i].z || Z(b.x, b.y)) + b.r * 0.95, ang), g: pr(b.x, b.y, Z(b.x, b.y), ang)})).sort((m, k) => m.g[1] - k.g[1]).forEach(({b, q, g, i}) => { const r = b.r * q[2] * 0.9; p.shade(g[0], g[1], r * 1.2, r * 0.45, 0.35 * Math.max(0.15, 1 - h[i].z), '#1a2266'); p.circ(q[0], q[1], r, p.c2(q[0], q[1], r, b.c)); p.ell(q[0] - r * 0.36, q[1] - r * 0.46, r * 0.2, r * 0.12, -0.5, al('#ffffff', 0.7)); });
};
export const U0805TrampolineLoad = () => <Cv draw={draw} />;
