// @ts-nocheck
import React from 'react';
import {W, TAU, pulse} from '../lib';
import {Scene, PI, sin, cos, abs, max, floor, fr, cl, ss, win, al, LG, pt, P, M, C, E, R, L, at, clip, leaf, grain, N, fill} from './G0801CaneRollers';

/* kartun rubber hose: mesin tunai lama dengan sayur melompat */
const IK = '#3a2014', MU = '#e0a52e', TE = '#2f8f8a', CR = '#fbeecb';
const BG = (c) => { fill(c, TE); N(20, (i) => at(c, 1180, 560, (i / 20) * TAU, 1, () => i % 2 && P(c, [[0, 0], [1700, -270], [1700, 270]], '#3a9f98'))); C(c, 1180, 560, 440, al('#fbeecb', 0.16)); R(c, 0, 900, W, 180, '#8a4f2a'); R(c, 0, 900, W, 20, '#b8743f'); R(c, 0, 918, W, 7, IK); N(6, (i) => { c.beginPath(); c.moveTo(0, 950 + i * 24); c.bezierCurveTo(600, 930 + i * 26, 1300, 978 + i * 22, W, 946 + i * 25); pt(c, null, al(IK, 0.25), 4); }); };
const crt = (c, a) => at(c, 0, 0, a, 1, () => { N(3, (i) => leaf(c, 0, -140, -PI / 2 + (i - 1) * 0.45, 110, 24, '#5faa3c', IK)); M(c, [[0, 70], [-46, -90], [-30, -140], [30, -140], [46, -90]], '#f07f22', IK, 8); N(4, (i) => L(c, (i % 2 ? -34 : 8), -110 + i * 32, (i % 2 ? -12 : 30), -108 + i * 32, '#b8500c', 6)); [-15, 15].forEach((e) => { E(c, e, -92, 12, 19, '#ffffff', IK, 5); E(c, e + 3, -88, 6, 11, IK); }); c.beginPath(); c.arc(0, -66, 16, 0.2, PI - 0.2); pt(c, null, IK, 6); });
const lek = (c, a) => at(c, 0, 0, a, 1, () => { N(5, (i) => { const q = -PI / 2 + (i - 2) * 0.33; M(c, [[-10, -150], [cos(q) * 90 - 12, -150 + sin(q) * 90], [cos(q) * 170, -150 + sin(q) * 165], [cos(q) * 96 + 14, -150 + sin(q) * 84], [12, -150]], i % 2 ? '#5faa3c' : '#3f8a30', IK, 6); }); R(c, -25, -170, 50, 240, LG(c, 0, -170, 0, 70, '#8fc45a', '#eef4d0', '#ffffff'), 18, IK, 8); [-11, 11].forEach((e) => { E(c, e, -70, 9, 16, '#ffffff', IK, 4.5); E(c, e + 2, -66, 5, 9, IK); }); c.beginPath(); c.arc(0, -48, 11, 0.2, PI - 0.2); pt(c, null, IK, 5); });
const DRAW = (c, t) => {
  const X = 1180, p = fr(t * 2), op = win(p, 0.06, 0.15, 0.68, 0.84), ring = pulse(p, 0.1, 0.05), hop = max(0, sin(TAU * t * 8)) * 7, sq = 1 + 0.025 * sin(TAU * t * 8) + 0.05 * ring; const dw = 190 * op * (1 + 0.1 * sin(p * 60) * (1 - ss(0.1, 0.35, p)));
  E(c, X, 922, 470, 26, al(IK, 0.4));
  // sayur di belakang laci
  const j = (d) => max(0, sin(PI * cl((p - 0.1 - d) / 0.5))) ; 
  at(c, X, 905 - hop * 0.4, 0, [2 - sq, sq], () => {
    M(c, [[-330, -190], [-310, -330], [-210, -430], [-190, -560], [-110, -610], [110, -610], [190, -560], [210, -430], [310, -330], [330, -190]], MU, IK, 12); M(c, [[-290, -220], [-274, -320], [-180, -420], [-150, -540], [-96, -570], [-120, -430], [-210, -320], [-230, -220]], '#f6cf6a');
    R(c, -190, -700, 380, 120, MU, 26, IK, 12); R(c, -160, -676, 320, 74, CR, 10, IK, 8); N(3, (i) => { const k = ring > 0.3 ? (i + floor(p * 40)) % 3 : i; at(c, -96 + i * 96, -639, 0, 1, () => { if (k === 0) { C(c, 0, 2, 21, '#e0402c', IK, 5); leaf(c, 0, -16, -0.6, 20, 7, '#5faa3c', IK); } else if (k === 1) { M(c, [[0, 28], [-13, -10], [13, -10]], '#f07f22', IK, 5); leaf(c, 0, -10, -PI / 2, 22, 7, '#5faa3c', IK); } else { leaf(c, -24, 0, 0, 50, 17, '#5faa3c', IK); } }); });
    // mata & mulut
    const bl = pulse(t * 3, 0.5, 0.02); [-62, 62].forEach((e) => { E(c, e, -490, 38, 54 * (1 - bl * 0.9), '#ffffff', IK, 8); if (bl < 0.5) { E(c, e + 9 * sin(TAU * t), -478 - 12 * op, 18, 30, IK); P(c, [[e + 9 * sin(TAU * t), -478 - 12 * op], [e + 26, -508], [e + 30, -484]], '#ffffff'); } });
    N(3, (r) => N(7, (i) => { const x = -210 + i * 70 + (r - 1) * 0, y = -380 + r * 58, dn = pulse(t * 4, fr((i * 3 + r * 5) / 11), 0.05) * 13; if (abs(x) < 250 - (2 - r) * 16) { L(c, x, y + 30, x, y + 10 + dn, IK, 8); C(c, x, y + dn, 23, [CR, '#e0402c', CR][(i + r) % 3], IK, 7); E(c, x - 7, y - 8 + dn, 7, 4, '#ffffff'); } }));
    // engkol
    at(c, 322, -330, -0.5 + 1.1 * win(p, 0, 0.08, 0.14, 0.4), 1, () => { L(c, 0, 0, 90, -50, IK, 24); L(c, 0, 0, 90, -50, '#c9ccc8', 12); C(c, 100, -56, 27, '#e0402c', IK, 8); }); C(c, 322, -330, 20, '#c9ccc8', IK, 7);
  });
  // laci (menjulur ke hadapan = turun & membesar) + sayur
  const dy = dw * 0.32; R(c, X - 350, 715, 700, 190, '#c98a22', 16, IK, 12); R(c, X - 330, 735, 660, 150, '#5f3014', 8);
  if (op > 0.02) { clip(c, (c) => c.rect(X - 700, -200, 1400, 200 + 760 + dy), () => { [[-210, 0, crt], [-70, 0.05, lek], [80, 0.02, crt], [220, 0.08, lek]].forEach(([x, d, f], i) => { const q = j(d); at(c, X + x, 850 + dy - 330 * q * (0.75 + 0.25 * (i % 2)) + 60 * (1 - op), 0, [1 - 0.12 * q + 0.1, 1 + 0.12 * q - 0.05], () => f(c, 0.25 * sin(TAU * p * 2 + i) * q)); }); }); }
  const s2 = 1 + op * 0.1; P(c, [[X - 340 * s2, 735 + dy], [X + 340 * s2, 735 + dy], [X + 340 * s2, 890 + dy * 0.9], [X - 340 * s2, 890 + dy * 0.9]], MU, IK, 12); P(c, [[X - 320 * s2, 750 + dy], [X - 120 * s2, 750 + dy], [X - 160 * s2, 872 + dy * 0.9], [X - 320 * s2, 872 + dy * 0.9]], '#f6cf6a'); R(c, X - 70, 795 + dy, 140, 36, CR, 18, IK, 9);
  if (ring > 0.03) N(9, (i) => { const a = -PI * 0.95 + i * 0.235; L(c, X + cos(a) * 520, 380 + sin(a) * 430, X + cos(a) * (520 + 80 * ring), 380 + sin(a) * (430 + 76 * ring), CR, 14); });
  N(2, (i) => { const u = fr(t * 2 - 0.1 + i * 0.07); if (u < 0.5) at(c, X + 330 + u * 260 + i * 60, 250 - u * 320, 0.3 * sin(u * 20), 1 - u, () => { E(c, 0, 0, 20, 15, CR, IK, 5, -0.3); L(c, 17, -4, 17, -76, CR, 8); M(c, [[17, -76], [44, -60], [48, -36]], null, CR, 8, true); }); });
};
const FG = (c) => grain(c, 0.14, 2);
export const G0896TillDrawer = () => <Scene bg={BG} d={DRAW} fg={FG} />;
