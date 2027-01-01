import {TAU, wave} from '../lib';
import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
const r = rng(829), BB = Array.from({length: 150}, () => ({x: (r() * 2 - 1), ph: r(), R: 5 + r() ** 2 * 30, k: 1 + Math.floor(r() * 3), s: r()})).sort((a, b) => a.R - b.R);
const X = 1180, RX = 250, T = 150, B = 920;
const draw = (p: P, t: number) => {
  p.bg('#04100c', '#071f17'); p.glow(X, 620, 800, '#18b56f', 0.5); p.rect(0, 905, 1920, 175, 0, p.lin(0, 905, 0, 1080, '#0b2a20', '#030a07')); p.shade(X, 950, 420, 60, 0.8, '#000'); p.glow(X, 985, 430, '#2cf09a', 0.28);
  const lv = 420 - 170 * wave(t, 1);
  p.clip(() => { p.c.beginPath(); p.c.moveTo(X - RX, T); p.c.lineTo(X - RX, B - 20); p.c.ellipse(X, B - 20, RX, 58, 0, Math.PI, 0, true); p.c.lineTo(X + RX, T); }, () => {
    p.rect(X - RX, T, RX * 2, B, 0, p.lin(X - RX, 0, X + RX, 0, al('#bfffe2', 0.2), al('#bfffe2', 0.03), al('#bfffe2', 0.16)));
    p.rect(X - RX, lv, RX * 2, B, 0, p.lin(X - RX, 0, X + RX, 0, '#0a8f58', '#35f3a0', '#14b873', '#067145')); p.rect(X - RX, lv, RX * 2, B - lv + 60, 0, p.lin(0, lv, 0, B, al('#eafff2', 0.35), al('#eafff2', 0), al('#01251a', 0.55)));
    BB.forEach((b) => { const u = fr(b.ph + t * b.k), y = B - 10 - u * (B - lv - 10), x = X + b.x * (RX - 46) + Math.sin(TAU * (u * 2 + b.s)) * 16, R = b.R * (0.45 + 0.55 * u) * Math.min(1, (1 - u) * 14, u * 20); p.circ(x, y, R, al('#eafff4', 0.13), al('#eafff4', 0.75), 2.4); p.ell(x - R * 0.36, y - R * 0.4, R * 0.26, R * 0.16, -0.6, al('#ffffff', 0.9)); });
    p.ell(X, lv, RX, 46, 0, p.lin(X - RX, 0, X + RX, 0, '#2be89a', '#b6ffdb', '#2be89a')); for (let k = 0; k < 14; k++) { const a = k * 2.4, d = 60 + (k * 53) % 160; p.ell(X + Math.cos(a) * d, lv + Math.sin(a) * d * 0.17, 14 + (k % 4) * 5, 6 + (k % 4) * 2, 0, al('#ffffff', 0.25 + 0.2 * wave(t, 3, k * 0.21)), al('#ffffff', 0.7), 1.8); }
  });
  p.rect(X - RX + 24, T + 30, 26, 690, 13, al('#ffffff', 0.32)); p.rect(X + RX - 44, T + 60, 12, 620, 6, al('#ffffff', 0.18));
  p.line([[X - RX, T], [X - RX, B - 20]], al('#d8fff0', 0.75), 5); p.line([[X + RX, T], [X + RX, B - 20]], al('#d8fff0', 0.75), 5); p.c.beginPath(); p.c.ellipse(X, B - 20, RX, 58, 0, 0, Math.PI); p.pen(null, al('#d8fff0', 0.75), 6); p.ell(X, T, RX, 46, 0, al('#d8fff0', 0.06), al('#d8fff0', 0.85), 6);
  for (let k = 0; k <= 20; k++) { const y = 250 + k * 31, on = y > lv; p.rect(820, y, k % 5 ? 34 : 62, 6, 3, on ? '#35f3a0' : al('#bfffe2', 0.25)); } p.poly([[800, lv + 3], [764, lv - 17], [764, lv + 23]], '#eafff2'); p.vig(0.35, '#000');
};
export const U0829BubbleCapacity = () => <Cv draw={draw} />;
