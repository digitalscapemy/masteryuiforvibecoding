// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, sin, cos, abs, max, fr, lp, win, sh, al, LG, pt, P, M, E, at, clip, glow, N, rn, fill} from './G0801CaneRollers';

/* keju bulat sebagai carta pai, baji menggelongsor bergilir */
const CX = 800, CY = 560, RX = 470, RY = 250, HH = 150, SL = [[0.02, 0.24], [0.24, 0.42], [0.42, 0.66], [0.66, 0.78], [0.78, 1.02]];
const KC = ['#ffd75a', '#ffc53a', '#ffe28a', '#f7b02a', '#ffd04a'];
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#54626e', '#36424d', '#232c35')); glow(c, 480, 160, 800, '#a8bac8', 0.3); M(c, [[120, 620], [300, 330], [800, 250], [1330, 340], [1480, 640], [1300, 900], [800, 960], [280, 890]].map(([x, y]) => [x + 10, y + 34]), al('#0c1116', 0.5)); const mb = [[120, 620], [300, 330], [800, 250], [1330, 340], [1480, 640], [1300, 900], [800, 960], [280, 890]]; M(c, mb, LG(c, 100, 250, 1500, 950, '#f6f3ee', '#dcd8d2', '#efece6')); clip(c, (c) => c.ellipse(800, 610, 640, 340, 0, 0, TAU), () => N(13, (i) => { const r = mulberry32(i + 3); let x = r() * 1400, y = 260 + r() * 100; c.beginPath(); c.moveTo(x, y); for (let k = 0; k < 9; k++) { x += (r() - 0.35) * 110; y += 40 + r() * 50; c.lineTo(x, y); } pt(c, null, al('#8f969c', 0.25), 2 + r() * 7); })); };
const arcp = (a0, a1, rx, ry, n = 26) => N(n, (i) => { const a = lp(a0, a1, i / (n - 1)); return [cos(a) * rx, sin(a) * ry]; });
const DRAW = (c, t) => {
  const off = SL.map((_, i) => win(fr(t - i * 0.2), 0.02, 0.09, 0.15, 0.22)); const items = SL.map(([a, b], i) => { const m = ((a + b) / 2) * TAU, d = 20 + 170 * off[i]; return {a: a * TAU + 0.012, b: b * TAU - 0.012, m, x: CX + cos(m) * d, y: CY + sin(m) * d * 0.54, i}; }).sort((p, q) => sin(p.m) * 1 - sin(q.m));
  items.forEach((s) => at(c, s.x, s.y, 0, 1, () => { const top = arcp(s.a, s.b, RX, RY), k = KC[s.i]; P(c, [[0, HH + 16], ...top.map(([x, y]) => [x * 1.03 + 12, y * 1.03 + HH + 18])], al('#3a3f44', 0.28)); // muka potong
    const e0 = top[0], e1 = top[top.length - 1]; const cut = (e, vis, sd) => { if (!vis) return; P(c, [[0, 0], e, [e[0], e[1] + HH], [0, HH]], sh(k, sd)); rn(7, s.i * 3 + (sd < -0.15 ? 1 : 2)).forEach((d) => { const u = 0.12 + d.a * 0.72, v = 0.2 + d.b * 0.6, q = 9 + d.c * 15; E(c, e[0] * u, e[1] * u + HH * v, q * max(0.35, abs(e[0]) / RX), q, sh(k, sd - 0.2)); E(c, e[0] * u + 2, e[1] * u + HH * v + 3, q * 0.7 * max(0.35, abs(e[0]) / RX), q * 0.72, sh(k, sd - 0.08)); }); };
    cut(e0, cos(s.a) > 0 , -0.1); cut(e1, cos(s.b) < 0, -0.2); // kulit luar
    const fo = top.filter((_, i) => { const a = lp(s.a, s.b, i / 25); return sin(a) > -0.02; }); if (fo.length > 1) { P(c, [...fo, ...fo.slice().reverse().map(([x, y]) => [x, y + HH])], LG(c, -RX, 0, RX, 0, '#b8321f', '#f0553a', '#8f1f14')); P(c, fo.map(([x, y]) => [x, y + HH * 0.2]), null, al('#ffffff', 0.3), 7, true); }
    P(c, [[0, 0], ...top], LG(c, -300, -200, 300, 200, sh(k, 0.3), k)); P(c, top, null, '#d9422c', 12, true); rn(6, s.i + 20).forEach((d) => { const a = lp(s.a, s.b, 0.15 + d.a * 0.7), q = 0.3 + d.b * 0.5; E(c, cos(a) * RX * q, sin(a) * RY * q, 15 + d.c * 15, 8 + d.c * 8, sh(k, -0.18)); E(c, cos(a) * RX * q + 2, sin(a) * RY * q + 3, 11 + d.c * 11, 5 + d.c * 6, sh(k, -0.06)); }); P(c, [[0, 0], e0], null, al('#ffffff', 0.5), 3.5, true); }));
};
export const G0866CheeseShare = () => <Scene bg={BG} d={DRAW} />;
