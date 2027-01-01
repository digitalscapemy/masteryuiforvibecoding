import {TAU} from '../lib';
import {al, Cv, fr, P, ss} from './U0801LoadSeesaw';
// Anak panah chevron saling mengunci: baris berselang bergerak bertentangan, kemudian lajur
const W = 240, H = 120, GR = '#1f5c4a', CR = '#f3e8cf', GO = '#e0a83e';
const draw = (p: P, t: number) => {
  p.bg(CR); const e = (t * 3 + 0.05 * Math.sin(TAU * 3 * t) + 0.06 * Math.sin(TAU * t)) * 2 * W; void ss;
  for (let j = -1; j < 10; j++) { const d = j % 2 ? 1 : -1, o = ((e * d) % (2 * W) + 2 * W) % (2 * W); for (let i = -2; i < 6; i++) { const x = i * 2 * W + o - (j % 2 ? W : 0), y = j * H, gold = ((j * 3) % 7 + 7) % 7 === 2; const D = d; const q: [number, number][] = D > 0 ? [[x, y], [x + W, y], [x + W + H / 2, y + H / 2], [x + W, y + H], [x, y + H], [x + H / 2, y + H / 2]] : [[x + W, y], [x, y], [x - H / 2, y + H / 2], [x, y + H], [x + W, y + H], [x + W - H / 2, y + H / 2]]; p.poly(q, gold ? GO : GR); const cx = x + W / 2 + D * 30, cy = y + H / 2; p.poly([[cx - 40 * D, cy - 9], [cx + 6 * D, cy - 9], [cx + 6 * D, cy - 26], [cx + 42 * D, cy], [cx + 6 * D, cy + 26], [cx + 6 * D, cy + 9], [cx - 40 * D, cy + 9]], al(CR, 0.95)); } } void TAU; void fr;
};
export const U0955ArrowTessellation = () => <Cv draw={draw} />;
