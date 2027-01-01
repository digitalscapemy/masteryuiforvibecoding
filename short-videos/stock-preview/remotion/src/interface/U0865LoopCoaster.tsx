import {TAU, wave} from '../lib';
import {al, Cv, fr, mix, P, sh} from './U0801LoadSeesaw';
// Trek lapan bertindih dengan ketinggian; unjuran sendiri
const tr = (u: number): [number, number, number] => { const a = TAU * u; return [Math.sin(a) * 1.75, Math.sin(2 * a) * 0.82, 0.62 + 0.5 * Math.cos(a) + 0.18 * Math.cos(2 * a)]; };
const pj = ([x, y, z]: number[], dy = 0): [number, number, number] => { const d = 5.2 + y * 0.9, k = 2150 / d; return [960 + x * k * 1.02, 800 + y * k * 0.42 - (z + dy) * k * 0.72, k]; };
const N = 260, TP = Array.from({length: N}, (_, i) => { const c = tr(i / N), e = tr((i + 1) / N), dx = e[0] - c[0], dy = e[1] - c[1], m = Math.hypot(dx, dy) || 1; return {c, n: [-dy / m, dx / m]}; });
const draw = (p: P, t: number) => {
  p.bg('#eceef0', '#cfd3d8'); p.glow(960, 300, 1000, '#ffffff', 0.9); p.rect(0, 700, 1920, 380, 0, p.lin(0, 700, 0, 1080, al('#b4bac2', 0), '#b4bac2'));
  const pt = (i: number, s: number, dz = 0) => { const q = TP[((i % N) + N) % N]; return pj([q.c[0] + q.n[0] * s, q.c[1] + q.n[1] * s, q.c[2] + dz]); };
  for (let i = 0; i < N; i += 2) { const q = TP[i].c, g = pj([q[0], q[1], 0]); p.shade(g[0], g[1], g[2] * 0.13, g[2] * 0.045, 0.1, '#38404a'); }
  const items: [number, () => void][] = [];
  for (let i = 0; i < N; i += 13) { const q = TP[i].c, a = pj([q[0], q[1], 0]), b = pj([q[0], q[1], q[2] - 0.07]); items.push([q[1] - 0.02, () => { p.line([[a[0], a[1]], [b[0], b[1]]], p.lin(a[0] - 9, 0, a[0] + 9, 0, '#f6f7f8', '#8f97a1'), 15); p.ell(a[0], a[1], 22, 9, 0, '#a3abb5'); }]); }
  for (let i = 0; i < N; i++) { const a = pt(i, -0.14), b = pt(i, 0.14), c = pt(i + 1, 0.14), d = pt(i + 1, -0.14), z = TP[i].c[1], k = (TP[i].c[2] - 0.1) / 1.2, e = pt(i, 0.14, -0.07), f = pt(i + 1, 0.14, -0.07); items.push([z + TP[i].c[2] * 0.25, () => { p.poly([[b[0], b[1]], [c[0], c[1]], [f[0], f[1]], [e[0], e[1]]], '#7d8590', '#7d8590', 1); p.poly([[a[0], a[1]], [b[0], b[1]], [c[0], c[1]], [d[0], d[1]]], mix('#c3c9d0', '#ffffff', k), mix('#c3c9d0', '#ffffff', k), 1.5); if (i % 4 < 2) { const m = pt(i, -0.02), n = pt(i, 0.02), o = pt(i + 1, 0.02), q = pt(i + 1, -0.02); p.poly([[m[0], m[1]], [n[0], n[1]], [o[0], o[1]], [q[0], q[1]]], al('#e63b2e', 0.55)); } }]); }
  for (const s of [-0.15, 0.15]) for (let i = 0; i < N; i += 1) { const a = pt(i, s, 0.05), b = pt(i + 1, s, 0.05); items.push([TP[i].c[1] + TP[i].c[2] * 0.25 + (s > 0 ? 0.03 : 0.005), () => { p.line([[a[0], a[1]], [b[0], b[1]]], '#9aa2ac', 9); p.line([[a[0], a[1] - 2], [b[0], b[1] - 2]], '#ffffff', 4); }]); }
  // tiga bola, laju ikut ketinggian
  [0, 1, 2].forEach((k) => { const v = fr(t * 2 + k / 3), u = fr(v + 0.045 * Math.sin(TAU * v)); for (let j = 8; j >= 0; j--) { const c = tr(u - j * 0.006), q = pj([c[0], c[1], c[2] + 0.13]); items.push([c[1] + c[2] * 0.25 + 0.02, () => { if (j) p.circ(q[0], q[1], q[2] * 0.115 * (1 - j / 11), al('#e63b2e', 0.13)); else { const g = pj([c[0], c[1], c[2]]); p.shade(g[0], g[1], q[2] * 0.14, q[2] * 0.06, 0.5); p.circ(q[0], q[1], q[2] * 0.125, p.c2(q[0], q[1], q[2] * 0.125, '#e63b2e')); p.ell(q[0] - q[2] * 0.045, q[1] - q[2] * 0.06, q[2] * 0.025, q[2] * 0.014, -0.5, al('#fff', 0.9)); } }]); } });
  items.sort((a, b) => a[0] - b[0]).forEach((q) => q[1]()); void wave; void sh;
};
export const U0865LoopCoaster = () => <Cv draw={draw} />;
