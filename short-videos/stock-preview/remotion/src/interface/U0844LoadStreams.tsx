import {TAU, wave} from '../lib';
import {al, Cv, fr, P, sh} from './U0801LoadSeesaw';
const CO = ['#0f5c4d', '#1b8f6c', '#58bd7e', '#c7dd7a', '#f2c84b', '#d9902f'];
const th = (i: number, x: number, t: number) => { const u = x / 1920 - t; return 46 + 40 * (0.5 + 0.5 * Math.sin(TAU * (u * 2 + i * 0.19))) + 34 * (0.5 + 0.5 * Math.sin(TAU * (u * 3 - i * 0.31))) + 62 * Math.max(0, Math.sin(TAU * (u + i * 0.16))) ** 3; };
const draw = (p: P, t: number) => {
  p.bg('#06201c', '#0a2d26'); for (let i = 0; i < 9; i++) p.line([[i * 240, 120], [i * 240, 1080]], al('#bfe8d2', 0.07), 2); const shf = fr(t * 1) * 240; void shf;
  const XS = Array.from({length: 97}, (_, i) => i * 20), tot = XS.map((x) => CO.reduce((s, _, i) => s + th(i, x, t), 0)), top = XS.map((x, j) => 660 - tot[j] / 2 + 24 * Math.sin(TAU * (x / 1920 - t)));
  let cur = top.slice(); CO.forEach((c, i) => { const nx = cur.map((y, j) => y + th(i, XS[j], t)), q: any = [...XS.map((x, j) => [x, cur[j]]), ...XS.map((x, j) => [x, nx[j]]).reverse()]; p.poly(q, p.lin(0, 0, 1920, 0, sh(c, -0.18), c, sh(c, 0.14)), '#06201c', 5); p.poly(XS.map((x, j) => [x, cur[j] + 7] as any), null, al('#ffffff', 0.22), 3, true); cur = nx; });
  // garis baca & penanda
  const X = 1340, j = X / 20; p.rect(X - 2, 250, 4, 800, 2, al('#fff6dc', 0.7)); let y = top[j]; CO.forEach((c, i) => { const h = th(i, X, t); p.circ(X, y + h / 2, 11, '#06201c', '#fff6dc', 5); y += h; void c; }); p.rect(X + 34, 264, 300, 178, 24, al('#041613', 0.82), al('#bfe8d2', 0.3), 2); CO.forEach((c, i) => p.rect(X + 60, 288 + i * 23, 30 + th(i, X, t) * 1.05, 12, 6, c));
  p.rect(90, 86, 330, 26, 13, al('#dff5e4', 0.5)); p.rect(90, 134, 210, 16, 8, al('#dff5e4', 0.22)); CO.forEach((c, i) => p.circ(1500 + i * 52, 104, 15 + 2 * wave(t, 2, i / 6), c));
};
export const U0844LoadStreams = () => <Cv draw={draw} />;
