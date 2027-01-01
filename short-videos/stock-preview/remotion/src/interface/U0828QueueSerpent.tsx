import {TAU, wave} from '../lib';
import {Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
// Laluan berliku (boustrophedon) ke pintu; jumlah titik bernafas
const ROWS = 5, X0 = 760, X1 = 1660, Y0 = 220, DY = 150, R = DY / 2, LEN = (X1 - X0) * ROWS + Math.PI * R * (ROWS - 1) + 260;
const at = (s: number): [number, number] => { let d = LEN - s; /* d = jarak dari ekor */ d = d - 0; const L = X1 - X0; for (let r = 0; r < ROWS; r++) { const dir = r % 2 ? -1 : 1, y = Y0 + r * DY; const l = L + (r === ROWS - 1 ? 260 : 0); if (d <= l || r === ROWS - 1) return [dir > 0 ? X0 + d : X1 - d, y]; d -= l; const arc = Math.PI * R; if (d <= arc) { const a = d / R; return [dir > 0 ? X1 + Math.sin(a) * R : X0 - Math.sin(a) * R, y + R - Math.cos(a) * R]; } d -= arc; } return [0, 0]; };
const GAP = 58, N = Math.floor(LEN / GAP);
const draw = (p: P, t: number) => {
  p.bg('#ffffff'); const rail: any = []; for (let i = 0; i <= 260; i++) rail.push(at((i / 260) * LEN));
  p.line(rail, '#f0f0ee', 92); p.line(rail, '#ffffff', 76);
  const vis = (s: number) => { const tail = LEN * (0.56 + 0.4 * wave(t, 1)); return 1 - ss(tail - 160, tail, s); };
  const sh = t * 12; for (let i = -1; i < N + 1; i++) { const s = (i + 1 - fr(sh)) * GAP, id = (((i + Math.floor(sh)) % 12) + 12) % 12; if (s < 0 || s > LEN) continue; const [x, y] = at(s), k = vis(s) * ss(0, 30, s); if (k < 0.01) continue; const red = id === 4; const b = 1 + 0.1 * Math.sin(TAU * (t * 2 + s / 360)); p.circ(x, y, (red ? 25 : 20) * k * b, red ? '#ff3b2f' : '#111111'); if (!red && id % 3 === 0) p.circ(x, y, 8 * k, '#fff'); }
  // pintu: dua bar + bulatan keluar
  const e = at(0), o = Math.sin(Math.PI * fr(sh)); p.rect(e[0] + 26, e[1] - 78 - o * 12, 18, 62, 9, '#111'); p.rect(e[0] + 26, e[1] + 16 + o * 12, 18, 62, 9, '#111');
  for (let k = 0; k < 3; k++) { const u = fr(sh / 2 + k / 3); p.circ(e[0] + 84 + u * 150, e[1], 20 * (1 - u), '#111'); }
  // penunjuk panjang barisan
  const q = 0.56 + 0.4 * wave(t, 1); p.rect(150, 300, 12, 480, 6, '#ececea'); p.rect(150, 300 + 480 * (1 - q), 12, 480 * q, 6, '#ff3b2f'); p.circ(156, 300 + 480 * (1 - q), 22, '#fff', '#ff3b2f', 9); void lp;
};
export const U0828QueueSerpent = () => <Cv draw={draw} />;
