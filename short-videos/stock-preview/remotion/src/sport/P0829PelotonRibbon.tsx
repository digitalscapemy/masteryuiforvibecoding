import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {arr, cam, clipP, Ctx, Cv, lg, mix, poly, P3, sh, topBike} from './kit1720';

/** Peloton menjadi reben warna mengalir merentas lembah poligon. */
const TX = (x: number, y: number) => 150 * Math.sin(x * 0.0021 + 1) * Math.cos(y * 0.0026) + 90 * Math.sin(y * 0.0049 + x * 0.0013) + 0.00018 * (y - 200) ** 2;
const RC = ['#ff5d73', '#ff9f45', '#ffe066', '#5ddba7', '#4db7ff', '#a77bff'];
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, 520, [[0, '#36435c'], [1, '#d7c7d9']]); c.fillRect(0, 0, W, H); const cm = cam([0, 0, 40], -Math.PI / 2 + 0.14 * wave(t, 1), 0.46, 2150, 1500, 960, 560), g = (p: P3[]) => clipP(cm, p, 60), S = 220;
  for (let j = 11; j >= -9; j--) for (let i = -13; i < 13; i++) { const x = i * S, y = j * S, a: P3 = [x, y, TX(x, y)], b: P3 = [x + S, y, TX(x + S, y)], d: P3 = [x, y + S, TX(x, y + S)], e: P3 = [x + S, y + S, TX(x + S, y + S)]; const f = (p: P3, q: P3, r: P3) => { const nx = (q[2] - p[2]) / S, k = (p[2] + q[2] + r[2]) / 3, col = mix(mix('#24555e', '#8fc09a', (k + 150) / 500), '#cdb9d6', Math.max(0, (y - 300) / 2600)); poly(c, g([p, q, r]), sh(col, nx * 0.5), sh(col, nx * 0.5), 1); }; f(a, b, e); f(a, e, d); }
  const M = 130, pth = (u: number): [number, number] => [-2800 + u * 5600, 260 * Math.sin(u * TAU * 1.25 + 0.6) + 120 * Math.sin(u * TAU * 2.5) - 120];
  for (let k = 0; k < 6; k++) { const o = (k - 2.5) * 84, hi = (u: number) => 70 + 34 * Math.sin(TAU * (u * 3 - t * 2) + k * 0.5), p = (u: number, w: number): P3 => { const [x, y] = pth(u); return [x, y + o + w, Math.max(TX(x, y + o), TX(x, y)) + hi(u) + 16]; };
    poly(c, g([...arr(M + 1, (i) => { const q = p(i / M, 30); return [q[0], q[1] - 40, TX(q[0], q[1]) + 6] as P3; }), ...arr(M + 1, (i) => { const q = p(1 - i / M, -26); return [q[0], q[1] - 40, TX(q[0], q[1]) + 6] as P3; })]), '#22304433');
    for (let i = 0; i < M; i++) { const u = i / M, v = (i + 1) / M, s = Math.sin(TAU * (u * 3 - t * 2) + k * 0.5 + 1.2); poly(c, g([p(u, 42), p(v, 42), p(v, -42), p(u, -42)]), sh(RC[k], s * 0.26), sh(RC[k], s * 0.26), 1); } }
  for (let i = 0; i < 16; i++) { const u = ((i / 16 + t) % 1), k = i % 6, [x, y] = pth(u), o = (k - 2.5) * 84, z = TX(x, y) + 92 + 34 * Math.sin(TAU * (u * 3 - t * 2) + k * 0.5), a = cm([x, y + o, z]), b = cm([x + 30, pth(u + 30 / 5600)[1] + o, z]); c.save(); c.translate(a[0], a[1]); c.scale(1, 0.62); topBike(c, 0, 0, Math.atan2((b[1] - a[1]) / 0.62, b[0] - a[0]), 0.42 * a[2] / 0.6, {f: '#ffffff', tire: '#1d2738', shadow: '#1d273844', sd: [6, 10]}); c.restore(); }
};
export const P0829PelotonRibbon: React.FC = () => <Cv draw={draw} />;
