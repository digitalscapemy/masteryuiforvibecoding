import {TAU} from '../lib';
import {al, Cv, fr, P, rng} from './U0801LoadSeesaw';
// Ebru: jalur melengkung + sikat; titik batu
const r = rng(974), CO = ['#123a78', '#f7f1e3', '#2f74b8', '#c99a3e', '#f7f1e3', '#0c2450', '#7fb2dc'], ST = Array.from({length: 46}, () => [r() * 2000 - 40, r() * 1160 - 40, 12 + r() ** 2 * 52, Math.floor(r() * 4), r()]);
const D = (x: number, y: number, t: number): [number, number] => { const a = TAU * t; let X = x, Y = y; Y += 74 * Math.sin(X * 0.0062 + 0.9 * Math.sin(a) + 1); X += 92 * Math.sin(Y * 0.0074 + 0.8 * Math.cos(a)); Y += 40 * Math.sin(X * 0.0135 + a) + 24 * Math.sin(Y * 0.011 - a); X += 30 * Math.sin(Y * 0.02 + 2 + a); return [X, Y]; };
const draw = (p: P, t: number) => {
  p.bg('#123a78'); const H = 40, N = 40; for (let i = -3; i < N; i++) { const y0 = i * H, c = CO[((i % 7) + 7) % 7], q: [number, number][] = [], b: [number, number][] = []; for (let x = -260; x <= 2180; x += 22) { q.push(D(x, y0, t)); b.unshift(D(x, y0 + H * (0.62 + 0.3 * Math.sin(i * 2.1)), t)); } p.poly([...q, ...b], c); p.line(q, al(i % 2 ? '#c99a3e' : '#f7f1e3', 0.75), 2.6); }
  ST.forEach(([x, y, R, k, q]) => { const pt: [number, number][] = [], p2: [number, number][] = []; for (let i = 0; i < 22; i++) { const a = (i * TAU) / 22; pt.push(D(x + Math.cos(a) * R, y + Math.sin(a) * R * 0.7, t)); p2.push(D(x + Math.cos(a) * R * 0.56, y + Math.sin(a) * R * 0.4, t)); } p.curve(pt, ['#f7f1e3', '#c99a3e', '#0c2450', '#e5c37a'][k], null, 0, true); p.curve(p2, ['#2f74b8', '#123a78', '#f7f1e3', '#0c2450'][k], null, 0, true); void q; }); p.grain(0.07, 300, 74); void fr;
};
export const U0974MarbledInk = () => <Cv draw={draw} />;
