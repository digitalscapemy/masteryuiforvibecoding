import {TAU, wave} from '../lib';
import {al, Cv, fr, lp, P, rng, ss} from './U0801LoadSeesaw';
const r = rng(854), DW = Array.from({length: 26}, () => [0.06 + r() * 0.86, (r() * 2 - 1) * 0.8, r()]), BK = Array.from({length: 16}, () => [r() * 1920, r() * 1080, 80 + r() * 190, r()]);
// daun: sumbu lengkung, lebar
const ax = (u: number): [number, number, number] => { const x = lp(-60, 1500, u), y = 900 - 560 * u + Math.sin(u * 2.6) * -130, d = -560 / 1560 + Math.cos(u * 2.6) * -0.216; return [x, y, Math.atan(d)]; };
const wd = (u: number) => 290 * Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.08)) ** 0.75;
const at = (u: number, v: number): [number, number] => { const [x, y, a] = ax(u), w = wd(u) * v; return [x - Math.sin(a) * w, y + Math.cos(a) * w * 0.82]; };
const draw = (p: P, t: number) => {
  p.bg('#123a20', '#0b2415'); BK.forEach(([x, y, R, k]) => p.glow(x, y, R, k > 0.6 ? '#f1e08a' : '#5fae5a', 0.28 + 0.2 * k)); const sw = wave(t, 1) * 0.02;
  p.at(0, 1000, sw, 1, () => p.at(0, -1000, 0, 1, () => {
    const up: any = [], dn: any = []; for (let i = 0; i <= 40; i++) { up.push(at(i / 40, -1)); dn.unshift(at(i / 40, 1)); } p.at(26, 46, 0, 1, () => p.poly([...up, ...dn], al('#03110a', 0.45))); p.poly([...up, ...dn], p.lin(200, 200, 900, 1000, '#a8d85a', '#58a63d', '#2b6b2c'), '#1e5223', 4); const mid: any = []; for (let i = 0; i <= 40; i++) mid.push(at(i / 40, 0)); p.poly([...up, ...mid.slice().reverse()], al('#ffffff', 0.1));
    for (let i = 1; i < 15; i++) [-1, 1].forEach((s) => { const u = i / 15, q: any = []; for (let k = 0; k <= 8; k++) q.push(at(Math.min(1, u + k * 0.014), (s * k) / 8 * 0.95)); p.curve(q, null, al('#1e5223', 0.55), 5); p.at(0, -3, 0, 1, () => p.curve(q, null, al('#e2f7a0', 0.5), 2)); // bar kod di antara urat
      for (let b = 0; b < 3; b++) { const v0 = s * (0.2 + b * 0.25), u0 = u + 0.012 + b * 0.008, L = 0.012 + ((i * 7 + b * 5 + (s > 0 ? 3 : 0)) % 4) * 0.008, on = 0.35 + 0.65 * Math.max(0, wave(t, 2, -u * 1.5 + b * 0.1)); const a = at(u0, v0), c = at(Math.min(0.99, u0 + L), v0 + s * 0.02); p.line([a, c], al(['#fff6b0', '#ffffff', '#c9ff9a'][b], on * 0.8), 9); } });
    p.line(mid, '#1e5223', 16); p.line(mid.map(([x, y]: any) => [x, y - 4]), '#d8f08e', 7);
    DW.forEach(([u, v, k]) => { const [x, y] = at(u, v), R = 8 + k * 15; p.ell(x + 4, y + 6, R, R * 0.8, 0, al('#103a14', 0.4)); p.circ(x, y, R, p.lin(x - R, y - R, x + R, y + R, al('#ffffff', 0.25), al('#dfffc0', 0.65))); p.circ(x - R * 0.35, y - R * 0.35, R * 0.22, '#ffffff'); });
    // kumbang
    const one = (u: number, k: number) => { const s = ss(0, 0.06, u) * (1 - ss(0.94, 1, u)), uu = lp(0.06, 0.95, u), a = at(uu, -0.07), b = at(uu + 0.01, -0.07), A = Math.atan2(b[1] - a[1], b[0] - a[0]); p.at(a[0], a[1] - 12, A, s * 1.15, () => { p.ell(0, 26, 96, 30, 0, al('#08240d', 0.45)); for (let j = 0; j < 3; j++) [-1, 1].forEach((q) => { const ph = Math.sin(TAU * (t * 12 + j / 3 + (q > 0 ? 0.5 : 0))) * 9; p.line([[-34 + j * 34, q * 30], [-44 + j * 44 + ph, q * 60], [-52 + j * 50 + ph, q * 78]], '#15140f', 8); }); p.circ(74, 0, 32, '#17160f'); [-1, 1].forEach((q) => { p.ell(82, q * 18, 10, 7, 0.4 * q, '#fbf7e4'); p.curve([[96, q * 12], [124, q * 24 + wave(t, 6, q * 0.2) * 5], [136, q * 20]], null, '#17160f', 5); }); const op = Math.max(0, wave(t, 2, k)) ** 6 * 0.35; [-1, 1].forEach((q) => p.at(54, 0, -q * op, 1, () => { p.c.beginPath(); p.c.ellipse(-54, 0, 82, 62, 0, q > 0 ? 0 : Math.PI, q > 0 ? Math.PI : TAU); p.c.closePath(); p.pen(p.rad(-70, -24, 110, '#ff8a6b', '#e0321f', '#8d1410'), '#15140f', 4); [[-20, 26, 14], [-70, 34, 13], [-100, 14, 11], [-48, 12, 9]].forEach(([x, y, R]) => p.circ(x, q * y, R, '#17160f')); })); p.ell(-26, -30, 30, 10, -0.15, al('#ffffff', 0.5)); }); };
    one(fr(t), 0); one(fr(t + 0.5), 0.5);
  })); p.vig(0.35, '#03110a');
};
export const U0854LadybirdLeaf = () => <Cv draw={draw} />;
