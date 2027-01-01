import {TAU} from '../lib';
import {al, Cv, fr, P, ss} from './U0801LoadSeesaw';
// Bauhaus: grid 8x4.5 cakera dengan lengan berputar 90 darjah berlangkah
const S = 240, COLS: [string, string][] = [['#111111', '#ffd21f'], ['#9fd8dc', '#111111'], ['#f6f1e4', '#d9402b'], ['#ffd21f', '#111111']];
const draw = (p: P, t: number) => {
  p.bg('#f6f1e4'); for (let y = 0; y < 5; y++) for (let x = 0; x < 8; x++) { const k = (x * 3 + y * 5 + Math.floor((x * y) / 3)) % 4, [b, f] = COLS[k], X = x * S, Y = y * S - 60, cx = X + S / 2, cy = Y + S / 2; p.rect(X, Y, S, S, 0, b);
    const n = 4, d = (x * 0.055 + y * 0.085) % 1, u = fr(t - d) * n, st = Math.floor(u), f2 = u - st, e = f2 < 0.42 ? 0 : (() => { const q = (f2 - 0.42) / 0.5; return q >= 1 ? 1 : 1 - Math.exp(-6 * q) * Math.cos(q * 9) * (1 - q); })(), a = ((st + e) * TAU) / 4 * ((x + y) % 2 ? -1 : 1) + (x + y * 2) * (TAU / 4);
    if ((x + y) % 3 === 0) { p.c.beginPath(); p.c.moveTo(X, Y + S); p.c.arc(X, Y + S, S, -Math.PI / 2, 0); p.c.closePath(); p.pen(al(f, 0.16)); }
    p.at(cx + 7, cy + 9, a, 1, () => p.poly([[-16, 18], [-28, -104], [28, -104], [16, 18]], al('#000', 0.18))); p.at(cx, cy, a, 1, () => { p.poly([[-16, 18], [-28, -106], [28, -106], [16, 18]], f); p.rect(-28, -106, 56, 22, 0, k === 2 ? '#111111' : k === 1 ? '#d9402b' : '#f6f1e4'); p.poly([[-16, -18], [-22, 62], [22, 62], [16, -18]], al(f, 1)); }); p.circ(cx, cy, 30, k === 0 ? '#9fd8dc' : k === 3 ? '#d9402b' : '#ffd21f'); p.circ(cx, cy, 10, '#111111'); const on = e > 0.5 ? st + 1 : st; for (let q = 0; q < 4; q++) p.circ(X + 24 + q * 22, Y + S - 24, 7, q === on % 4 ? f : al(f, 0.25)); }
  for (let x = 1; x < 8; x++) p.rect(x * S - 3, 0, 6, 1080, 0, '#f6f1e4'); for (let y = 0; y < 5; y++) p.rect(0, y * S - 63 + S * 0, 1920, 6, 0, '#f6f1e4'); p.grain(0.07, 300, 92); void ss;
};
export const U0892SemaphoreArms = () => <Cv draw={draw} />;
