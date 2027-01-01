import {wave} from '../lib';
import {al, Cv, fr, mix, P, sh} from './U0801LoadSeesaw';
const N = 8, X0 = 160, X1 = 1760, HY = 560, TY = 350, dx = (X1 - X0) / N;
const draw = (p: P, t: number) => {
  p.bg('#e6e9ee', '#c6ccd6', '#a9b2c0'); p.glow(960, 260, 1000, '#ffffff', 0.8);
  [[520, '#b4bdca', 90], [640, '#9aa5b5', 120]].forEach(([y, c, h]: any, j) => { const q: any = [[-20, 1100]]; for (let i = 0; i <= 16; i++) q.push([i * 122 - 20, y + Math.abs(Math.sin(i * 1.7 + j * 2)) * h]); q.push([1940, 1100]); p.poly(q, c); });
  // jurang
  p.poly([[-10, 600], [170, 600], [230, 760], [330, 860], [380, 1090], [-10, 1090]], p.lin(0, 0, 380, 0, '#5d6878', '#7f8b9c')); p.poly([[1930, 600], [1750, 600], [1700, 740], [1590, 880], [1550, 1090], [1930, 1090]], p.lin(1550, 0, 1920, 0, '#8d98a8', '#566070'));
  p.rect(330, 1000, 1260, 90, 0, p.lin(0, 1000, 0, 1080, '#7ea6c0', '#4f7690')); for (let k = 0; k < 9; k++) { const x = 400 + fr(k / 9 + t) * 1100; p.line([[x, 1022 + (k % 3) * 18], [x + 60, 1022 + (k % 3) * 18]], al('#fff', 0.5 * Math.sin(Math.PI * fr(k / 9 + t))), 4); }
  // beban lori: dua lori, gelung penuh
  const tr = [0, 0.5].map((h, i) => ({x: -260 + fr(t + h) * 2440, m: i ? 0.65 : 1, c: i ? '#2f7fd0' : '#d8743a'}));
  const ld = (x: number) => tr.reduce((s, q) => s + q.m * Math.exp(-(((x - q.x) / 260) ** 2)), 0), sag = (x: number) => { const u = (x - X0) / (X1 - X0); return Math.sin(Math.PI * Math.min(1, Math.max(0, u))) * tr.reduce((s, q) => { const v = (q.x - X0) / (X1 - X0); return s + (v > 0 && v < 1 ? q.m * 15 * Math.sin(Math.PI * v) : 0); }, 0); };
  const B = (i: number): any => [X0 + i * dx, HY + sag(X0 + i * dx)], T = (i: number): any => [X0 + i * dx, TY + sag(X0 + i * dx)];
  const mem = (a: any, b: any, w = 24) => { const l = ld((a[0] + b[0]) / 2), c = l < 0.5 ? mix('#5f7fa8', '#e7b35a', l * 2) : mix('#e7b35a', '#e0502f', l * 2 - 1); p.line([[a[0] + 5, a[1] + 8], [b[0] + 5, b[1] + 8]], al('#202a3a', 0.25), w); p.line([a, b], sh(c, -0.35), w); p.line([[a[0], a[1] - 2], [b[0], b[1] - 2]], c, w * 0.66); p.line([[a[0], a[1] - 5], [b[0], b[1] - 5]], sh(c, 0.45), w * 0.16); };
  [X0 + 6, X1 - 6].forEach((x) => { p.poly([[x - 46, 660], [x + 46, 660], [x + 20, 590], [x - 20, 590]], p.lin(x - 46, 0, x + 46, 0, '#aab3c1', '#5d6776')); });
  for (let i = 1; i < N; i++) mem(B(i), T(i), 16); for (let i = 1; i < N - 1; i++) mem(T(i), T(i + 1)); mem(B(0), T(1)); mem(B(N), T(N - 1)); for (let i = 1; i < N - 1; i++) i < N / 2 ? mem(T(i), B(i + 1), 18) : mem(B(i), T(i + 1), 18);
  const dk: any = []; for (let i = 0; i <= 40; i++) { const x = -20 + i * 49; dk.push([x, HY + 26 + sag(x)]); } p.line(dk, '#3b4656', 30); p.line(dk.map(([x, y]: any) => [x, y - 10]), '#6b7788', 8);
  tr.forEach(({x, m, c}) => p.at(x, HY + 12 + sag(x), (sag(x + 60) - sag(x - 60)) / 120, 1, () => { const w = 250 * (0.7 + 0.3 * m), h = 118 * m + 24; p.shade(0, 2, w * 0.6, 12, 0.4); p.rect(-w / 2 - 20, -h - 26, w - 30, h, 12, p.lin(0, -h - 26, 0, -26, sh(c, 0.35), c, sh(c, -0.25))); for (let k = 0; k < 4; k++) p.rect(-w / 2 + 6 + k * (w - 60) / 4, -h - 8, 8, h - 36, 4, al('#fff', 0.3)); p.rect(w / 2 - 44, -98, 74, 76, [26, 30, 8, 8], p.lin(0, -98, 0, -22, '#f4f6f9', '#aab2be')); p.rect(w / 2 - 10, -84, 32, 30, 8, '#31435c'); [-w / 2 + 16, -w / 2 + 62, w / 2 - 74, w / 2].forEach((q) => { p.circ(q, -18, 21, '#222a36'); p.at(q, -18, x / 21, 1, () => { p.circ(0, 0, 11, '#c9d0da'); p.line([[-9, 0], [9, 0]], '#6b7788', 4); }); }); }));
  for (let i = 0; i <= N; i++) { const q = B(i); p.circ(q[0], q[1], 17, p.c2(q[0], q[1], 17, '#8793a5')); if (i && i < N) { const g = T(i); p.circ(g[0], g[1], 17, p.c2(g[0], g[1], 17, '#8793a5')); } }
  p.vig(0.16, '#26303f'); void wave;
};
export const U0815TrussTraffic = () => <Cv draw={draw} />;
