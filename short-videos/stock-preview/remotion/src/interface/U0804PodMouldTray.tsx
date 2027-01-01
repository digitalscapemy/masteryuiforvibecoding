import {TAU, wave} from '../lib';
import {al, Cv, fr, P, ss} from './U0801LoadSeesaw';
// Risograph: dua dakwat + grid halftone + sedikit silap daftar
const A = '#0f5c63', B = '#f6b71f', K = '#f5eede';
const draw = (p: P, t: number) => {
  p.bg(K);
  for (let y = 0; y < 46; y++) for (let x = 0; x < 80; x++) { const r = 1.2 + 6.5 * Math.max(0, (y / 46) ** 1.6 - 0.1); p.circ(x * 24 + (y % 2) * 12, y * 24, r, al(B, 0.55)); }
  p.rect(246, 348, 1452, 640, 60, A); p.rect(226, 330, 1452, 640, 60, null, A, 10); p.rect(238, 340, 1448, 636, 56, '#1d7a80');
  const order = (c: number, r: number) => (r * 5 + (r % 2 ? 4 - c : c)) / 15;
  const noz: [number, number] = [0, 0]; const q = t * 15, i0 = Math.floor(q) % 15, f = ss(0.5, 0.88, q % 1), cell = (i: number): [number, number] => { const r = Math.floor((i % 15) / 5), c = (i % 15) % 5; return [380 + (r % 2 ? 4 - c : c) * 286, 450 + r * 205]; };
  const c0 = cell(i0), c1 = cell(i0 + 1); noz[0] = c0[0] + (c1[0] - c0[0]) * f; noz[1] = c0[1] + (c1[1] - c0[1]) * f;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
    const x = 380 + c * 286, y = 450 + r * 205, u = fr(t - order(c, r)), fill = ss(0, 0.06, u), up = ss(0.5, 0.62, u), out = ss(0.8, 0.95, u);
    p.rect(x - 108, y - 72, 216, 144, 50, '#0b464c'); p.rect(x - 108, y - 72, 216, 144, 50, null, al(K, 0.35), 4);
    if (out < 1) p.a(1 - out, () => {
      const s = 1 + up * 0.1, dy = -up * 26 - out * 60;
      if (up > 0) p.rect(x - 92, y - 52, 184, 116, 40, al('#062a2e', 0.5 * up));
      p.at(x + 5, y + dy + 5, 0, [fill * s, fill * s], () => p.rect(-96, -60, 192, 120, 40, B));
      p.at(x, y + dy, 0, [fill * s, fill * s], () => { p.rect(-96, -60, 192, 120, 40, null, A, 7); p.a(up, () => { p.rect(-64, -30, 76, 12, 6, A); p.rect(-64, -6, 54, 12, 6, A); p.rect(-64, 18, 66, 12, 6, A); p.circ(50, 0, 22, K, A, 7); p.circ(50, 0, 8 + wave(t, 5, c * 0.2) * 2, A); }); });
    });
  }
  // kepala tuang
  const [x, y] = noz, pour = 1 - ss(0.4, 0.5, q % 1) + ss(0.88, 1, q % 1);
  p.a(pour, () => p.rect(x - 9, y - 120, 18, 120 + 6, 9, B));
  p.line([[x, -10], [x, y - 190]], A, 26); p.line([[x, -10], [x, y - 190]], K, 8);
  p.poly([[x - 80, y - 220], [x + 80, y - 220], [x + 24, y - 128], [x - 24, y - 128]], K, A, 9); p.rect(x - 92, y - 244, 184, 34, 12, B, A, 8);
  p.a(0.5, () => { for (let k = 0; k < 9; k++) p.line([[x + 10 + k * 7, y - 205], [x - 2 + k * 3, y - 142]], A, 2); });
  p.grain(0.09, 300, 3);
};
export const U0804PodMouldTray = () => <Cv draw={draw} />;
void TAU;
