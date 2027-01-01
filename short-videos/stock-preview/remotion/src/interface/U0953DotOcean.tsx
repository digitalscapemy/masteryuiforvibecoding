import {TAU} from '../lib';
import {al, Cv, mix, P, rng} from './U0801LoadSeesaw';
const r = rng(953), ST = Array.from({length: 120}, () => [r() * 1920, r() * 430, r()]);
const draw = (p: P, t: number) => {
  p.bg('#0a0c2c', '#1a1546', '#4a2a5e'); p.glow(960, 470, 760, '#ff9a7a', 0.45); ST.forEach(([x, y, k]) => p.circ(x, y, 1 + k * 1.6, al('#ffffff', 0.2 + k * 0.5))); const c = p.c, R = 62, C = 120, H0 = 440, dz = 46; for (let j = R; j >= 0; j--) { const z = 170 + j * dz - 0, s = 620 / z, fog = Math.min(1, 1.25 - j / R); for (let i = 0; i < C; i++) { const X = (i - C / 2 + 0.5) * 42, Z = j * dz, h = 46 * Math.sin(TAU * (Z / (dz * 31) + t * 2) + X * 0.0021) + 34 * Math.sin(X * 0.0062 + TAU * (t + Z / (dz * 62))) + 20 * Math.sin(X * 0.011 - Z * 0.006 + TAU * t * 3), x = 960 + X * s, y = H0 + (250 - h) * s; if (x < -10 || x > 1930) continue; const k = Math.min(1, Math.max(0, (h + 70) / 150)), q = Math.max(1.2, 4.6 * s * (0.55 + 0.7 * k)); c.fillStyle = al(mix('#4b55d6', k > 0.75 ? '#fff0df' : '#ff8f86', k), fog * (0.35 + 0.65 * k)); c.beginPath(); c.arc(x, y, q, 0, TAU); c.fill(); } } p.vig(0.3, '#05061c');
};
export const U0953DotOcean = () => <Cv draw={draw} />;
