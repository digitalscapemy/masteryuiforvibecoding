import {wave} from '../lib';
import {al, Cv, mix, P, rng} from './U0801LoadSeesaw';
const C = 24, R = 9, r = rng(820), N = Array.from({length: C * R}, () => r()), RAMP = ['#1a1030', '#4b1463', '#a31c73', '#ee4b5f', '#ff9a4a', '#ffe98a'];
const ramp = (v: number) => { const k = Math.min(0.999, Math.max(0, v)) * 5, i = Math.floor(k); return mix(RAMP[i], RAMP[i + 1], k - i); };
const draw = (p: P, t: number) => {
  p.bg('#0c0817'); const s = 74, x0 = 72, y0 = 120;
  for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) {
    const n = N[y * C + x], base = 0.5 + 0.5 * Math.sin((x / 24) * Math.PI * 2 * 2 - 1.3 + y * 0.35 - Math.PI * 2 * t), day = y > 6 ? 0.45 : 1, v = Math.min(1, Math.max(0.03, (base ** 1.6 * 0.8 + 0.25 * n) * day + 0.14 * wave(t, 2, n))), X = x0 + x * s, Y = y0 + y * s, k = 0.84 + v * 0.16;
    p.at(X + 35, Y + 35, 0, k, () => { p.rect(-34, -34, 68, 68, 12, ramp(v)); p.rect(-34, -34, 68, 24, [12, 12, 4, 4], al('#ffffff', 0.05 + v * 0.13)); }); if (v > 0.86) p.glow(X + 35, Y + 35, 95, '#ffd27a', (v - 0.86) * 2.4);
  }
  for (let x = 0; x < C; x++) { let m = 0; for (let y = 0; y < R; y++) m += (0.5 + 0.5 * Math.sin((x / 24) * Math.PI * 2 * 2 - 1.3 + y * 0.35 - Math.PI * 2 * t)) ** 1.6; const h = 20 + (m / R) * 130; p.rect(x0 + x * s + 4, 1000 - h, 62, h, 10, p.lin(0, 1000 - h, 0, 1000, ramp(m / R + 0.15), al('#4b1463', 0.5))); }
  for (let i = 0; i < 40; i++) p.rect(1400 + i * 11, 56, 11.5, 18, 0, ramp(i / 40)); p.circ(1400 + 440 * (0.5 + 0.4 * wave(t, 1)), 65, 14, '#fff', '#0c0817', 5);
  p.rect(72, 52, 260, 24, 12, al('#ffffff', 0.25)); p.rect(350, 52, 130, 24, 12, al('#ffffff', 0.12)); p.vig(0.3);
};
export const U0820LoadHeatWeek = () => <Cv draw={draw} />;
