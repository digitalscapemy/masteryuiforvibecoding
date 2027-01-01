import {TAU} from '../lib';
import {al, Cv, P, ss} from './U0801LoadSeesaw';
const LN = '#dff0ff';
const gear = (p: P, x: number, y: number, n: number, m: number, rot: number, hub: number, sp: number) => { const R = (n * m) / 2, a = R + m * 0.95, d = R - m * 1.15, q: any = []; for (let i = 0; i < n; i++) { const b = rot + (i / n) * TAU, s = TAU / n; [[-0.27, d], [-0.2, R], [-0.11, a], [0.11, a], [0.2, R], [0.27, d]].forEach(([k, r]) => q.push([x + Math.cos(b + k * s) * r, y + Math.sin(b + k * s) * r])); } p.poly(q, al('#8ec8ff', 0.1), LN, 3.5); p.circ(x, y, R, null, al(LN, 0.35), 1.5); p.circ(x, y, d * 0.84, null, al(LN, 0.8), 2); for (let k = 0; k < sp; k++) { const b = rot + (k / sp) * TAU; [-1, 1].forEach((s) => p.line([[x + Math.cos(b) * hub - Math.sin(b) * 9 * s, y + Math.sin(b) * hub + Math.cos(b) * 9 * s], [x + Math.cos(b) * d * 0.84 - Math.sin(b) * 13 * s, y + Math.sin(b) * d * 0.84 + Math.cos(b) * 13 * s]], al(LN, 0.85), 2)); } p.circ(x, y, hub, '#124a86', LN, 3); p.circ(x, y, hub * 0.45, null, LN, 2.5); p.line([[x - R * 1.2, y], [x + R * 1.2, y]], al('#ffd479', 0.35), 1.5); p.line([[x, y - R * 1.2], [x, y + R * 1.2]], al('#ffd479', 0.35), 1.5); };
const draw = (p: P, t: number) => {
  p.bg('#0f4c8a', '#0b3a6e'); for (let i = 0; i <= 64; i++) p.line([[i * 30, 0], [i * 30, 1080]], al('#bfe0ff', i % 5 ? 0.07 : 0.18), 1.5); for (let i = 0; i <= 36; i++) p.line([[0, i * 30], [1920, i * 30]], al('#bfe0ff', i % 5 ? 0.07 : 0.18), 1.5);
  const m = 15, N = [40, 16, 32, 12]; // kelajuan: simetri gigi kekal (putaran = gandaan gigi)
  const sh = 8, r0 = (sh * TAU * t) / N[0], P0: any = [1040, 620]; const pos = (q: any, R: number, a: number): any => [q[0] + Math.cos(a) * R, q[1] + Math.sin(a) * R];
  const a1 = -2.5, q1 = pos(P0, (m * (N[0] + N[1])) / 2, a1), a2 = -0.75, q2 = pos(P0, (m * (N[0] + N[2])) / 2, a2), a3 = 0.35, q3 = pos(q2, (m * (N[2] + N[3])) / 2, a3);
  const mate = (ra: number, na: number, nb: number, a: number) => Math.PI + a + (a - ra) * (na / nb) + Math.PI / nb; const r1 = mate(r0, N[0], N[1], a1), r2 = mate(r0, N[0], N[2], a2), r3 = mate(r2, N[2], N[3], a3);
  gear(p, P0[0], P0[1], N[0], m, r0, 62, 5); gear(p, q1[0], q1[1], N[1], m, r1, 34, 4); gear(p, q2[0], q2[1], N[2], m, r2, 48, 8); gear(p, q3[0], q3[1], N[3], m, r3, 28, 3);
  // garis dimensi & bar nisbah
  const dim = (a: any, b: any, o: number) => { p.line([[a[0], a[1]], [a[0], o]], al(LN, 0.5), 1.5); p.line([[b[0], b[1]], [b[0], o]], al(LN, 0.5), 1.5); p.line([[a[0], o - 12], [b[0], o - 12]], LN, 2.5); [[a, 1], [b, -1]].forEach(([q, s]: any) => p.poly([[q[0], o - 12], [q[0] + 18 * s, o - 19], [q[0] + 18 * s, o - 5]], LN)); };
  dim([P0[0] - 300, 620], [P0[0] + 300, 620], 1010);
  for (let i = 0; i < 4; i++) { const y = 330 + i * 92; p.circ(150, y, 20, null, LN, 3); p.at(150, y, [r0, r1, r2, r3][i], 1, () => p.line([[0, 0], [20, 0]], '#ffd479', 4)); p.rect(200, y - 12, 380, 24, 4, null, al(LN, 0.5), 2); p.rect(204, y - 8, 372 * (12 / N[i]) , 16, 3, al('#ffd479', 0.85)); for (let k = 0; k < 6; k++) { const u = (k / 6 + t * 2) % 1; p.rect(204 + u * 372 * (12 / N[i]), y - 8, 5, 16, 1, al('#0f4c8a', 0.6)); } }
  p.rect(36, 36, 1848, 1008, 4, null, al(LN, 0.6), 3); void ss;
};
export const U0823GearboxRatio = () => <Cv draw={draw} />;
