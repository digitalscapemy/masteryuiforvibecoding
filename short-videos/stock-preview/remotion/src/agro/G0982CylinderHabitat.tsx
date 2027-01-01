// @ts-nocheck
import React from 'react';
import {TAU} from '../lib';
import {Scene, PI, sin, cos, floor, pow, cl, lp, mix, sh, al, RG, pt, P, C, R, L, at, ga, glow, N, rn, fill, puff, vig} from './G0801CaneRollers';

/* habitat angkasa silinder berputar, ladang melengkung di atas kepala */
const CX = 960, CY = 540, NA = 48, ZS = N(23, (i) => 1.02 * pow(1.145, i));
const KC = rn(NA * 24, 7), LD = ['#5fae4a', '#8fc850', '#3f8f4a', '#d9c552', '#a9d65a', '#7a5a3a', '#4f9f58'];
const ST = rn(260, 3), TRE = rn(110, 8).flatMap((d) => [0, 1, 2].map((q) => ({...d, q}))), CLD = rn(9, 5).flatMap((d) => [0, 1, 2].map((q) => ({...d, q})));
const BG = (c) => fill(c, '#06122c');
const pr = (a, z, r = 1180) => [CX + (r * cos(a)) / z, CY + (r * sin(a)) / z];
const DRAW = (c, t) => { const R0 = (TAU / 3) * t;
  ST.forEach((d) => { const a = d.a * TAU + R0 * 0, z = 1 + d.b * 9; C(c, ...pr(a, z, 1250), 1 + d.c * 2, al('#ffffff', 0.7)); });
  for (let k = ZS.length - 2; k >= 0; k--) { const z0 = ZS[k], z1 = ZS[k + 1], fog = pow(k / 22, 1.3); for (let i = 0; i < NA; i++) { const sec = floor(i / 8), a0 = (i / NA) * TAU + R0, a1 = ((i + 1) / NA) * TAU + R0 + 0.003, p = [pr(a0, z0), pr(a1, z0), pr(a1, z1 * 1.01), pr(a0, z1 * 1.01)]; if (sec % 2) { const l = 0.5 + 0.5 * sin(TAU * (t * 3 - k / 11)); P(c, p, mix(mix('#16468a', '#8fd0f6', 0.28 + 0.3 * l), '#e9fbff', fog)); if (i % 8 === 0 || i % 8 === 7) P(c, p, mix('#dfe9f0', '#ffffff', fog)); else P(c, [p[3], p[2], [lp(p[2][0], p[1][0], 0.14), lp(p[2][1], p[1][1], 0.14)], [lp(p[3][0], p[0][0], 0.14), lp(p[3][1], p[0][1], 0.14)]], mix('#cfdde8', '#ffffff', fog)); } else { const u = i % 8, d = KC[((i % 16) * 24 + k)], river = u === 3 && true, kk = river ? '#3f9fd8' : LD[floor(d.a * 7)]; P(c, p, mix(kk, '#eafff0', fog * 0.85)); if (!river && d.b > 0.25) { c.beginPath(); N(4, (m) => { const e = (m + 0.5) / 4; c.moveTo(lp(p[0][0], p[1][0], e), lp(p[0][1], p[1][1], e)); c.lineTo(lp(p[3][0], p[2][0], e), lp(p[3][1], p[2][1], e)); }); pt(c, null, al(sh(kk, d.c > 0.5 ? -0.25 : 0.25), 0.7 * (1 - fog)), 16 / z0); } } } }
  TRE.slice().sort((a, b) => b.b - a.b).forEach((d) => { const sec = d.q * 2, u = d.a * 7.4 + 0.3, a = ((sec * 8 + u) / NA) * TAU + R0, z = 1.05 + pow(d.b, 1.6) * 9, [x, y] = pr(a, z), fog = cl((z - 1) / 11), s = 1 / z; if (floor(u) === 3) return; at(c, x, y, a - PI / 2, s, () => { if (d.c > 0.16) { L(c, 0, 0, 0, -40, mix('#6a4a2c', '#eafff0', fog), 9); C(c, 0, -66, 36, mix('#2f8a44', '#eafff0', fog)); C(c, -10, -76, 20, mix('#7fd05a', '#eafff0', fog)); } else { R(c, -40, -50, 80, 52, mix('#ffffff', '#eafff0', fog)); P(c, [[-50, -48], [0, -90], [50, -48]], mix('#f08a5a', '#eafff0', fog)); } }); });
  CLD.forEach((d) => { const a = d.a * TAU + R0 * 1 + 0, z = 1.3 + d.b * 5, [x, y] = pr(((d.q * 16 + 8 * d.c) / NA) * TAU + R0, z, 860), s = 1 / z; at(c, x, y, ((d.q * 16 + 8 * d.c) / NA) * TAU + R0 - PI / 2, s, () => ga(c, 0.72, () => puff(c, 0, 0, 1.5, '#ffffff', '#d6ecf6'))); });
  glow(c, CX, CY, 420, '#f4fff4', 0.95); C(c, CX, CY, 118, RG(c, CX, CY, 118, '#ffffff', '#fbfff2', '#e2f8ec')); N(3, (i) => C(c, CX, CY, 118 + i * 9, null, al('#bfe0e6', 0.8 - i * 0.2), 2.5)); };
const FG = (c) => vig(c, 0.42, '#020a20');
export const G0982CylinderHabitat = () => <Scene bg={BG} d={DRAW} fg={FG} />;
