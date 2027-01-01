import {TAU, wave} from '../lib';
import {al, Cv, mix, P} from './U0801LoadSeesaw';
const GA = 2.39996323, D = 'M0 -18 L15 20 L4 15 L0 27 L-4 15 L-15 20Z', PA = typeof Path2D === 'undefined' ? null : new Path2D(D);
const draw = (p: P, t: number) => {
  p.bg('#ffffff', '#f1f5ff'); const c = p.c; for (let i = 430; i > 2; i--) { const a = i * GA + TAU * t, R = 29 * Math.sqrt(i), w = Math.sin(TAU * (t * 3 - Math.sqrt(i) * 0.14)), s = (0.42 + Math.sqrt(i) * 0.034) * (1 + 0.24 * w), x = 1130 + Math.cos(a) * R * (1 + 0.012 * w), y = 540 + Math.sin(a) * R * (1 + 0.012 * w); if (x < -40 || x > 1960 || y < -40 || y > 1120) continue; c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2 + 0.5 * w); c.scale(s, s); const k = (w + 1) / 2, col = i % 13 === 0 ? '#ff8a2b' : mix('#1f5bff', '#9dbcff', k); c.fillStyle = al('#1a2f6b', 0.1); c.translate(3, 5); c.fill(PA!); c.translate(-3, -5); c.fillStyle = col; c.fill(PA!); c.restore(); } void wave;
};
export const U0964CursorPhyllotaxis = () => <Cv draw={draw} />;
