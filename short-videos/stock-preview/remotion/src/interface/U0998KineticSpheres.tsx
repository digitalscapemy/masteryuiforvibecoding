import {TAU} from '../lib';
import {al, Cv, mix, P} from './U0801LoadSeesaw';
const NX = 23, NZ = 13, draw = (p: P, t: number) => {
  p.bg('#1b1a16', '#2b2922', '#15140f'); p.glow(960, 620, 1100, '#8a6a1c', 0.4); p.rect(0, 0, 1920, 66, 0, '#0c0b09'); p.rect(0, 62, 1920, 7, 0, '#4a4538'); p.at(960, 1010, 0, [1, 0.16], () => p.circ(0, 0, 980, p.rad(0, 0, 980, al('#f5c52e', 0.22), al('#f5c52e', 0)))); for (let j = NZ - 1; j >= 0; j--) for (let i = 0; i < NX; i++) { const z = 900 + j * 120, s = 980 / z, X = (i - (NX - 1) / 2) * 104, a = TAU * t, d = Math.hypot(i - 11, (j - 6) * 1.5), h = 74 * Math.sin(d * 0.55 - a * 2) + 62 * Math.sin(i * 0.32 + a) * Math.cos(j * 0.4), x = 960 + X * s, y0 = 66 - (1 - s) * 0, y = 120 + (570 + h * 1.35) * s, k = Math.min(1, Math.max(0, 0.5 + h / 230)), f = 0.6 + 0.4 * (1 - j / NZ), R = 27 * s, c = mix(mix('#5c5232', '#ffd23a', k), '#1b1a16', 1 - f); p.line([[x, y0], [x, y - R]], al('#cfc8b0', 0.16 + f * 0.24), 1 + s * 0.8); p.circ(x, y, R, p.c2(x, y, R, c)); p.ell(x - R * 0.34, y - R * 0.44, R * 0.24, R * 0.14, -0.5, al('#ffffff', 0.35 + f * 0.45)); } p.vig(0.4, '#050503');
};
export const U0998KineticSpheres = () => <Cv draw={draw} />;
