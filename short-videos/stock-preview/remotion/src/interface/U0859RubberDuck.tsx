import {TAU, wave} from '../lib';
import {al, Cv, fr, P, pulse0, sh} from './U0801LoadSeesaw';
const clay = (p: P, d: () => void, x: number, y: number, R: number, c: string) => { d(); const g = p.c.createRadialGradient(x - R * 0.3, y - R * 0.5, R * 0.05, x, y, R * 1.25); g.addColorStop(0, sh(c, 0.5)); g.addColorStop(0.45, c); g.addColorStop(1, sh(c, -0.28)); p.pen(g); };
const draw = (p: P, t: number) => {
  p.bg('#cdeafb', '#b5dcf5'); p.glow(600, 250, 900, '#ffffff', 0.75); p.iso = [1100, 600, 74];
  p.poly([p.i(-16, -4), p.i(12, -4), p.i(12, 26), p.i(-16, 26)], '#f9d6e2'); p.poly([p.i(-16, -4), p.i(12, -4), p.i(12, -3.6), p.i(-16, -3.6)], '#fde9f0');
  // papan kekunci
  p.poly([p.i(-5.2, 0.4), p.i(5.5, 0.4), p.i(5.5, 5.6), p.i(-5.2, 5.6)], al('#8d4f6b', 0.22)); p.box(-5.4, 0, 0, 10.6, 5, 0.5, '#fff6ec'); const seq = [[2, 1], [5, 2], [7, 1], [3, 3], [8, 2], [1, 2], [6, 0], [4, 1], [9, 3], [2, 0], [7, 3], [5, 1]];
  for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) { let d = 0; seq.forEach(([a, b], i) => { if (a === x && b === y) d = Math.max(d, pulse0(t, (i + 0.5) / 12, 0.022)); }); const c = y === 0 && x === 0 ? '#ff8f7a' : x === 9 && y === 2 ? '#6cc5b0' : (x + y) % 5 === 0 ? '#ffe1a6' : '#a9d8f5'; p.box(-5.1 + x * 1.02, 0.28 + y * 1.12, 0.5 - d * 0.16, 0.84, 0.92, 0.36, d > 0.3 ? sh(c, 0.35) : c); }
  // skrin kecil dengan bar di belakang
  const s = p.i(-1.5, -2.4, 0); p.shade(s[0], s[1], 280, 60, 0.25, '#8d4f6b'); p.rect(s[0] - 30, s[1] - 110, 60, 110, 20, '#e7b9cc'); p.rect(s[0] - 250, s[1] - 440, 500, 340, 46, p.lin(0, s[1] - 440, 0, s[1] - 100, '#ffffff', '#f0cfdd')); p.rect(s[0] - 218, s[1] - 408, 436, 276, 28, '#3b4a7c'); for (let i = 0; i < 6; i++) { const k = Math.min(1, Math.max(0, fr(t) * 7.5 - i)) * (1 - Math.max(0, (t - 0.93) / 0.07)); [0, 1].forEach((j) => p.rect(s[0] - 190 + [0, 30, 60, 60, 30, 0][i] + j * 130, s[1] - 380 + i * 40, (j ? 90 + ((i * 53) % 80) : 110) * Math.min(1, Math.max(0, k * 2 - j)), 20, 10, ['#ffd166', '#8fe3c0', '#ff9fb0'][(i + j) % 3])); }
  // itik
  const b = wave(t, 2), X = 560, Y = 850 - Math.abs(b) * 7, nod = wave(t, 2, 0.1) * 0.07; p.shade(X + 20, 905, 290, 54, 0.4, '#8d4f6b'); p.at(X, Y, b * 0.015, 1, () => {
    clay(p, () => { const c = p.c; c.beginPath(); c.moveTo(-235, -130); c.bezierCurveTo(-300, -190, -290, -235, -235, -215); c.bezierCurveTo(-170, -190, -120, -215, 20, -225); c.bezierCurveTo(200, -230, 262, -110, 215, 0); c.bezierCurveTo(180, 62, -150, 70, -200, 10); c.bezierCurveTo(-230, -25, -240, -70, -235, -130); c.closePath(); }, 0, -100, 250, '#ffcf3a');
    p.at(-30, -110, wave(t, 2, 0.3) * 0.05, 1, () => clay(p, () => { const c = p.c; c.beginPath(); c.moveTo(70, -40); c.bezierCurveTo(60, 60, -70, 80, -130, 20); c.bezierCurveTo(-110, 10, -110, 0, -140, -20); c.bezierCurveTo(-80, -40, 20, -80, 70, -40); c.closePath(); }, -20, 0, 120, '#f6bd22'));
    p.at(110, -210, nod, 1, () => { clay(p, () => { p.c.beginPath(); p.c.arc(20, -110, 142, 0, TAU); }, 20, -110, 142, '#ffd54a'); clay(p, () => { p.c.beginPath(); p.c.ellipse(168, -84, 72, 27, 0.06, 0, TAU); }, 160, -90, 70, '#ff8a3a'); const op = Math.max(0, wave(t, 6)) * 9; clay(p, () => { p.c.beginPath(); p.c.ellipse(154, -58 + op, 54, 17, 0.12, 0, TAU); }, 150, -62, 60, '#f0702a'); const bl = fr(t * 2 + 0.3) < 0.035 ? 0.12 : 1; p.ell(72, -140, 21, 27 * bl, 0, '#33274a'); p.circ(79, -150, 8 * bl, '#ffffff'); p.ell(36, -84, 24, 14, 0, al('#ff9b7a', 0.6)); p.curve([[-10, -246], [-30, -290], [6, -282]], null, '#f6bd22', 20); }); });
  void fr;
};
export const U0859RubberDuck = () => <Cv draw={draw} />;
