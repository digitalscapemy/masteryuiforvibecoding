import {TAU, wave} from '../lib';
import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
const V = [[330, 150], [660, 92], [960, 176], [1270, 74], [1560, 130]]; // pusat, separuh lebar
const r = rng(819), BB = Array.from({length: 60}, () => [Math.floor(r() * 5), r() * 2 - 1, r(), 4 + r() * 9, 1 + Math.floor(r() * 3)]);
const shape = (i: number) => { const c = (p: P, ins: number) => { const [x, w0] = V[i], w = w0 - ins, k = p.c; k.beginPath(); if (i === 0) { k.moveTo(x - 46 + ins, 250); k.lineTo(x - 46 + ins, 420); k.bezierCurveTo(x - w - 40, 480, x - w - 40, 800, x - 60, 830 - ins); k.lineTo(x + 60, 830 - ins); k.bezierCurveTo(x + w + 40, 800, x + w + 40, 480, x + 46 - ins, 420); k.lineTo(x + 46 - ins, 250); } else if (i === 2) { k.moveTo(x - w, 250); k.lineTo(x - 50 + ins * 0.5, 830 - ins); k.lineTo(x + 50 - ins * 0.5, 830 - ins); k.lineTo(x + w, 250); } else if (i === 4) { k.moveTo(x - w, 250); k.bezierCurveTo(x - w * 0.2, 430, x - w * 1.5, 600, x - w * 0.5, 830 - ins); k.lineTo(x + w * 0.5, 830 - ins); k.bezierCurveTo(x + w * 1.5, 600, x + w * 0.2, 430, x + w, 250); } else { k.moveTo(x - w, 250); k.lineTo(x - w, 830 - ins); k.lineTo(x + w, 830 - ins); k.lineTo(x + w, 250); } }; return c; };
const draw = (p: P, t: number) => {
  p.bg('#f8fcfd', '#dcecef'); p.glow(960, 320, 1000, '#ffffff', 1); p.rect(0, 940, 1920, 140, 0, p.lin(0, 940, 0, 1080, '#c4dde2', '#e6f2f4'));
  p.shade(960, 962, 860, 40, 0.35, '#21545f');
  const lv = (i: number) => 540 - 120 * wave(t, 1) + 46 * Math.cos(TAU * 1 * t) * wave(t, 2, i * 0.21) + 20 * wave(t, 3, i * 0.37) * Math.cos(TAU * t);
  // paip penyambung
  p.rect(230, 842, 1440, 60, 30, p.lin(0, 842, 0, 902, '#37c5cf', '#12808f')); p.rect(230, 842, 1440, 60, 30, null, al('#ffffff', 0.95), 7); p.rect(250, 850, 1400, 10, 5, al('#ffffff', 0.55));
  for (let k = 0; k < 16; k++) { const u = fr(k / 16 + t * 2); p.ell(270 + u * 1360, 876 + Math.sin(k * 9) * 12, 16, 4, 0, al('#d9fbff', 0.6 * Math.sin(Math.PI * u))); }
  V.forEach(([x, w], i) => {
    const s = shape(i), y = lv(i); p.clip(() => s(p, 8), () => { p.rect(x - 260, y, 520, 620, 0, p.lin(0, y, 0, 880, '#5be3e4', '#1aa3b3', '#0d7686')); const q: any = [[x - 260, y + 30]]; for (let k = 0; k <= 16; k++) q.push([x - 250 + k * 32, y + Math.sin(k * 0.9 + TAU * (3 * t + i * 0.3)) * 5]); q.push([x + 260, y + 30]); p.poly(q, '#8ff3ef');
      BB.filter((b) => b[0] === i).forEach(([, bx, ph, rr, k]) => { const u = fr(ph + t * k), by = 850 - u * (850 - y); p.circ(x + bx * 60 + Math.sin(u * 14 + ph * 9) * 8, by, rr * (0.5 + 0.5 * u), al('#eaffff', 0.28), al('#ffffff', 0.8), 2); }); p.rect(x - w * 0.62, 250, 16, 560, 8, al('#ffffff', 0.35)); });
    s(p, 0); p.pen(al('#bfe9ee', 0.14), al('#ffffff', 1), 9); s(p, -5); p.pen(null, al('#6fb5c0', 0.55), 2.5); p.rect(x - 26, 826, 52, 24, 4, '#1a98a8');
    const tw = i === 0 ? 46 : w; p.ell(x, 250, tw + 5, 11, 0, al('#ffffff', 0.6), al('#6fb5c0', 0.8), 3);
    for (let k = 0; k < 7; k++) p.line([[x + 12, 400 + k * 54], [x + (k % 2 ? 30 : 44), 400 + k * 54]], al('#0e5965', 0.28), 3);
  });
  p.line([[150, 540 - 120 * wave(t, 1)], [1780, 540 - 120 * wave(t, 1)]], al('#ff7d4d', 0.55), 3);
};
export const U0819CommunicatingVessels = () => <Cv draw={draw} />;
