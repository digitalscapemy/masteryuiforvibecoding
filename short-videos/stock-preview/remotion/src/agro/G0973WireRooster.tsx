// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, cos, abs, max, atan2, pow, round, cl, mix, sh, LG, RG, P, E, R, N, once, fill} from './G0801CaneRollers';

/* arca dawai ayam jantan berpusing dengan bayang di dinding */
const W3 = once(() => { const o = [], sp = (n, f) => o.push(N(n, (i) => f(i / (n - 1))));
  sp(420, (u) => { const a = u * TAU * 15, q = sin(PI * (0.06 + 0.88 * u)), x = -0.95 + 1.75 * u; return [x, 0.16 * sin(u * 3.2) + 0.12 - 0.34 * max(0, u - 0.62) * 2.4 + 0.52 * pow(q, 0.72) * cos(a), 0.42 * pow(q, 0.72) * sin(a)]; });
  sp(150, (u) => { const a = u * TAU * 8, r = 0.27 - 0.13 * u; return [0.72 + 0.24 * u + r * cos(a) * 0.9, -0.28 - 0.86 * u, r * sin(a)]; });
  sp(60, (u) => { const a = u * TAU * 3; return [1.0 + 0.19 * cos(a) * (1 - 0.3 * u), -1.24 + 0.19 * sin(a), 0.1 * sin(a * 0.5)]; }); sp(3, (u) => [[1.17, -1.3, 0], [1.46, -1.2, 0], [1.16, -1.14, 0]][round(u * 2)]);
  sp(90, (u) => [0.8 + 0.42 * u, -1.42 - 0.2 * abs(sin(u * PI * 4)) - 0.1 * sin(PI * u), 0.03 * sin(u * 20)]); sp(40, (u) => [1.14 + 0.1 * sin(u * TAU), -0.98 + 0.13 - 0.13 * cos(u * TAU), 0]);
  N(7, (j) => sp(90, (u) => { const a = 2.0 + j * 0.2, L0 = 1.35 - abs(j - 3) * 0.06, v = u < 0.5 ? u * 2 : 2 - u * 2, d = (u < 0.5 ? 1 : -1) * 0.09 * sin(PI * v), q = a + v * 0.95; return [-0.85 + L0 * v * cos(q) * 1.05 + d * sin(q), -0.05 - L0 * v * sin(a) * (1.1 - 0.35 * v) + d, (j - 3) * 0.13 * v + d]; }));
  for (const s of [-1, 1]) { sp(40, (u) => { const a = u * TAU * 5; return [-0.1 + 0.05 * cos(a), 0.5 + u * 0.85, s * 0.2 + 0.05 * sin(a)]; }); [[-0.3, 0], [0.34, 0.16], [0.36, -0.16], [0.4, 0]].forEach(([x, z]) => sp(6, (u) => [-0.08 + x * u, 1.36 + 0.06 * u - 0.07 * sin(PI * u), s * 0.2 + z * u])); sp(150, (u) => { const a = u * TAU * 6, q = sin(PI * u); return [-0.55 + 0.95 * u, 0.06 + 0.24 * q * cos(a), s * (0.46 + 0.06 * sin(a))]; }); } return o; });
const prj = (p, a, s) => { const [x, y, z] = p, X = x * cos(a) + z * sin(a), Z = -x * sin(a) + z * cos(a), k = 7 / (7 + Z); return [X * s * k, (y + Z * 0.12) * s * k, Z]; };
const BG = (c) => { fill(c, RG(c, 1180, 380, 1500, '#fdfcf9', '#eeece6', '#cfccc4')); R(c, 0, 930, W, 150, LG(c, 0, 930, 0, H, '#d5d1c8', '#bab5aa')); R(c, 0, 926, W, 6, '#f7f5f0'); E(c, 1330, 1002, 330, 40, 'rgba(60,50,40,0.25)'); P(c, [[1080, 946], [1580, 946], [1610, 990], [1050, 990]], '#e9e6de'); P(c, [[1050, 990], [1610, 990], [1610, 1040], [1050, 1040]], LG(c, 1050, 0, 1610, 0, '#d9d5cb', '#f3f1ea', '#c5c0b4')); };
const DRAW = (c, t) => { const a = TAU * t, s = 262, pl = W3().map((l) => l.map((p) => prj(p, a, s))), X = 1310, Y = 610; for (const [w, al_] of [[16, 0.035], [10, 0.06], [5, 0.12]]) pl.forEach((l) => P(c, l.map((p) => [X - 250 + p[0] * 1.08, Y - 30 + p[1] * 1.06]), null, `rgba(70,55,45,${al_})`, w, true));
  const sg = []; pl.forEach((l) => { for (let i = 0; i < l.length - 1; i += 1) sg.push([l[i], l[i + 1]]); }); sg.sort((p, q) => q[0][2] - p[0][2]); sg.forEach(([p, q]) => { const d = cl(0.5 - p[2] / 2.4), g = atan2(q[1] - p[1], q[0] - p[0]), hi = pow(abs(cos(g + 0.9)), 6), k = mix(mix('#7f4426', '#c8743c', d), '#ffe0b8', hi * 0.85 * (0.4 + 0.6 * d)), w = 3.4 + 3 * d; c.strokeStyle = sh(k, -0.35); c.lineWidth = w + 1.6; c.beginPath(); c.moveTo(X + p[0], Y + p[1] + 1); c.lineTo(X + q[0], Y + q[1] + 1); c.stroke(); c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(X + p[0], Y + p[1]); c.lineTo(X + q[0], Y + q[1]); c.stroke(); }); };
export const G0973WireRooster = () => <Scene bg={BG} d={DRAW} />;
