import {al, Cv, fr, P, rng, sh} from './U0801LoadSeesaw';
import {TAU} from '../lib';
const C = 16, R = 5, r = rng(872), ON = Array.from({length: R}, (_, y) => Array.from({length: C}, (_, x) => (y === 0 ? x % 4 === 0 : y === 1 ? x % 8 === 4 : y === 2 ? x % 2 === 1 : r() < 0.28))), CO = ['#f2702a', '#f5b04a', '#f7ead0', '#e0553a', '#f5b04a'];
const draw = (p: P, t: number) => {
  p.bg('#3a1710', '#5a2618'); for (let i = 0; i < 54; i++) p.curve([0, 1, 2, 3, 4, 5, 6].map((k) => [k * 330 - 20, i * 21 + Math.sin(k * 1.2 + i * 0.5) * 8] as any), null, al(i % 3 ? '#220a05' : '#8a4429', 0.28), 2 + (i % 4)); p.glow(500, 100, 900, '#ffb87a', 0.22);
  p.rect(96, 196, 1760, 790, 30, al('#120502', 0.5)); p.rect(80, 170, 1760, 790, 28, p.lin(0, 170, 0, 960, '#efe0bd', '#dcc698')); p.rect(92, 180, 1736, 8, 4, al('#fff', 0.7)); [[112, 202], [1808, 202], [112, 928], [1808, 928]].forEach(([x, y]) => { p.circ(x, y, 13, p.c2(x, y, 13, '#b49a63')); p.rect(x - 8, y - 2, 16, 4, 1, '#5d4b25'); });
  const pos = fr(t * 2 + 0.03) * C, px = (x: number) => 236 + x * 98; const X0 = px(pos - 0.5); // bar imbas
  for (let x = 0; x < C; x += 4) p.rect(px(x) - 46, 250, 386, 590, 16, al(x % 8 ? '#b49a63' : '#cdb684', 0.4)); p.clip(() => { p.c.beginPath(); p.c.rect(186, 236, 1570, 620); }, () => { [0, -C].forEach((o) => { const x = px(pos - 0.5 + o * 0) ; if (o === 0) p.a(Math.min(1, pos * 2.5, (C - pos) * 2.5), () => p.rect(x - 90, 236, 96, 620, 6, p.lin(x - 90, 0, x + 6, 0, al('#f2702a', 0), al('#f2702a', 0.5)))); }); });
  for (let y = 0; y < R; y++) { p.at(146, 308 + y * 118, 0, 1, () => { p.circ(0, 0, 27, '#4a2317'); p.at(0, 0, -2 + y * 0.8, 1, () => p.rect(-2.5, -22, 5, 18, 2, '#f7ead0')); }); for (let x = 0; x < C; x++) { const X = px(x), Y = 308 + y * 118, d = fr((pos - 0.5 - x) / C + 0.5 / C) * C, hit = ON[y][x] ? Math.exp(-Math.max(0, d - 0) * 1.6) : 0; p.circ(X, Y, 37, '#8f764a'); p.circ(X, Y + 2, 34, '#3a1710'); if (ON[y][x]) { const z = 12 * (1 - hit); if (hit > 0.04) p.glow(X, Y, 90, CO[y], hit * 0.9); p.circ(X + z * 0.7, Y + z, 31, al('#120502', 0.45)); p.circ(X, Y, 31, sh(CO[y], -0.3)); p.circ(X, Y - z * 0.6, 30, p.c2(X, Y - z * 0.6, 30, sh(CO[y], hit * 0.5))); p.circ(X, Y - z * 0.6, 17, null, al('#fff', 0.35), 3); } else p.circ(X, Y + 2, 13, '#1d0a05'); } }
  p.rect(186, 870, 1570, 14, 7, '#8f764a'); p.a(Math.min(1, pos * 2.5, (C - pos) * 2.5), () => { p.rect(X0 - 7, 226, 9, 640, 4, '#c2411a'); p.poly([[X0 - 22, 212], [X0 + 17, 212], [X0 - 2, 240]], '#c2411a'); }); for (let x = 0; x < C; x++) p.circ(px(x), 904, 8, Math.floor(pos) === x ? '#c2411a' : '#a58c5b');
  // gulungan tombol atas
  p.rect(0, 0, 1920, 110, 0, al('#120502', 0.4)); void TAU; p.vig(0.3, '#120502');
};
export const U0872StepSequencer = () => <Cv draw={draw} />;
