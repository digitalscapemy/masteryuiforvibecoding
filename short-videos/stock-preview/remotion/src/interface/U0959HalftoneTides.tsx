import {TAU} from '../lib';
import {Cv, P} from './U0801LoadSeesaw';
const draw = (p: P, t: number) => {
  p.bg('#ff5f9a'); const c = p.c, S = 30; c.fillStyle = '#ffe14a'; c.beginPath(); for (let j = -1; j < 38; j++) for (let i = -1; i < 66; i++) { const x = i * S + (j % 2 ? S / 2 : 0), y = j * S, v = Math.sin(x * 0.0065 - y * 0.0042 - TAU * t) + 0.6 * Math.sin(y * 0.011 + x * 0.002 + TAU * t * 2), q = Math.max(0, 7.5 * (v - 0.35)); if (q > 0.6) { c.moveTo(x + q + 7, y + 7); c.arc(x + 7, y + 7, Math.min(19, q), 0, TAU); } } c.fill();
  c.fillStyle = '#1c39bb'; c.beginPath(); for (let j = -1; j < 38; j++) for (let i = -1; i < 66; i++) { const x = i * S + (j % 2 ? S / 2 : 0), y = j * S, v = Math.sin(x * 0.0055 + y * 0.0075 + TAU * t) + 0.55 * Math.sin(x * 0.012 - y * 0.004 - TAU * t * 2 + 1), q = Math.min(22, Math.max(0.8, 11 + v * 11)); c.moveTo(x + q, y); c.arc(x, y, q, 0, TAU); } c.fill();
};
export const U0959HalftoneTides = () => <Cv draw={draw} />;
