import {wave} from '../lib';
import {al, Cv, mix, P, rng, ss} from './U0801LoadSeesaw';
const r = rng(856), GR = Array.from({length: 70}, () => [r() * 1080, r(), 0.5 + r()]), C = 10, R = 3;
const draw = (p: P, t: number) => {
  p.bg('#2b1b12', '#1a0f09'); for (let b = 0; b < 5; b++) { p.rect(0, b * 220, 1920, 214, 0, p.lin(0, b * 220, 0, b * 220 + 214, '#4a2f1e', '#3a2316', '#2c190f')); } GR.forEach(([y, k, w]) => p.curve([0, 1, 2, 3, 4, 5, 6].map((i) => [i * 330 - 20, y + Math.sin(i * 1.4 + k * 9) * 9] as any), null, al(k > 0.5 ? '#1a0e07' : '#6b4629', 0.35), 1.5 + w * 2));
  p.rect(110, 120, 1700, 800, 26, al('#000', 0.4)); p.rect(96, 100, 1700, 800, 26, p.lin(0, 100, 0, 900, '#3b3e3a', '#232622'), '#8b7a4c', 7); [[130, 134], [1762, 134], [130, 866], [1762, 866]].forEach(([x, y]) => p.circ(x, y, 13, p.c2(x, y, 13, '#c9a95a')));
  const n = C * R; for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) { const i = y * C + x, a = 0.04 + (i / n) * 0.52, g = ss(a, a + 0.03, t) * (1 - ss(0.86 + (i % 7) * 0.008, 0.91 + (i % 7) * 0.008, t)), flick = t > a - 0.05 && t < a + 0.01 ? 0.5 + 0.5 * Math.sin(t * 1400) : 1, X = 232 + x * 158, Y = 250 + y * 236, c = mix('#ff4a33', '#54f08a', g), q = (0.72 + 0.28 * flick) * (0.9 + 0.1 * wave(t, 3, i * 0.13));
    p.line([[X, Y + 70], [X, Y + 104]], '#15170f', 12); p.rect(X - 46, Y + 98, 92, 24, 8, '#15170f'); p.rect(X - 38 + 0, Y + 104, 76 * g, 12, 5, '#54f08a');
    p.glow(X, Y, 128, c, 0.42 * q); p.rect(X - 25, Y + 34, 50, 44, 7, p.lin(X - 25, 0, X + 25, 0, '#7c6a3c', '#e9d08b', '#6b5a30')); for (let k = 0; k < 3; k++) p.rect(X - 27, Y + 42 + k * 12, 54, 4, 2, al('#2b220e', 0.6)); p.circ(X, Y, 48, p.rad(X - 6, Y - 4, 50, al('#ffffff', 0.95 * q), al(c, 0.92), al(c, 0.55))); p.curve([[X - 14, Y + 34], [X - 16, Y - 4], [X - 6, Y - 16], [X, Y + 4], [X + 6, Y - 16], [X + 16, Y - 4], [X + 14, Y + 34]], null, al('#fffbe6', 0.95), 3.5); p.ell(X - 17, Y - 22, 13, 7, -0.6, al('#ffffff', 0.75)); }
  // tuil kemajuan bawah
  const k = ss(0.03, 0.58, t) * (1 - ss(0.86, 0.95, t)); p.rect(300, 966, 1320, 26, 13, '#120a05', '#8b7a4c', 4); p.rect(306, 972, 1308 * k, 14, 7, '#54f08a'); p.circ(306 + 1308 * k, 979, 25, p.c2(306 + 1308 * k, 979, 25, '#e0bd68')); p.vig(0.45, '#000');
};
export const U0856TestBulbs = () => <Cv draw={draw} />;
