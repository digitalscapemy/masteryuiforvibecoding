import {TAU} from '../lib';
import {al, Cv, fr, mix, P, rng} from './U0801LoadSeesaw';
// Ira = aras fungsi potensi mengelilingi buku; fasa mengalir
const r = rng(970), KN = [[520, 360, 62, 42], [1330, 690, 78, 50], [1720, 210, 40, 26], [180, 900, 46, 30]], FB = Array.from({length: 900}, () => [r() * 1920, r() * 1080, 30 + r() * 120, r()]);
const sY = (x: number, v: number) => { let y = v + 12 * Math.sin(x * 0.003 + v * 0.004) + 7 * Math.sin(x * 0.0071 - v * 0.01); KN.forEach(([a, b, rx, ry]) => { const d = v - b, e = Math.exp(-(((x - a) / (rx * 2.5)) ** 2)); y += Math.sign(d || 1) * ry * 1.5 * e * Math.exp(-Math.abs(d) / 120); }); return y; };
const draw = (p: P, t: number) => {
  p.bg('#d9a566', '#cf9857'); const G = 26, o = fr(t * 2) * G, nf = Math.floor(t * 2); for (let i = -4; i < 48; i++) { const v = i * G + o - 40, id = (((i - nf) % 2) + 2) % 2, q: [number, number][] = [], q2: [number, number][] = []; for (let x = -20; x <= 1940; x += 24) { q.push([x, sY(x, v)]); q2.unshift([x, sY(x, v + G * 0.55)]); } p.poly([...q, ...q2], al(id ? '#b87c3e' : '#e8bd80', id ? 0.5 : 0.45)); p.curve(q, null, al('#7a4a20', id ? 0.5 : 0.28), id ? 4 : 2.4); }
  KN.forEach(([x, y, a, b], k) => { p.ell(x, y, a + 8, b + 7, 0.1, '#a86a30'); for (let i = 0; i < 9; i++) { const u = fr(i / 9 + t * 1); p.ell(x, y, a * (1 - u) + 2, b * (1 - u) + 1.5, 0.1 + u * 0.5, null, mix('#7a4a20', '#3f2009', u), 3 + u * 3); } p.ell(x, y, a * 0.28, b * 0.28, 0.3, '#3a1d08'); void k; }); FB.forEach(([x, y, l, k]) => p.line([[x, y], [x + l, y + (k - 0.5) * 6]], al(k > 0.5 ? '#6f421b' : '#fbe0b0', 0.17), 1.6)); p.c.fillStyle = p.lin(0, 0, 1920, 1080, al('#fff4dc', 0.25), al('#fff4dc', 0), al('#3a1d08', 0.22)); p.c.fillRect(0, 0, 1920, 1080); void TAU;
};
export const U0970WoodGrainFlow = () => <Cv draw={draw} />;
