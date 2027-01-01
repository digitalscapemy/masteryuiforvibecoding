import {TAU, wave} from '../lib';
import {al, Cv, fr, P} from './U0801LoadSeesaw';
// Gaya cetakan blok: laut berlapis, buih cakar, pelampung pelayan
const IN = '#1d3557', MI = '#3d6c98', LT = '#8fb9cf', CR = '#f3e7ce';
const sea = (p: P, t: number, y: number, A: number, k: number, d: number, ph: number, c: string, foam: boolean) => {
  const f = (x: number) => { const a = (x / 1920) * TAU * k - TAU * t * d + ph, s = (Math.sin(a) + 1) / 2; return y - A * s ** 2.2 - Math.sin(a * 2 + 1) * A * 0.06; }; const q: any = []; for (let x = -40; x <= 1960; x += 16) q.push([x, f(x)]);
  p.poly([[-40, 1120], ...q, [1960, 1120]], c, IN, 5); for (let j = 1; j < 6; j++) p.poly(q.map(([x, yy]: any) => [x, yy + j * 26 + j * j * 4]), null, al(j % 2 ? CR : IN, 0.5 - j * 0.06), 4.5, true);
  if (foam) for (let i = 0; i < k; i++) { const xc = ((fr((i + 0.25 - ph / TAU) / k + (t * d) / k) * 1.3 - 0.15)) ; void xc; }
  return f;
};
const claw = (p: P, x: number, y: number, s: number, t: number) => p.at(x, y, 0, s, () => { const q: any = []; for (let k = 0; k < 15; k++) { const x0 = -150 + k * 22, h = Math.sin((k / 14) * Math.PI); q.push([x0, 24 - h * 34 + (k % 2) * 10 + wave(t, 2, k * 0.17) * 4, 15 + h * 17 + (k % 3) * 4]); } q.forEach(([x0, y0, R]: any) => p.circ(x0, y0, R + 5, IN)); q.forEach(([x0, y0, R]: any) => p.circ(x0, y0, R, CR)); q.forEach(([x0, y0, R]: any, k: number) => k % 2 && p.arc(x0, y0, R * 0.55, 2.6, 5.2, MI, 4)); for (let k = 0; k < 7; k++) p.circ(-120 + k * 44, -26 - ((k * 29) % 40) + wave(t, 2, k * 0.3) * 8, 5 + (k % 3) * 2, CR, IN, 3); });
const buoy = (p: P, x: number, y: number, a: number, c: string, t: number, k: number) => p.at(x, y, a, 1, () => { p.poly([[-74, 0], [74, 0], [52, 46], [-52, 46]], c, IN, 6); p.rect(-46, -104, 92, 104, 8, CR, IN, 6); [0, 1, 2].forEach((q) => { p.rect(-34, -90 + q * 30, 68, 20, 5, MI, IN, 3); p.circ(20, -80 + q * 30, 5, wave(t, 4, q / 3 + k) > 0 ? '#e0533a' : CR); }); p.line([[0, -104], [0, -156]], IN, 6); p.poly([[0, -156], [46, -142], [0, -126]], '#e0533a', IN, 4); });
const draw = (p: P, t: number) => {
  p.bg('#e9d9b6', '#f6ecd4', '#f3cfae'); p.circ(1430, 290, 120, '#e0533a'); [[240, 200, 560], [900, 130, 420], [1250, 380, 620]].forEach(([x, y, w], i) => { const X = x + wave(t, 1, i * 0.3) * 30; p.rect(X, y, w, 20, 10, al('#ffffff', 0.7)); p.rect(X + 70, y + 30, w * 0.7, 14, 7, al('#ffffff', 0.55)); });
  p.poly([[520, 620], [760, 400], [800, 420], [840, 396], [1100, 620]], MI, IN, 5); p.poly([[690, 464], [760, 400], [800, 420], [840, 396], [906, 456], [860, 448], [830, 478], [790, 446], [750, 480]], CR, IN, 4);
  sea(p, t, 660, 60, 3, 1, 0, LT, false);
  const f1 = sea(p, t, 800, 210, 1, 1, 2.2, MI, false), put = (x: number, f: (x: number) => number, c: string, k: number) => buoy(p, x, f(x) - 20, Math.atan2(f(x + 50) - f(x - 50), 100) * 0.7, c, t, k);
  const top1 = fr((Math.PI / 2 + TAU * t - 2.2) / TAU) * 1920; [-1920, 0, 1920].forEach((o) => { const x = top1 + o; if (x > -200 && x < 2150) claw(p, x + 20, f1(x) - 6, 1.35, t); });
  put(430, f1, '#e0533a', 0); put(1130, f1, '#e2a63b', 0.4);
  const f2 = sea(p, t, 960, 150, 2, 1, 0.4, IN, false); for (let i = 0; i < 2; i++) { const top = fr((Math.PI / 2 + TAU * (t + i) - 0.4) / (2 * TAU)) * 1920;[-1920, 0, 1920].forEach((o) => { const x = top + o; if (x > -200 && x < 2150) claw(p, x + 10, f2(x) - 4, 0.95, t + 0.1); }); } put(790, f2, '#8fb9cf', 0.2); put(1660, f2, '#e0533a', 0.7);
  for (let k = 0; k < 26; k++) { const u = fr(t * 2 + k * 0.137), x = fr(top1 / 1920 + 0.05 + (k % 7) * 0.02 + u * 0.06) * 1920; p.circ(x, f1(top1) - 30 - Math.sin(Math.PI * u) * (60 + (k * 31) % 90), 5 * Math.sin(Math.PI * u), CR, IN, 2); }
  p.grain(0.08, 300, 30);
};
export const U0830SurgeBreaker = () => <Cv draw={draw} />;
