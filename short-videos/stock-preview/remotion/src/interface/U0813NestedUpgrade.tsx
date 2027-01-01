import {TAU, wave} from '../lib';
import {al, Cv, gate, P} from './U0801LoadSeesaw';
// Empat cangkerang terangkat berturutan mendedahkan pelayan lebih kecil
const S = [[3.6, 2.3, '#f4f5f7'], [2.75, 1.85, '#ffb26b'], [1.95, 1.4, '#f4f5f7'], [1.2, 0.95, '#ff7a2f']] as const;
const shell = (p: P, w: number, h: number, z: number, c: string, lid: boolean, t: number, k: number) => {
  const o = -w / 2; if (lid) { p.box(o, o, z, w, w, h, c, al('#c4c8d0', 0.9), 2.5); p.face('L', o, -o, z, () => { p.rect(w * 0.1, h * 0.55, w * 0.5, h * 0.09, h * 0.045, al('#2b3445', 0.55)); p.rect(w * 0.1, h * 0.38, w * 0.34, h * 0.09, h * 0.045, al('#2b3445', 0.3)); for (let i = 0; i < 3; i++) p.circ(w * (0.72 + i * 0.08), h * 0.59, h * 0.045, wave(t, 4, i / 3 + k * 0.2) > 0 ? '#39c08a' : al('#2b3445', 0.4)); }); p.face('R', -o, o, z, () => { for (let i = 0; i < 7; i++) p.rect(w * 0.16 + i * w * 0.1, h * 0.2, w * 0.045, h * 0.6, w * 0.02, al('#1c2433', 0.28)); }); }
  else { p.box(o - 0.08, o - 0.08, z, w + 0.16, w + 0.16, 0.16, '#dfe2e8', '#b9bec9', 2); }
};
const draw = (p: P, t: number) => {
  p.bg('#ffffff', '#e9ecf2'); p.iso = [1230, 700, 132]; p.shade(1230, 740, 620, 250, 0.2, '#3a4258');
  const lift = S.map((_, i) => gate(t, 0.04 + i * 0.1, 0.24 + i * 0.1, 0.56 + (3 - i) * 0.07, 0.75 + (3 - i) * 0.07));
  shell(p, S[0][0], 0, -0.16, '#fff', false, t, 0);
  // yang dalam dahulu (di bawah), cangkerang luar diangkat ke atas
  for (let i = 3; i >= 0; i--) { const z = i === 3 ? 0 : lift[i] * (4.6 + (3 - i) * 0.25), fade = i === 3 ? 1 : 1 - Math.max(0, lift[i] - 0.55) * 2.222; if (i < 3) { const hid = lift[i] < 0.02; if (hid) { shell(p, S[i][0], S[i][1], 0, S[i][2], true, t, i); continue; } } p.a(fade, () => shell(p, S[i][0], S[i][1], z, S[i][2], true, t, i)); if (i < 3 && fade > 0) for (const [a, b] of [[-1, 1], [1, 1], [1, -1]]) { const w = S[i][0] / 2, A = p.i(a * w, b * w, 0), B = p.i(a * w, b * w, z); for (let k = 0; k < 12; k++) p.a(fade * 0.7, () => p.line([[A[0], A[1] + ((B[1] - A[1]) * k) / 12], [A[0], A[1] + ((B[1] - A[1]) * (k + 0.5)) / 12]], '#ff7a2f', 3)); } }
  const q = p.i(0, 0, 0.95), g = lift[2]; p.a(g, () => { p.glow(q[0], q[1], 190, '#ffb26b', 0.5 + 0.3 * wave(t, 4)); for (let k = 0; k < 2; k++) { const u = (t * 4 + k / 2) % 1; p.ell(q[0], q[1], 60 + u * 130, 34 + u * 75, 0, null, al('#ff7a2f', (1 - u) * 0.7), 5); } });
  void TAU;
};
export const U0813NestedUpgrade = () => <Cv draw={draw} />;
