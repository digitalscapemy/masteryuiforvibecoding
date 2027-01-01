import {wave} from '../lib';
import {al, Cv, fr, lp, P, ss} from './U0801LoadSeesaw';
const CO = ['#ffffff', '#f4b183', '#ffffff', '#7fcfb4', '#ffffff', '#f4b183', '#7fcfb4', '#ffffff'];
const plate = (p: P, x: number, y: number, c: string) => { p.path(`M${x - 190} ${y - 14} Q${x - 120} ${y + 22} ${x - 70} ${y + 22} L${x + 70} ${y + 22} Q${x + 120} ${y + 22} ${x + 190} ${y - 14} Z`, c, al('#1d4f45', 0.35), 3); p.rect(x - 192, y - 20, 384, 11, 6, c, al('#1d4f45', 0.35), 3); p.rect(x - 150, y - 2, 120, 6, 3, al('#1d4f45', 0.14)); };
const draw = (p: P, t: number) => {
  p.bg('#c5eddd', '#a9dfcb'); for (let j = 0; j < 9; j++) for (let i = 0; i < 17; i++) p.rect(i * 120 - 40 + (j % 2) * 60, j * 76 - 10, 112, 68, 8, al('#ffffff', (i * 3 + j * 5) % 7 === 0 ? 0.36 : 0.16));
  p.rect(0, 660, 1920, 34, 0, '#e9a877'); p.rect(0, 694, 1920, 386, 0, '#2f7f6c'); for (let i = 0; i < 9; i++) p.rect(40 + i * 220, 740, 180, 290, 16, '#378e79'); 
  const X = 1180, u = fr(t * 2), M = 6; // separuh kitar: push 3, pop 3 (LIFO)
  const n = 4 + [0, 1, 2, 3, 2, 1][Math.floor(t * 12 / 2) % 6], stp = Math.floor(t * 6) % 6, f = fr(t * 6), push = stp < 3, base = 4 + [0, 1, 2, 3, 2, 1][stp]; void n; void u; void M;
  const e = push ? ss(0.35, 0.62, f) : ss(0.38, 0.65, f), cnt = push ? base + ss(0.55, 0.85, f) : base - ss(0.4, 0.8, f), top = 590 + cnt * 4 - 0, GAP = 30, sink = (cnt - 4) * 26 + (push ? Math.sin(Math.PI * ss(0.6, 0.95, f)) * 12 : 0);
  // silinder dispenser (keratan) dengan spring
  p.rect(X - 236, 520, 472, 470, 26, al('#123f36', 0.3)); p.rect(X - 226, 500, 452, 480, 24, p.lin(X - 226, 0, X + 226, 0, '#d98d5b', '#f6cba6', '#c57845', '#eab387')); p.rect(X - 204, 520, 408, 440, 16, '#173f37'); const pb = 640 + sink + 60, sb = 944; p.curve(Array.from({length: 13}, (_, i) => [X + (i % 2 ? 110 : -110), lp(pb + 18, sb, i / 12)] as any), null, '#8fb9ab', 12); p.rect(X - 186, pb, 372, 22, 8, '#e9f4ef'); p.rect(X - 110, sb - 4, 220, 18, 6, '#8fb9ab');
  const Y = (i: number) => pb - 22 - i * GAP, stay = push ? base : base - 1; for (let i = 0; i < stay; i++) plate(p, X, Y(i), CO[i]);
  const ci = push ? base : base - 1, sy = Y(ci), fy = push ? lp(-60, sy, e) : lp(sy, -60, e); plate(p, X, fy, CO[ci]);
  p.a(push ? ss(0, 0.12, f) * (1 - ss(0.5, 0.62, f)) : ss(0.3, 0.42, f) * (1 - ss(0.8, 1, f)), () => { const y = 250 + wave(t, 12) * 7, d = push ? 1 : -1; p.poly([[X + 300, y - 26 * d], [X + 340, y - 26 * d], [X + 340, y + 20 * d], [X + 364, y + 20 * d], [X + 320, y + 66 * d], [X + 276, y + 20 * d], [X + 300, y + 20 * d]], push ? '#2f7f6c' : '#e2703a'); });
  // kiraan di kiri
  for (let i = 0; i < 8; i++) { const on = i < Math.round(cnt); p.rect(330, 590 - i * 54, 190, 38, 19, on ? CO[i] : al('#ffffff', 0.25), al('#1d4f45', on ? 0.35 : 0.12), 3); } p.rect(300, 640, 250, 20, 8, '#b9774a'); void top;
};
export const U0866PlateStack = () => <Cv draw={draw} />;
