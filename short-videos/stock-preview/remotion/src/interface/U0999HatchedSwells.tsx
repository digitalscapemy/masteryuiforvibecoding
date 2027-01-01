import {TAU} from '../lib';
import {Cv, P} from './U0801LoadSeesaw';
const draw = (p: P, t: number) => {
  p.bg('#f2e7cc'); const c = p.c, a = TAU * t, G = 21; c.fillStyle = '#1b3157'; for (let i = -6; i < 62; i++) { const y0 = i * G, up: [number, number][] = [], dn: [number, number][] = []; for (let x = -20; x <= 1940; x += 12) { const b = 120 * Math.sin(x * 0.0038 + y0 * 0.0016 + a) * Math.sin(y0 * 0.0032 + 0.5) + 34 * Math.sin(x * 0.0085 - y0 * 0.003 - a), y = y0 + b, sl = Math.cos(x * 0.0038 + y0 * 0.0016 + a) * Math.sin(y0 * 0.0032 + 0.5) + 0.45 * Math.cos(x * 0.0085 - y0 * 0.003 - a), w = 1.2 + 8.6 * Math.max(0, Math.min(1, 0.5 + 0.55 * sl)) + 0.5 * Math.sin(x * 0.11 + i * 2.1); up.push([x, y - w]); dn.unshift([x, y + w]); } c.beginPath(); [...up, ...dn].forEach((q, k) => (k ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill(); } p.grain(0.08, 300, 99);
};
export const U0999HatchedSwells = () => <Cv draw={draw} />;
