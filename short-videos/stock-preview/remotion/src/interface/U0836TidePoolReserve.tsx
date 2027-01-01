import {TAU, wave} from '../lib';
import {al, Cv, fr, mix, P, rng, ss} from './U0801LoadSeesaw';
const r = rng(836), blob = (x: number, y: number, R: number, n = 14, j = 0.25) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, q = R * (1 - j / 2 + r() * j); return [x + Math.cos(a) * q * 1.25, y + Math.sin(a) * q] as [number, number]; });
const PL = [[560, 320, 150], [960, 250, 105], [1330, 380, 175], [720, 620, 190], [1120, 690, 130], [1560, 690, 150]].map(([x, y, R]) => ({x, y, R, o: blob(x, y, R + 40), i: blob(x, y, R)})), RK = Array.from({length: 120}, () => ({q: blob(r() * 1920, r() * 900, 14 + r() * 44, 8, 0.5), c: r()})), SP = Array.from({length: 300}, () => [r() * 1920, r() * 1080, r()]);
const draw = (p: P, t: number) => {
  p.bg('#ecd9ae'); for (let i = 0; i < 14; i++) p.glow(SP[i][0], SP[i][1], 320, i % 2 ? '#d9bb82' : '#f8ebc9', 0.5); SP.forEach(([x, y, a]) => p.circ(x, y, 1 + a * 2.4, al('#9a7642', 0.3)));
  const tide = 0.5 + 0.5 * wave(t, 1, -0.25), edge = (x: number, k: number) => 1010 - tide * 720 + Math.sin(x * 0.006 + TAU * t) * 26 + Math.sin(x * 0.017 - TAU * 2 * t) * 12 + k;
  RK.forEach(({q, c}) => { p.at(5, 8, 0, 1, () => p.curve(q, al('#5d4223', 0.22), null, 0, true)); p.curve(q, mix('#a68a63', '#7c6a58', c), null, 0, true); p.at(-3, -4, 0, 1, () => p.curve(q.map(([x, y]) => [x, y] as any), al('#ffffff', 0.12), null, 0, true)); });
  PL.forEach((o) => { p.curve(o.o, '#8b755a', null, 0, true); p.curve(o.o.map(([x, y]) => [x - 5, y - 7] as any), '#a48d6e', null, 0, true); p.curve(o.i, '#6b5740', null, 0, true); });
  // laut pasang
  const sheet = (k: number, c: string) => { const q: any = [[-40, 1120]]; for (let x = -40; x <= 1960; x += 40) q.push([x, edge(x, k)]); q.push([1960, 1120]); p.poly(q, c); };
  sheet(0, al('#ffffff', 0.55)); sheet(16, al('#78cfd2', 0.5)); sheet(70, al('#3fb2c4', 0.4)); sheet(190, al('#1f8cab', 0.4)); sheet(380, al('#156f95', 0.45));
  for (let k = 0; k < 3; k++) { const q: any = []; for (let x = -40; x <= 1960; x += 40) q.push([x, edge(x, 46 + k * 74) + Math.sin(x * 0.02 + k * 2) * 8]); p.curve(q, null, al('#ffffff', 0.45 - k * 0.1), 7 - k * 1.5); }
  // kolam menyimpan air, aras ikut kelewatan
  PL.forEach((o, i) => { const lag = 0.5 + 0.5 * wave(t, 1, -0.25 - 0.1 - 0.02 * i), lv = 0.35 + 0.65 * ss(0.05, 0.7, lag); const c = (k: number) => o.i.map(([x, y]) => [o.x + (x - o.x) * k, o.y + (y - o.y) * k] as any); p.curve(c(lv), '#52bcc6', al('#ffffff', 0.75), 5, true); p.curve(c(lv * 0.74), al('#2a93ac', 0.75), null, 0, true); p.curve(c(lv * 0.42), al('#176b8d', 0.7), null, 0, true); p.ell(o.x - o.R * 0.35 * lv, o.y - o.R * 0.4 * lv, o.R * 0.28 * lv, o.R * 0.07, -0.3, al('#ffffff', 0.6));
    for (let k = 0; k < 3; k++) { const a = TAU * (t * (k % 2 ? 1 : -1) + k * 0.33 + i * 0.2), d = o.R * 0.48 * lv; p.at(o.x + Math.cos(a) * d, o.y + Math.sin(a) * d * 0.7, a + (k % 2 ? 1 : -1) * 1.5, 0.9 * lv, () => { p.ell(0, 0, 17, 7, 0, '#ff8d54'); p.poly([[-14, 0], [-27, -8 + Math.sin(TAU * t * 12 + k) * 3], [-27, 8]], '#ff8d54'); }); }
    p.at(o.x + o.R * 0.9, o.y + o.R * 0.66, i, 1, () => { const s: any = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU, R = k % 2 ? 12 : 32; s.push([Math.cos(a) * R, Math.sin(a) * R]); } p.poly(s, '#e0603f', '#b8442a', 5); }); });
  p.grain(0.11, 320, 36); void fr;
};
export const U0836TidePoolReserve = () => <Cv draw={draw} />;
