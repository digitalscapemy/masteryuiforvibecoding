import {TAU, wave} from '../lib';
import {al, Cv, P, sh, ss} from './U0801LoadSeesaw';
const BG = '#efe9e1';
const soft = (p: P, x: number, y: number, r: number, inset = false) => { for (let k = 6; k > 0; k--) { p.circ(x + (inset ? -1 : 1) * k * 5, y + (inset ? -1 : 1) * k * 5, r + k * 3, al('#b6a894', 0.055)); p.circ(x + (inset ? 1 : -1) * k * 5, y + (inset ? 1 : -1) * k * 5, r + k * 3, al('#ffffff', 0.13)); } p.circ(x, y, r, p.lin(x - r, y - r, x + r, y + r, inset ? '#ded5c8' : '#fbf7f1', inset ? '#f8f3ec' : '#e2d9cc')); };
const pill = (p: P, x: number, y: number, w: number, h: number) => { const r = h / 2; for (let k = 5; k > 0; k--) { p.rect(x + k * 3, y + k * 3, w + k, h + k, r, al('#b6a894', 0.06)); p.rect(x - k * 4, y - k * 4, w + k, h + k, r, al('#ffffff', 0.14)); } p.rect(x, y, w, h, r, p.lin(x, y, x + w, y + h, '#faf6ef', '#e5dccf')); };
const draw = (p: P, t: number) => {
  p.bg(BG); p.glow(300, 120, 900, '#ffffff', 0.6);
  const cx = 620, cy = 540, v = 0.5 + 0.34 * wave(t, 1) + 0.1 * wave(t, 2, 0.3), A = 0.75 * Math.PI, S = 1.5 * Math.PI, a = A + v * S;
  soft(p, cx, cy, 430); soft(p, cx, cy, 372, true);
  for (let i = 0; i <= 54; i++) { const k = i / 54, b = A + k * S, on = ss(k - 0.02, k + 0.02, v), hot = k > 0.7; const c = Math.cos(b), s = Math.sin(b); p.line([[cx + c * 318, cy + s * 318], [cx + c * 350, cy + s * 350]], al('#b9ab97', 0.6), 11); if (on > 0) p.line([[cx + c * 318, cy + s * 318], [cx + c * 350, cy + s * 350]], al(hot ? '#f0542a' : '#f79a3c', on), 11); }
  const th = A + 0.7 * S; p.at(cx + Math.cos(th) * 392, cy + Math.sin(th) * 392, th, 1, () => p.poly([[-6, 0], [22, -15], [22, 15]], '#f0542a'));
  p.glow(cx + Math.cos(a) * 300, cy + Math.sin(a) * 300, 130, '#ffb25e', 0.5);
  soft(p, cx, cy, 262); for (let k = 0; k < 60; k++) { const b = a + (k / 60) * TAU; p.line([[cx + Math.cos(b) * 250, cy + Math.sin(b) * 250], [cx + Math.cos(b) * 260, cy + Math.sin(b) * 260]], al('#a79881', 0.5), 3); }
  soft(p, cx, cy, 200, true); p.circ(cx + Math.cos(a) * 224, cy + Math.sin(a) * 224, 15, '#f0762f'); p.glow(cx + Math.cos(a) * 224, cy + Math.sin(a) * 224, 50, '#ffb25e', 0.7);
  // pod aktif mengikut nilai
  const n = 1 + v * 7.2; for (let i = 0; i < 9; i++) { const X = cx - 84 + (i % 3) * 84, Y = cy - 84 + Math.floor(i / 3) * 84, e = ss(i - 0.3, i + 0.5, n); p.rect(X - 30, Y - 30, 60, 60, 18, al('#c8bba8', 0.35)); p.at(X, Y, 0, e, () => p.rect(-30, -30, 60, 60, 18, p.lin(-30, -30, 30, 30, '#ffb869', '#ef6a2b'))); }
  [0, 1, 2].forEach((k) => { const y = 300 + k * 190, q = 0.5 + 0.4 * wave(t, 1 + (k % 2), k * 0.3 + 0.1); pill(p, 1230, y, 470, 96); p.rect(1262, y + 36, 406, 24, 12, '#d8cdbd'); p.rect(1262, y + 36, 30 + 376 * q, 24, 12, p.lin(1262, 0, 1668, 0, '#ffc27d', k === 1 ? '#f0542a' : '#f39034')); soft(p, 1262 + 20 + 376 * q, y + 48, 27); });
  void sh;
};
export const U0816ThresholdDial = () => <Cv draw={draw} />;
