import {TAU, wave} from '../lib';
import {al, Cv, P, rng, sh} from './U0801LoadSeesaw';
const r = rng(822), BL = Array.from({length: 210}, (_, i) => ({x: r() * 2000 - 40, y: 760 + (i / 210) * 360 + r() * 20, c: ['#ff8fc0', '#ffd24d', '#7fd6ef', '#ffffff', '#b79bf2'][Math.floor(r() * 5)], R: 52 + (i / 210) * 24, ph: r()}));
const tube = (p: P, x: number, y: number, w: number, h: number, c: string) => { const R = h / 2; p.rect(x - w / 2, y - h / 2, w, h, R, p.lin(0, y - R, 0, y + R, sh(c, 0.45), c, c, sh(c, -0.3))); p.rect(x - w / 2 + R * 0.6, y - R * 0.66, w - R * 1.2, h * 0.14, h * 0.07, al('#ffffff', 0.75)); p.rect(x + w * 0.24, y - R * 0.3, w * 0.12, h * 0.08, h * 0.04, al('#ffffff', 0.5)); p.rect(x - w / 2 + R * 0.7, y + R * 0.62, w - R * 1.4, 5, 3, al('#fff3a0', 0.5)); };
const draw = (p: P, t: number) => {
  p.bg('#ffe3ef', '#ffc4dc'); p.circ(620, 430, 470, '#ffd3e5'); p.circ(620, 430, 340, '#ffe0ec');
  for (let i = 0; i < 9; i++) p.circ(1160 + (i % 3) * 260, 130 + Math.floor(i / 3) * 210, 16, al('#ffffff', 0.8));
  const b = 0.5 + 0.5 * wave(t, 2), X = 620, W0 = 560 + b * 90, H0 = 138 + b * 26, back = BL.filter((q) => q.y < 830), front = BL.filter((q) => q.y >= 830);
  back.forEach((q) => p.circ(q.x, q.y + wave(t, 2, q.ph) * 3 - b * 6, q.R, p.c2(q.x, q.y, q.R, q.c)));
  const y0 = 850; for (let i = 0; i < 4; i++) { const y = y0 - i * H0 * 0.88; tube(p, X, y, W0 - (i === 3 ? 30 : 0), H0, i % 2 ? '#ff5fa0' : '#ffc928'); if (i < 4) { [0, 1, 2].forEach((k) => { const on = wave(t, 4, k / 3 + i * 0.25) > 0; p.circ(X + W0 * 0.2 + k * 44, y, 14 + b * 2, on ? '#ffffff' : sh(i % 2 ? '#ff5fa0' : '#ffc928', -0.25)); }); p.rect(X - W0 * 0.34, y - 8, W0 * 0.36, 16, 8, al('#ffffff', 0.8)); } }
  const ty = y0 - 3 * H0 * 0.88 - H0 / 2; p.rect(X + 150, ty - 34 - b * 8, 44, 48, 12, p.lin(X + 150, 0, X + 194, 0, '#ffe07a', '#e0a010')); p.ell(X + 172, ty - 36 - b * 8, 30, 12, 0, '#fff0b0', '#e0a010', 3);
  // pam udara & hos
  const ps = Math.max(0, wave(t, 2, 0.25)); p.curve([[X + W0 / 2 - 20, 840], [X + W0 / 2 + 120, 760], [1190, 980], [1330, 850]], null, '#7b5fd0', 26); p.curve([[X + W0 / 2 - 20, 834], [X + W0 / 2 + 120, 754], [1190, 974], [1330, 844]], null, '#a890f0', 8);
  p.rect(1290, 700 , 120, 210, 26, p.lin(1290, 0, 1410, 0, '#a58bf0', '#6b4fc4')); p.rect(1342, 560 + ps * 90, 16, 160, 6, '#e9e2ff'); p.rect(1290, 540 + ps * 90, 120, 30, 15, p.lin(0, 540 + ps * 90, 0, 570 + ps * 90, '#ffd24d', '#e69a10'));
  front.forEach((q) => p.circ(q.x, q.y + wave(t, 2, q.ph) * 4 - b * 5, q.R, p.c2(q.x, q.y, q.R, q.c))); void TAU;
};
export const U0822InflatablePod = () => <Cv draw={draw} />;
