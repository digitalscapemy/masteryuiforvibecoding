import {TAU, wave} from '../lib';
import {al, Cv, gate, lp, P, sh, ss} from './U0801LoadSeesaw';
const chair = (p: P, x: number, k: number, c: string) => p.at(x, 850, 0, [1, k], () => { p.rect(-52, -330, 104, 200, [46, 46, 18, 18], p.lin(0, -330, 0, -130, sh(c, 0.25), c)); p.rect(-30, -300, 60, 120, 28, al('#ffffff', 0.22)); p.rect(-62, -150, 124, 34, 17, sh(c, -0.1)); [-46, 30].forEach((q) => p.rect(q, -122, 16, 122, 8, sh(c, -0.25))); });
const plate = (p: P, x: number, k: number, c: string, t: number) => p.at(x, 560, 0, k, () => { p.shade(0, 4, 80, 14, 0.3, '#4b1d52'); p.ell(0, -4, 70, 17, 0, '#fff7fb'); p.ell(0, -8, 46, 10, 0, '#f3dcec'); p.circ(0, -34, 28, p.c2(0, -34, 28, c)); p.circ(0, -66, 9, p.c2(0, -66, 9, '#fff1b8')); for (let i = 0; i < 2; i++) p.a(0.35, () => p.curve([0, 1, 2, 3, 4].map((j) => [(i ? 12 : -12) + Math.sin(TAU * (2 * t + j * 0.2 + i * 0.4 + x * 0.001)) * 7, -90 - j * 18] as any), null, '#ffffff', 6)); });
const draw = (p: P, t: number) => {
  p.bg('#f7c8dd', '#f3b1cf'); p.rect(0, 840, 1920, 240, 0, p.lin(0, 840, 0, 1080, '#b789d8', '#9a6bc4'));
  p.glow(960, 300, 900, '#fff0f6', 0.7);
  for (let i = 0; i < 10; i++) p.rect(i * 200 + 20, 0, 90, 840, 0, al('#ffffff', 0.1));
  p.rect(0, 822, 1920, 22, 0, '#fde7f1');
  const e = gate(t, 0.06, 0.4, 0.6, 0.94), w = lp(270, 800, e), cs = ['#8d5fd0', '#f0729a', '#57b8b0', '#f5a65b', '#6f8ff0', '#e85f7f'];
  // lampu gantung
  p.line([[960, 0], [960, 120]], '#7c4fb0', 6); p.path('M850 200 Q860 110 960 110 Q1060 110 1070 200 Z', p.lin(850, 0, 1070, 0, '#9a6bd8', '#6a3fa6')); p.ell(960, 200, 110, 16, 0, '#ffe9a8'); p.glow(960, 230, 420, '#fff2c0', 0.5);
  p.shade(960, 862, w + 120, 34, 0.35, '#3c1350');
  const xs = [-5, -3, -1, 1, 3, 5].map((i) => 960 + i * 140);
  xs.forEach((x, i) => { const k = Math.abs(i - 2.5) < 1 ? 1 : ss(Math.abs(i - 2.5) * 0.3 - 0.28, Math.abs(i - 2.5) * 0.3 + 0.02, e); if (k > 0.01) chair(p, x, k, cs[i]); });
  [-1, 1].forEach((s) => { const X = 960 + s * (w - 60); p.rect(X - 20, 600, 40, 262, 20, p.lin(X - 20, 0, X + 20, 0, '#fff', '#e7c9ea')); p.circ(X, 850, 24, p.c2(X, 850, 24, '#c79be6')); });
  p.rect(960 - w, 572, w * 2, 52, 26, p.lin(0, 572, 0, 624, '#ffffff', '#ecd0ea'));
  const n = 5; for (let i = 1; i < n; i++) { const X = 960 - w + (i * w * 2) / n; p.rect(X - 2, 576, 4, 44, 2, al('#b387c9', 0.55 * e + 0.15)); }
  p.rect(960 - w + 20, 578, w * 2 - 40, 10, 5, al('#ffffff', 0.9));
  xs.forEach((x, i) => { const k = Math.abs(i - 2.5) < 1 ? 1 : ss(Math.abs(i - 2.5) * 0.3 - 0.2, Math.abs(i - 2.5) * 0.3 + 0.12, e); if (k > 0.01) plate(p, x, k, cs[(i + 2) % 6], t); });
  p.at(960, 560, 0, 1, () => { p.rect(-26, -74, 52, 76, 18, p.c2(0, -40, 50, '#57b8b0')); [-1, 0, 1].forEach((q) => { const a = q * 0.45 + wave(t, 1, q * 0.2) * 0.06; p.at(0, -70, a, 1, () => { p.rect(-3, -90, 6, 92, 3, '#4f9a62'); for (let k = 0; k < 6; k++) p.circ(Math.cos(k * TAU / 6) * 15, -98 + Math.sin(k * TAU / 6) * 15, 12, q ? '#ffd76e' : '#ff8fb3'); p.circ(0, -98, 10, '#fff'); }); }); });
  p.grain(0.035);
};
export const U0802TableLeaves = () => <Cv draw={draw} />;
