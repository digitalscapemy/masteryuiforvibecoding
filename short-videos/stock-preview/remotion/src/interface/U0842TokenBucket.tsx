import {TAU, wave} from '../lib';
import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
const A = '#ff5f8f', B = '#0e7a58', K = '#fbf3e6', r = rng(842), TK = Array.from({length: 46}, () => [r(), r(), r()]);
const tok = (p: P, x: number, y: number, s = 1) => p.at(x, y, 0, s, () => { p.circ(4, 4, 34, A); p.circ(0, 0, 34, null, B, 7); p.poly([[0, -16], [14, 0], [0, 16], [-14, 0]], null, B, 6); });
const draw = (p: P, t: number) => {
  p.bg(K); for (let y = 0; y < 40; y++) for (let x = 0; x < 68; x++) { const d = Math.hypot(x * 28 - 560, y * 28 - 560) / 900; p.circ(x * 28 + (y % 2) * 14, y * 28, 9 * Math.max(0, 1 - d), al(A, 0.3)); }
  const X = 640, T = 400, Bt = 900, fill = 0.55 + 0.28 * wave(t, 1);
  // paip penitis token
  p.rect(X - 62, -10, 124, 130, 0, B); p.rect(X - 84, 100, 168, 40, 12, B); p.rect(X - 44, -10, 18, 110, 0, al(K, 0.35));
  for (let k = 0; k < 4; k++) { const u = fr(t * 4 + k / 4), y = 130 + u * u * (Bt - fill * 430 - 150); tok(p, X + Math.sin(k * 3) * 14, y, Math.min(1, u * 8)); }
  const path = () => { const c = p.c; c.beginPath(); c.moveTo(X - 300, T); c.lineTo(X - 226, Bt); c.quadraticCurveTo(X, Bt + 50, X + 226, Bt); c.lineTo(X + 300, T); c.closePath(); };
  p.at(14, 12, 0, 1, () => { path(); p.pen(al(B, 0.22)); }); path(); p.pen(K);
  p.clip(path, () => { const ty = Bt - fill * 430; TK.forEach(([a, b], i) => { const row = Math.floor(i / 7), col = i % 7, y = Bt - 10 - row * 58, x = X - 216 + col * 72 + (row % 2) * 30; if (y > ty - 40) { const e = Math.min(1, (y - ty + 40) / 50); tok(p, x + (a - 0.5) * 12, y + (b - 0.5) * 12 - (1 - e) * 24, e); } }); });
  path(); p.pen(null, B, 12); p.ell(X, T, 300, 44, 0, null, B, 12); p.curve([[X - 300, T], [X - 330, 200], [X + 330, 200], [X + 300, T]], null, B, 9); for (let k = 0; k < 9; k++) p.line([[X + 190 + k * 9, 470 + k * 4], [X + 150 + k * 6, 860 - k * 14]], al(B, 0.4), 4);
  // corot keluar + tali sawat permintaan
  p.poly([[X + 226, 850], [X + 380, 890], [X + 380, 950], [X + 210, 920]], K, B, 11); p.rect(980, 1000, 980, 30, 15, B); for (let k = 0; k < 16; k++) p.circ(1010 + k * 62, 1046, 17, K, B, 7);
  for (let k = 0; k < 6; k++) { const u = fr(t * 2 + k / 6), x = 1040 + u * 980; p.rect(x - 64, 872, 128, 128, 18, K, B, 9); p.rect(x - 40, 894, 54, 12, 6, B); p.rect(x - 40, 916, 36, 12, 6, B); tok(p, x + 24, 956, 0.72); }
  for (let k = 0; k < 2; k++) { const u = fr(t * 12 + k / 2); p.a(1 - u * 0.2, () => tok(p, X + 380 + u * 50, 920 + u * u * 40, 0.72)); }
  p.grain(0.1, 300, 42); void TAU;
};
export const U0842TokenBucket = () => <Cv draw={draw} />;
