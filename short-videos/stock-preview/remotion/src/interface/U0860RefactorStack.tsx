import {TAU, wave} from '../lib';
import {al, Cv, gate, lp, P, rng} from './U0801LoadSeesaw';
const r = rng(860), CC = ['#7a5af0', '#ff8a3c', '#9d86f7', '#ffffff', '#ffb37a'], BL = Array.from({length: 36}, (_, i) => { const tx = i % 4, ty = Math.floor(i / 4) % 3, tz = Math.floor(i / 12); return {tx, ty, tz, mx: -4.6 + r() * 11, my: -4.6 + r() * 11, mz: 0, sp: r(), c: [CC[0], CC[3], CC[1]][tz], h: r()}; });
// elak bertindih: letak rawak pada grid kasar
const cells: number[][] = []; for (let x = -5; x < 7; x += 1.6) for (let y = -5; y < 7; y += 1.6) if (!(x > -2.4 && x < 2.4 && y > -2.4 && y < 2.4)) cells.push([x, y]); for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; } BL.forEach((b, i) => { b.mx = cells[i % cells.length][0] + r() * 0.4; b.my = cells[i % cells.length][1] + r() * 0.4; });
const draw = (p: P, t: number) => {
  p.bg('#fbfaff', '#ece8fb'); p.iso = [960, 560, 82]; p.glow(960, 500, 900, '#ffffff', 1);
  for (let i = -8; i <= 8; i++) { p.line([p.i(i, -8), p.i(i, 8)], al('#7a5af0', 0.08), 2); p.line([p.i(-8, i), p.i(8, i)], al('#7a5af0', 0.08), 2); } p.poly([p.i(-2.4, -1.9), p.i(2.4, -1.9), p.i(2.4, 1.9), p.i(-2.4, 1.9)], al('#7a5af0', 0.1), al('#7a5af0', 0.45), 3);
  const L = BL.map((b, i) => { const a = 0.05 + (i / 36) * 0.3, z = 0.6 + ((35 - i) / 36) * 0.26, e = gate(t, a, a + 0.1, z, z + 0.1), arc = Math.sin(Math.PI * e) * 2.6, x = lp(b.mx, (b.tx - 2) * 1.02, e), y = lp(b.my, (b.ty - 1.5) * 1.02, e), zz = lp(0, b.tz * 1.0, e) + arc; return {b, x, y, z: zz, e, k: x + y + zz * 0.9 + (e > 0.98 ? 0 : 0)}; });
  L.forEach(({x, y, z}) => p.poly([p.i(x + 0.05, y + 0.05), p.i(x + 1.1, y + 0.05), p.i(x + 1.1, y + 1.1), p.i(x + 0.05, y + 1.1)], al('#3a2a80', 0.16 / (1 + z))));
  L.sort((m, n) => m.k - n.k).forEach(({b, x, y, z, e}) => { p.box(x, y, z + wave(t, 2, b.h) * 0.03 * (1 - e), 0.96, 0.96, 0.94, b.c, al('#3a2a80', 0.18), 1.5); p.face('L', x, y + 0.96, z, () => { const dk = b.c === '#ffffff' ? '#7a5af0' : '#ffffff'; p.rect(0.14, 0.56, 0.5, 0.12, 0.06, al(dk, 0.85)); p.rect(0.14, 0.32, 0.34, 0.12, 0.06, al(dk, 0.5)); }); }); void TAU;
};
export const U0860RefactorStack = () => <Cv draw={draw} />;
