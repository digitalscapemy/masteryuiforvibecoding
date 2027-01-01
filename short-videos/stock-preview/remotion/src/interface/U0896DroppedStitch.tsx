import {TAU, wave} from '../lib';
import {al, Cv, gate, lp, P, sh, ss} from './U0801LoadSeesaw';
// Rajutan: kolum V; kolum 9 tercicir dan dipulihkan cangkuk dari bawah ke atas
const GW = 106, GH = 74, BL = '#3b62a8', YL = '#ffc845', COLN = 9;
const V = (p: P, x: number, y: number, c: string, s = 1) => p.at(x, y, 0, s, () => { [-1, 1].forEach((q) => { const d = `M${q * 3} 40 C${q * 10} 20 ${q * 48} -10 ${q * 44} -42 C${q * 40} -58 ${q * 18} -52 ${q * 10} -34 C${q * 4} -18 ${q * 2} 14 ${q * 3} 40Z`; p.path(d, sh(c, -0.5)); p.at(q * -1, -3, 0, 0.93, () => p.path(d, c)); for (let k = 0; k < 4; k++) p.line([[q * (12 + k * 7), 14 - k * 17], [q * (24 + k * 6), 4 - k * 17]], al(sh(c, 0.45), 0.5), 3.5); }); });
const draw = (p: P, t: number) => {
  p.bg('#22375f'); const g = gate(t, 0.06, 0.52, 0.66, 0.96), R = 17, top = 1120 - g * 1260, br = wave(t, 1) * 3;
  for (let y = -1; y < R; y++) for (let x = -1; x < 19; x++) { const X = x * GW + 20 + br * Math.sin(x), Y = y * GH + 20; if (x === COLN) { if (Y > top + 30) V(p, X, Y, YL, 1); continue; } const d = Math.abs(x - COLN), pull = d === 1 && Y < top ? Math.sign(x - COLN) * 7 * ss(0, 120, top - Y) : 0; V(p, X + pull, Y, (x + y) % 11 === 0 ? '#5d86cc' : BL); }
  const CX = COLN * GW + 20; // tangga benang longgar
  for (let y = -1; y < R; y++) { const Y = y * GH + 20; if (Y > top - 10) continue; const q: any = []; for (let i = 0; i <= 8; i++) q.push([CX - 62 + i * 15.5, Y + Math.sin((i / 8) * Math.PI) * 15 + wave(t, 2, y * 0.13) * 2]); p.at(3, 8, 0, 1, () => p.curve(q, null, al('#0b1630', 0.5), 15)); p.curve(q, null, sh(YL, -0.4), 15); p.curve(q, null, YL, 10); }
  // gelung terbuka + cangkuk
  const bob = Math.sin(TAU * t * 17) * 15 * (g > 0.01 && g < 0.99 ? 1 : 0), hy = top + 6; if (hy < 1060) { p.path(`M${CX - 30} ${hy + 60} C${CX - 54} ${hy - 20} ${CX - 22} ${hy - 62} ${CX} ${hy - 62} C${CX + 22} ${hy - 62} ${CX + 54} ${hy - 20} ${CX + 30} ${hy + 60}`, null, sh(YL, -0.4), 22); p.path(`M${CX - 30} ${hy + 60} C${CX - 54} ${hy - 20} ${CX - 22} ${hy - 62} ${CX} ${hy - 62} C${CX + 22} ${hy - 62} ${CX + 54} ${hy - 20} ${CX + 30} ${hy + 60}`, null, YL, 15); }
  const vis = gate(t, 0.02, 0.08, 0.54, 0.62); p.at(CX + 10 + (1 - vis) * 900, Math.min(hy, 1150) - 46 + bob + (1 - vis) * 200, 0.72, 1, () => { p.at(12, 24, 0, 1, () => p.line([[6, 14], [6, 760]], al('#0b1630', 0.45), 34)); p.line([[0, 10], [0, 420]], p.lin(-14, 0, 14, 0, '#f6f8fb', '#9aa6b8', '#dfe5ee'), 24); p.path('M0 30 L0 -6 C0 -30 -34 -32 -36 -8 L-30 4', null, '#8c98ab', 19); p.path('M0 30 L0 -6 C0 -30 -34 -32 -36 -8 L-30 4', null, '#eef2f8', 11); p.rect(-27, 400, 54, 420, 27, p.lin(-27, 0, 27, 0, '#ff9d7e', '#e2593f', '#a83622')); p.rect(-15, 420, 9, 360, 4, al('#fff', 0.4)); }); void lp;
  p.c.fillStyle = p.lin(0, 0, 1920, 1080, al('#ffffff', 0.12), al('#ffffff', 0), al('#0b1630', 0.35)); p.c.fillRect(0, 0, 1920, 1080);
};
export const U0896DroppedStitch = () => <Cv draw={draw} />;
