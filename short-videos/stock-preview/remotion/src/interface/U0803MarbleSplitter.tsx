import {TAU} from '../lib';
import {al, Cv, fr, lp, P, sh} from './U0801LoadSeesaw';
// Laluan: kerongkong -> lidah pembahagi -> tiga saluran berliku
const LX = [520, 900, 1280], COL = ['#e4572e', '#2a9d8f', '#f4b63f'];
const pos = (u: number, l: number): [number, number] => {
  if (u < 0.16) { const k = u / 0.16; return [900, lp(-40, 250, k * k)]; }
  if (u < 0.34) { const k = (u - 0.16) / 0.18; return [lp(900, LX[l], k * k * (3 - 2 * k)), lp(250, 400, k)]; }
  if (u < 0.84) { const k = (u - 0.34) / 0.5; return [LX[l] + Math.sin(k * Math.PI * 3) * 92, lp(400, 860, k)]; }
  const k = (u - 0.84) / 0.16; return [LX[l], lp(860, 1130, k * k)];
};
const N = 18;
const draw = (p: P, t: number) => {
  p.bg('#bfe6d4', '#97cfba'); p.glow(500, 200, 1100, '#ffffff', 0.5);
  p.rect(262, 62, 1296, 990, 40, al('#1f4d40', 0.25)); p.rect(240, 40, 1296, 1000, 40, p.lin(240, 0, 1536, 0, '#e8bd85', '#d59f62'));
  for (let i = 0; i < 22; i++) p.curve([0, 1, 2, 3, 4, 5, 6].map((k) => [250 + k * 213, 70 + i * 45 + Math.sin(k * 1.3 + i * 0.7) * 14] as any), null, al('#a9713a', 0.22), 3);
  p.rect(240, 40, 1296, 1000, 40, null, '#b47c43', 10);
  const g = (f: (u: number) => [number, number], a: number, b: number) => { const q: any = []; for (let i = 0; i <= 50; i++) q.push(f(lp(a, b, i / 50))); p.line(q, '#8d5a2b', 78); p.line(q.map(([x, y]: any) => [x + 4, y + 5]), '#c98f52', 64); p.line(q.map(([x, y]: any) => [x + 7, y + 8]), al('#e9c491', 0.7), 40); };
  p.clip(() => { p.c.beginPath(); p.c.roundRect(245, 45, 1286, 990, 36); }, () => {
    LX.forEach((_, l) => g((u) => pos(u, l), 0.17, 1)); g((u) => pos(u, 1), 0, 0.17);
    for (let i = 0; i < N; i++) { const u = fr(t * 1 + i / N), l = i % 3, [x, y] = pos(u, l); p.shade(x + 8, y + 12, 34, 30, 0.45, '#3a1c05'); p.ball(x, y, 27, COL[l]); p.at(x, y, u * 30, 1, () => p.curve([[-16, -6], [0, 4], [16, -4]], null, al('#ffffff', 0.55), 5)); p.ell(x - 9, y - 11, 7, 5, -0.6, al('#ffffff', 0.85)); }
  });
  // lidah pembahagi berpusing ke laluan semasa
  const ph = fr(t * N / 3) * 3, near = [0.25, 0, -0.25]; let a = 0; for (let l = 0; l < 3; l++) { let d = Math.abs(ph - l - 0.3); d = Math.min(d, 3 - d); a += near[l] * 2.2 * Math.exp(-d * d * 4); }
  p.at(900, 300, a, 1, () => { p.shade(8, 50, 60, 70, 0.4, '#3a1c05'); p.poly([[0, 96], [-30, -4], [30, -4]], '#2f6fb0', '#1c4b7c', 6); p.circ(0, 0, 32, '#3d84cc', '#1c4b7c', 6); p.circ(0, 0, 9, '#f6e7c8'); });
  LX.forEach((x, l) => { p.rect(x - 70, 905, 140, 96, 22, COL[l], sh(COL[l], -0.3), 6); p.rect(x - 52, 922, 104, 12, 6, al('#ffffff', 0.5)); [0, 1, 2, 3].forEach((k) => p.circ(x - 39 + k * 26, 966, 8, Math.floor(fr(t * 6 - l / 3) * 4) >= k ? '#fffbe8' : al('#000', 0.25))); });
  p.grain(0.03);
};
export const U0803MarbleSplitter = () => <Cv draw={draw} />;
void TAU;
