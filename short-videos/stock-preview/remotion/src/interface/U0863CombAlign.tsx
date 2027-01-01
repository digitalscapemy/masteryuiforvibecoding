import {TAU, wave} from '../lib';
import {al, Cv, lp, P, rng, ss} from './U0801LoadSeesaw';
const BL = '#2747c7', PK = '#ff6f91', K = '#faf3e7', r = rng(863), N = 21, PH = Array.from({length: N}, () => [r() * 6, r() * 6, 0.7 + r() * 0.6]);
const draw = (p: P, t: number) => {
  p.bg(K); for (let y = 0; y < 34; y++) for (let x = 0; x < 60; x++) p.circ(x * 33 + (y % 2) * 16, y * 33, 7 * Math.max(0, (x / 60 - 0.25)) * 1.1, al(PK, 0.35));
  // sikat bergerak kiri->kanan, selepas itu garis beralun semula dari kiri
  const cx = lp(-260, 2200, ss(0.02, 0.62, t)), rel = lp(-900, 2900, ss(0.6, 1, t)), GY = 46, Y0 = 92;
  const mess = (x: number) => Math.max(ss(cx - 30, cx + 190, x), 1 - ss(rel - 820, rel, x));
  for (let i = 0; i < N; i++) { const [a, b, c] = PH[i], q: any = []; for (let x = -30; x <= 1950; x += 15) { const m = mess(x); q.push([x, Y0 + i * GY + m * (Math.sin(x * 0.011 + a + TAU * t) * 30 * c + Math.sin(x * 0.023 + b - TAU * 2 * t) * 17)]); } const col = i % 4 === 1 ? PK : BL; p.at(4, 4, 0, 1, () => p.line(q, al(PK, 0.3), 17)); p.line(q, col, i % 4 === 1 ? 19 : 15); }
  // sikat
  p.at(cx, 0, wave(t, 6) * 0.004, 1, () => { p.rect(6, -34, 150, 1150, 30, al(PK, 0.75)); p.rect(-8, -46, 150, 1150, 30, BL); p.rect(20, -20, 26, 1110, 13, al(K, 0.28)); for (let i = 0; i <= N; i++) { const y = Y0 + (i - 0.5) * GY; p.poly([[0, y - 13], [-150, y - 5], [-164, y], [-150, y + 5], [0, y + 13]], BL); p.line([[-20, y - 4], [-120, y - 1]], al(K, 0.4), 3); } for (let k = 0; k < 7; k++) p.circ(88, 90 + k * 150, 15, K); });
  p.grain(0.1, 300, 63);
};
export const U0863CombAlign = () => <Cv draw={draw} />;
