import {wave} from '../lib';
import {al, Cv, P, ss} from './U0801LoadSeesaw';
const N = 11, D = 3;
const draw = (p: P, t: number) => {
  p.bg('#f2f6ff', '#d7e3fb'); p.iso = [830, 470, 62];
  const g = (i: number) => p.i(i, 0); void g;
  for (let i = -3; i <= 14; i++) { p.line([p.i(i, -3), p.i(i, 7)], al('#9db4e6', 0.45), 2); } for (let j = -3; j <= 7; j++) p.line([p.i(-3, j), p.i(14, j)], al('#9db4e6', 0.45), 2);
  const dem = (i: number) => 2.7 + 1.5 * wave(t, 1, -i / N) + 0.6 * wave(t, 2, -i / N * 2 + 0.2);
  for (let i = 0; i < N; i++) for (let j = 0; j < D; j++) {
    const x = i, y = j * 1.15, want = dem(i) - j * 0.35;
    p.poly([p.i(x + 0.3, y + 0.3), p.i(x + 1.6, y + 0.3), p.i(x + 1.6, y + 1.2), p.i(x + 0.3, y + 1.2)], al('#3a56a8', 0.12));
    for (let k = 0; k < 7; k++) { const e = ss(k - 0.25, k + 0.35, want); if (e < 0.01) break; const top = want < k + 1.3, c = top ? '#b7e34b' : ['#3f6fe8', '#4d80f2', '#3763d6'][j]; p.a(Math.min(1, e * 2), () => p.box(x + 0.08, y + 0.08, k + (1 - e) * 1.1, 0.84, 0.84, 0.86, c)); if (e > 0.9) p.face('L', x + 0.08, y + 0.92, k, () => { p.rect(0.1, 0.34, 0.4, 0.12, 0.05, al('#fff', 0.65)); p.circ(0.68, 0.4, 0.07, '#fff'); }); }
  }
  // garis permintaan di depan
  const L: any = []; for (let s = 0; s <= 60; s++) { const i = (s / 60) * N; L.push(p.i(i, 4.6, dem(i - 0.5) + 0.3)); }
  p.poly([...L, p.i(N, 4.6, 0), p.i(0, 4.6, 0)], al('#ff7a59', 0.13)); p.curve(L, null, '#ff6a45', 9);
  for (let s = 0; s < 5; s++) { const i = ((t + s / 5) % 1) * N, q = p.i(i, 4.6, dem(i - 0.5) + 0.3); p.a(Math.sin(Math.PI * ((t + s / 5) % 1)) * 3, () => p.circ(q[0], q[1], 15, '#fff', '#ff6a45', 7)); }
};
export const U0808AutoscaleStaircase = () => <Cv draw={draw} />;
