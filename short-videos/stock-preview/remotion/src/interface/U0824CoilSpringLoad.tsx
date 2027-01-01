import {TAU} from '../lib';
import {al, Cv, fr, lp, P, sh, ss} from './U0801LoadSeesaw';
const X = 640, FL = 940;
const draw = (p: P, t: number) => {
  p.bg('#d9dde2', '#b9bfc7'); p.glow(500, 260, 1000, '#ffffff', 0.85); p.rect(0, 830, 1920, 250, 0, p.lin(0, 830, 0, 1080, '#9aa1ab', '#c5cad1'));
  // tiga pemberat mendarat bergilir, kemudian terangkat serentak
  const L = [0.08, 0.26, 0.44].map((a) => ss(a, a + 0.07, t) * (1 - ss(0.72, 0.8, t))), land = [0.15, 0.33, 0.51]; let comp = L.reduce((s, v) => s + v, 0) * 62; [...land, 0.8].forEach((a, i) => { const d = fr(t - a); if (d < 0.2) comp += Math.sin(d * TAU * 17) * Math.exp(-d * 24) * (i === 3 ? -70 : 38); });
  const top = 430 + comp; p.shade(X + 60, FL + 6, 430, 60, 0.5, '#1f2732');
  p.ell(X, FL - 8, 250, 62, 0, p.lin(X - 250, 0, X + 250, 0, '#5d6671', '#353d47')); p.ell(X, FL - 30, 250, 62, 0, p.lin(X - 250, 0, X + 250, 0, '#aeb6bf', '#6e7782', '#4e5761'));
  const turns = 5, n = 210, pt = (i: number): [number, number, number] => { const a = (i / n) * turns * TAU; return [X + Math.cos(a) * 165, lp(FL - 56, top + 34, i / n) + Math.sin(a) * 40, Math.sin(a)]; };
  for (const fb of [0, 1]) for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1); if ((a[2] + b[2] > 0 ? 1 : 0) !== fb) continue; const k = 0.5 - (a[0] - X) / 330; p.c.lineCap = 'round'; p.line([[a[0], a[1]], [b[0], b[1]]], fb ? sh('#4d5763', k * 0.25) : '#39424d', 40); } 
  for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1); if (a[2] + b[2] < 0) continue; const k = Math.max(0, 1 - Math.abs(a[0] - X + 50) / 170); p.line([[a[0], a[1] - 8], [b[0], b[1] - 8]], al('#dfe7ef', 0.15 + 0.6 * k), 12); }
  p.ell(X, top + 20, 240, 60, 0, '#39424d'); p.ell(X, top, 240, 60, 0, p.lin(X - 240, 0, X + 240, 0, '#c4ccd5', '#87919c', '#5b6570'));
  const cs = ['#ef7a2a', '#f39a4a', '#dd5b1c'], ws = [200, 168, 136]; let y = top - 6;
  L.forEach((v, i) => { const w = ws[i], h = 92, yy = y - (1 - v) * 620, o = ss(0.02, 0.25, v); p.a(o, () => { p.rect(X - w, yy - h, w * 2, h, 0, p.lin(X - w, 0, X + w, 0, sh(cs[i], 0.25), cs[i], sh(cs[i], -0.4))); p.ell(X, yy, w, w * 0.25, 0, p.lin(X - w, 0, X + w, 0, sh(cs[i], 0.25), cs[i], sh(cs[i], -0.4))); p.ell(X, yy - h, w, w * 0.25, 0, sh(cs[i], 0.3)); p.ell(X, yy - h, w * 0.3, w * 0.08, 0, sh(cs[i], -0.3)); p.rect(X - w * 0.6, yy - h * 0.34 + w * 0.17, w * 0.5, 9, 4, al('#fff', 0.5)); [0, 1, 2].forEach((k) => p.circ(X + w * 0.2 + k * 24, yy - h * 0.3 + w * 0.17, 7, k <= i ? '#fff6e0' : al('#000', 0.3))); }); y -= h * v; });
  // tolok mampatan
  p.rect(1040, 380, 26, 520, 13, '#8a929c'); for (let k = 0; k < 14; k++) p.rect(1076, 400 + k * 36, k % 3 ? 22 : 40, 5, 2, '#6d7681'); p.rect(1040, top - 50 + 0, 26, 900 - top + 50, 13, '#ef7a2a'); p.poly([[1034, top], [1000, top - 20], [1000, top + 20]], '#39424d'); p.line([[880, top], [1000, top]], '#39424d', 6);
  p.grain(0.05);
};
export const U0824CoilSpringLoad = () => <Cv draw={draw} />;
