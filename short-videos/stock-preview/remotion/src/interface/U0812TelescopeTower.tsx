import {TAU, wave} from '../lib';
import {al, Cv, gate, mix, P, rng, sh, ss} from './U0801LoadSeesaw';
const r = rng(812), ST = Array.from({length: 120}, () => [r() * 1920, r() * 700, r(), 1 + Math.floor(r() * 3)]), MT = Array.from({length: 15}, (_, i) => [i * 150 - 90, 120 + r() * 260]);
const prism = (p: P, cx: number, y0: number, y1: number, R: number, R1: number, n: number, rot: number, c: string) => { const V = Array.from({length: n}, (_, k) => { const a = rot + (k / n) * TAU; return [Math.cos(a), Math.sin(a)]; }); V.map((v, k) => ({v, w: V[(k + 1) % n]})).filter((f) => f.v[1] + f.w[1] > 0.02).forEach(({v, w}) => { const nx = (v[0] + w[0]) / 2, col = mix(sh(c, -0.55), sh(c, 0.35), 0.5 - nx * 0.55); p.poly([[cx + v[0] * R, y0 + v[1] * R * 0.3], [cx + w[0] * R, y0 + w[1] * R * 0.3], [cx + w[0] * R1, y1 + w[1] * R1 * 0.3], [cx + v[0] * R1, y1 + v[1] * R1 * 0.3]], col, col, 1.5); }); p.poly(V.map((v) => [cx + v[0] * R1, y1 + v[1] * R1 * 0.3] as any), sh(c, 0.42)); };
const draw = (p: P, t: number) => {
  p.bg('#1b1140', '#4b2270', '#e2596b'); ST.forEach(([x, y, a, k]) => p.circ(x, y, 1 + a * 2, al('#ffe9d8', 0.35 + 0.5 * (0.5 + 0.5 * wave(t, k, a)))));
  const mh = (i: number) => MT[i][1];
  for (let i = 0; i < MT.length - 1; i++) { const [x] = MT[i], [x2] = MT[i + 1], m = (x + x2) / 2; p.poly([[x - 80, 920], [m, 920 - mh(i)], [m + 30, 920]], '#59307c'); p.poly([[m, 920 - mh(i)], [x2 + 90, 920], [m + 30, 920]], '#3d1f63'); }
  p.rect(0, 905, 1920, 180, 0, p.lin(0, 905, 0, 1080, '#351a58', '#180c33'));
  const cx = 640, col = ['#7a4bd1', '#9a55d4', '#c65fc2', '#ef6f8f', '#ff9a76'], R = [210, 172, 136, 102, 70], seg = 190; let y = 930; const rot = TAU / 16 + wave(t, 1) * 0.12;
  p.shade(cx + 60, 960, 420, 60, 0.6, '#0a0420'); prism(p, cx, 972, 920, 300, 262, 8, rot, '#4a3196');
  for (let i = 0; i < 5; i++) { const e = i === 0 ? 1 : gate(t, 0.04 + i * 0.07, 0.2 + i * 0.07, 0.56 + (4 - i) * 0.07, 0.72 + (4 - i) * 0.07), h = 18 + (seg - 30) * e; const y1 = y - h; prism(p, cx, y, y1, R[i], R[i] * 0.95, 8, rot, col[i]); for (let k = 1; k < 4; k++) if (e > 0.5) [-0.5, 0, 0.5].forEach((q) => p.rect(cx + q * R[i] - 9, y - (h * k) / 4 + R[i] * 0.24, 18, 26 * e, 3, al('#ffe28c', (0.5 + 0.5 * wave(t, 3, k * 0.3 + q + i * 0.2)) * 0.85))); y = y1; }
  const a = 0.5 + 0.5 * wave(t, 3); p.line([[cx, y], [cx, y - 76]], '#ffd6b8', 7); p.glow(cx, y - 80, 150, '#ffe28c', 0.5 + a * 0.5); p.circ(cx, y - 80, 13, '#fff6d6');
  p.vig(0.35, '#0a0420'); void ss;
};
export const U0812TelescopeTower = () => <Cv draw={draw} />;
