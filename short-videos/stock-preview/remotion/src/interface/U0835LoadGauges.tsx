import {TAU, wave} from '../lib';
import {al, Cv, P} from './U0801LoadSeesaw';
const A0 = 0.78 * Math.PI, SW = 1.44 * Math.PI;
const gauge = (p: P, x: number, y: number, R: number, v: number, t: number, k: number) => {
  p.shade(x + 10, y + 26, R * 1.24, R * 1.22, 0.6, '#0a0d05'); const ch = p.c.createConicGradient(0.6, x, y); ['#fbfbf6', '#7f857a', '#e9ece2', '#4d5148', '#f4f6ee', '#8b9184', '#d9ddd0', '#5b6055', '#fbfbf6'].forEach((c, i) => ch.addColorStop(i / 8, c)); p.circ(x, y, R * 1.12, ch); p.circ(x, y, R * 1.02, '#2a2d22'); p.circ(x, y, R, p.rad(x, y - R * 0.3, R * 1.3, '#f6efd6', '#eadfbc', '#c9bb8d'));
  for (let i = 0; i <= 40; i++) { const a = A0 + (i / 40) * SW, b = i % 5 === 0, hot = i > 32, c = Math.cos(a), s = Math.sin(a); p.c.lineCap = 'butt'; p.line([[x + c * R * (b ? 0.76 : 0.82), y + s * R * (b ? 0.76 : 0.82)], [x + c * R * 0.89, y + s * R * 0.89]], hot ? '#c2391f' : '#2c2f22', b ? 8 : 4); }
  p.arc(x, y, R * 0.93, A0 + SW * 0.8, A0 + SW, '#c2391f', R * 0.04, 'butt');
  // ikon: cip, bar memori, anak panah
  p.at(x, y + R * 0.5, 0, R / 240, () => { if (k === 0) { p.rect(-26, -26, 52, 52, 8, null, '#3d4a2a', 7); p.rect(-10, -10, 20, 20, 3, '#3d4a2a'); for (let i = -1; i < 2; i++) { p.line([[i * 15, -30], [i * 15, -42]], '#3d4a2a', 6); p.line([[i * 15, 30], [i * 15, 42]], '#3d4a2a', 6); } } else if (k === 1) { p.rect(-46, -18, 92, 34, 5, null, '#3d4a2a', 7); for (let i = 0; i < 4; i++) p.rect(-34 + i * 19, -8, 11, 14, 2, '#3d4a2a'); } else { [-1, 1].forEach((s) => { p.line([[s * 18, 30], [s * 18, -30]], '#3d4a2a', 8); p.line([[s * 18 - 14, -s * -16], [s * 18, -s * -32], [s * 18 + 14, -s * -16]], '#3d4a2a', 8); }); } });
  const a = A0 + v * SW; p.at(x + 7, y + 10, a, 1, () => p.poly([[-R * 0.18, -7], [R * 0.82, -2], [R * 0.82, 2], [-R * 0.18, 7]], al('#000', 0.25))); p.at(x, y, a, 1, () => p.poly([[-R * 0.18, -8], [R * 0.84, -2.5], [R * 0.84, 2.5], [-R * 0.18, 8]], '#d4401f')); p.circ(x, y, R * 0.11, p.c2(x, y, R * 0.11, '#70766a'));
  p.clip(() => { p.c.beginPath(); p.c.arc(x, y, R, 0, TAU); }, () => p.poly([[x - R, y - R], [x + R * 0.1, y - R], [x - R * 0.55, y + R], [x - R, y + R]], al('#ffffff', 0.13))); void t;
};
const draw = (p: P, t: number) => {
  p.bg('#5d6b3a', '#46522a', '#2b331a'); p.glow(700, 100, 1000, '#c6d68a', 0.35); p.rect(0, 250, 1920, 22, 0, p.lin(0, 250, 0, 272, '#f2f4ea', '#8a9080', '#e4e7da')); p.rect(0, 960, 1920, 18, 0, p.lin(0, 960, 0, 978, '#f2f4ea', '#8a9080', '#e4e7da')); p.rect(0, 272, 1920, 688, 0, p.lin(0, 272, 0, 960, '#37411f', '#4d5a2f', '#333c1e'));
  const jit = (k: number) => 0.008 * wave(t, 20, k); gauge(p, 380, 620, 226, 0.48 + 0.3 * wave(t, 1, 0.1) + 0.1 * wave(t, 3) + jit(0), t, 0); gauge(p, 1540, 620, 226, 0.45 + 0.24 * wave(t, 2, 0.4) + jit(0.3), t, 2); gauge(p, 960, 620, 290, 0.5 + 0.38 * wave(t, 1, 0.55) + 0.06 * wave(t, 4) + jit(0.6), t, 1);
  for (let i = 0; i < 6; i++) { const x = 760 + i * 80, on = wave(t, 2, i / 6) > 0; p.circ(x, 1020, 17, p.c2(x, 1020, 17, '#9aa08e')); p.circ(x, 1020, 11, on ? ['#ffcf4d', '#7fe07a'][i % 2] : '#3a4125'); if (on) p.glow(x, 1020, 46, ['#ffcf4d', '#7fe07a'][i % 2], 0.6); } p.vig(0.4, '#0a0d05');
};
export const U0835LoadGauges = () => <Cv draw={draw} />;
