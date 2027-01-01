import {TAU} from '../lib';
import {al, Cv, fr, lp, P, rng, ss} from './U0801LoadSeesaw';
// Cukilan kayu: dakwat hitam + merah atas krim
const K = '#1c1712', CR = '#efe3c6', RD = '#c23a22';
const TR = [(x: number) => 760 + Math.sin(x * 0.004) * 26, (x: number) => lp(760 + Math.sin(x * 0.004) * 26, 520 + Math.sin(x * 0.005) * 24, ss(470, 1000, x)), (x: number) => lp(760 + Math.sin(x * 0.004) * 26, 915 + Math.sin(x * 0.006 + 1) * 18, ss(470, 1000, x))];
const wd = [62, 54, 50];
const ant = (p: P, x: number, l: number, w: number, load: number) => { const f = TR[l], y = f(x) - wd[l], a = Math.atan2(f(x + 20) - f(x - 20), 40); p.at(x, y - 20, a, 0.92, () => { for (let k = 0; k < 3; k++) [0, 0.5].forEach((o) => { const s = Math.sin(TAU * (w + o + k * 0.33)); p.line([[k * 14 - 12, 0], [k * 20 - 20 + s * 8, -12], [k * 26 - 28 + s * 16, 20 - Math.max(0, s) * 6]], K, 5); }); p.ell(-40, -6, 29, 18, -0.16, K); p.ell(0, -2, 17, 12, 0, K); p.ell(30, -6, 17, 14, 0.2, K); p.curve([[40, -14], [54, -32], [70, -28]], null, K, 4); p.curve([[36, -16], [46, -38], [62, -42]], null, K, 4); for (let k = 0; k < 4; k++) p.line([[-58 + k * 10, -12], [-54 + k * 10, 4]], CR, 2.5); p.circ(34, -9, 3, CR); p.line([[-4, -12], [-2, -26]], K, 4); p.line([[14, -12], [12, -26]], K, 4); p.rect(-26, -72, 62, 46, 5, load % 3 === 0 ? RD : CR, K, 5); for (let q = 0; q < 3; q++) p.line([[-16, -60 + q * 11], [load % 2 ? 8 : 24, -60 + q * 11]], load % 3 === 0 ? CR : K, 3.5); }); };
const r = rng(821), HT = Array.from({length: 190}, () => [r() * 1920, r(), r(), r()]);
const draw = (p: P, t: number) => {
  p.bg(CR); const S = 64; for (let i = 0; i < S; i++) { const a = -Math.PI + (i / S) * Math.PI * 2; p.poly([[1500, 250], [1500 + Math.cos(a) * 2600, 250 + Math.sin(a) * 2600], [1500 + Math.cos(a + 0.032) * 2600, 250 + Math.sin(a + 0.032) * 2600]], al(RD, 0.16)); } p.circ(1500, 250, 130, RD); for (let i = 0; i < 8; i++) p.line([[1385 + i * 6, 290 + i * 9], [1600 - i * 12, 290 + i * 9]], CR, 3);
  // dahan
  [2, 1, 0].forEach((l) => { const f = TR[l], up: any = [], dn: any = []; const a0 = l ? 480 : -40, a1 = l ? 1980 : 620; for (let x = a0; x <= a1; x += 30) { const k = l ? ss(480, 700, x) : 1; up.push([x, f(x) - lp(wd[0], wd[l], k)]); dn.unshift([x, f(x) + lp(wd[0], wd[l], k)]); } p.poly([...up, ...dn], K); p.poly([...up.map(([x, y]: any) => [x, y + 9]), ...dn.map(([x, y]: any) => [x, y - 20])], '#8a5a34'); });
  HT.forEach(([x, a, b, c]) => { const l = x < 560 ? 0 : a > 0.5 ? 1 : 2, f = TR[l], y = f(x) + (b - 0.45) * wd[l] * 1.4, L = 30 + c * 90; p.curve([[x, y], [x + L * 0.5, f(x + L * 0.5) + (y - f(x))], [x + L, f(x + L) + (y - f(x))]], null, c > 0.55 ? K : CR, 2.5 + c * 3); });
  [[1, 1240], [1, 1700], [2, 1420], [2, 1800], [0, 180]].forEach(([l, x], i) => p.at(x, TR[l](x) + (l === 2 ? wd[l] : -wd[l]) , (l === 2 ? 2.5 : -0.7) + Math.sin(TAU * (t + i * 0.2)) * 0.06, 1.3, () => { p.path('M0 0 Q40 -46 116 -14 Q70 34 0 0Z', '#5d6b2a', K, 6); p.line([[8, 0], [96, -10]], K, 4); for (let q = 0; q < 4; q++) p.line([[26 + q * 17, -2], [38 + q * 17, -20]], CR, 2.5); }));
  const n = 16; for (let i = 0; i < n; i++) { const u = fr(t * 2 + i / n * 2), v = (u + Math.floor(i / 8) * 0) , l = i % 2 ? 1 : 2; const x = lp(-120, 2060, fr(i / n + t)); void v; ant(p, x, x < 560 ? (l === 1 ? 1 : 2) : l, t * 16 + i * 0.3, i); }
  p.grain(0.09, 280, 11);
};
export const U0821AntRelay = () => <Cv draw={draw} />;
