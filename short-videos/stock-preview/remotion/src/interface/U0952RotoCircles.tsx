import {TAU} from '../lib';
import {Cv, P} from './U0801LoadSeesaw';
const draw = (p: P, t: number) => {
  p.bg('#ffffff'); const roto = (x: number, y: number, R: number, n: number, e: number, k: number, red: number) => { const a = TAU * t * k; let cx = x, cy = y; for (let i = 0; i < n; i++) { const r = R * (1 - i / n), d = (R / n) * e; p.circ(cx, cy, r, i === red ? '#e3291b' : i % 2 ? '#ffffff' : '#0c0c0c'); const b = a + (i % 2 ? 0 : 0) + (i > n * 0.55 ? Math.PI * 0.55 : 0); cx += Math.cos(b) * d; cy += Math.sin(b) * d; } };
  roto(820, 540, 500, 22, 0.62, 1, 17); roto(1560, 300, 236, 14, 0.66, -2, 11); roto(1500, 812, 190, 12, 0.6, 2, -1); roto(190, 200, 130, 10, 0.6, -1, -1); roto(170, 900, 110, 8, 0.62, 2, 5);
};
export const U0952RotoCircles = () => <Cv draw={draw} />;
