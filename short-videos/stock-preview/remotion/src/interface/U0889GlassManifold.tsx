import {TAU, wave} from '../lib';
import {al, Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
// Pokok kaca terbalik: corong -> cabang -> bulb
type Nd = {x: number; y: number; d: number; kids: Nd[]}; const mk = (x: number, y: number, d: number, w: number): Nd => ({x, y, d, kids: d >= 3 ? [] : [-1, 1].map((s) => mk(x + s * w, y + [190, 180, 170][d], d + 1, w * 0.5))}); const RT = mk(960, 230, 0, 400); const LV: Nd[] = [], EDG: [Nd, Nd][] = []; const walk = (n: Nd) => { if (!n.kids.length) LV.push(n); n.kids.forEach((k) => { EDG.push([n, k]); walk(k); }); }; walk(RT);
const CO = ['#ffd28a', '#7fd0ff', '#ff9fb4', '#a8f0c6'], bz = (a: Nd, b: Nd, u: number): [number, number] => { const v = 1 - u, c1: [number, number] = [a.x, a.y + 100], c2: [number, number] = [b.x, b.y - 110]; return [v ** 3 * a.x + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u ** 3 * b.x, v ** 3 * a.y + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u ** 3 * b.y]; };
const draw = (p: P, t: number) => {
  p.bg('#05060b', '#0e1120'); p.glow(960, 420, 900, '#3a4a86', 0.4); p.glow(960, 120, 420, '#ffd28a', 0.22);
  const path = (w: number, s: string, off = 0) => EDG.forEach(([a, b]) => { const c = p.c; c.beginPath(); c.moveTo(a.x + off, a.y); c.bezierCurveTo(a.x + off, a.y + 100, b.x + off, b.y - 110, b.x + off, b.y); c.lineCap = 'round'; p.pen(null, s, w); });
  p.line([[960, 90], [960, 230]], al('#cfe3ff', 0.5), 34); path(34, al('#cfe3ff', 0.42)); p.line([[960, 90], [960, 230]], '#0c1020', 27); path(27, '#0c1020'); p.line([[960, 90], [960, 230]], al('#9fc4ff', 0.12), 27); path(27, al('#9fc4ff', 0.12)); path(4, al('#ffffff', 0.5), -8);
  EDG.forEach(([a]) => { p.circ(a.x, a.y, 30, p.rad(a.x - 8, a.y - 10, 32, al('#ffffff', 0.35), al('#9fc4ff', 0.12)), al('#dfeaff', 0.7), 3); });
  // titisan: setiap aras berpecah
  const col = (n: Nd) => CO[Math.floor(((n.x - 200) / 1520) * 3.999)];
  for (let w = 0; w < 4; w++) { const u = fr(t * 2 + w / 4) * 4.6; if (u < 1) { const y = lp(70, 230, u * u); p.circ(960, y, 12, '#fff3d6'); p.glow(960, y, 54, '#ffd28a', 0.7); } EDG.forEach(([a, b]) => { const v = u - 1 - a.d; if (v <= 0 || v >= 1) return; const [x, y] = bz(a, b, v * v * (1.6 - 0.6 * v)), c = a.d === 2 ? col(b) : '#ffe6b8', R = 11 - a.d * 1.2; p.glow(x, y, 46, c, 0.75); p.circ(x, y, R, c); p.circ(x - 3, y - 4, R * 0.35, '#fff'); }); }
  LV.forEach((n, i) => { const c = col(n), Y = n.y + 92, lvl = 0.35 + 0.3 * (0.5 + 0.5 * wave(t, 1, i * 0.13)), rp = fr(t * 8 - 0.05); p.rect(n.x - 15, n.y - 6, 30, 40, 4, al('#9fc4ff', 0.12), al('#dfeaff', 0.5), 3); p.glow(n.x, Y, 120, c, 0.35); p.clip(() => { p.c.beginPath(); p.c.arc(n.x, Y, 62, 0, TAU); }, () => { p.circ(n.x, Y, 64, al('#9fc4ff', 0.08)); const y = Y + 62 - lvl * 124, q: any = [[n.x - 70, Y + 70]]; for (let k = 0; k <= 10; k++) q.push([n.x - 70 + k * 14, y + Math.sin(k * 0.9 + TAU * t * 4) * 3]); q.push([n.x + 70, Y + 70]); p.poly(q, p.lin(0, y, 0, Y + 62, al(c, 0.95), al(c, 0.45))); p.ell(n.x, y + 2, 12 + rp * 44, 2 + rp * 7, 0, null, al('#fff', 0.6 * (1 - rp)), 2.5); }); p.circ(n.x, Y, 63, null, al('#eaf2ff', 0.8), 4); p.ell(n.x - 24, Y - 28, 20, 10, -0.7, al('#ffffff', 0.55)); });
  p.poly([[860, 20], [1060, 20], [980, 110], [940, 110]], al('#9fc4ff', 0.16), al('#eaf2ff', 0.8), 4); p.vig(0.4, '#000'); void ss;
};
export const U0889GlassManifold = () => <Cv draw={draw} />;
