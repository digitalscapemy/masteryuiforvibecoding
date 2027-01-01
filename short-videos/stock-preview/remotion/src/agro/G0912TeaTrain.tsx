// @ts-nocheck
import React from 'react';
import {W, H, wave} from '../lib';
import {Scene, PI, sin, cos, atan2, fr, lp, sh, al, LG, RG, pt, P, M, C, E, R, L, at, grain, N, hill, band, line, fill} from './G0801CaneRollers';

/* poster: kereta api biru atas jambatan lengkok di ladang teh */
const TB = '#1f6fc4', GT = ['#1f7a4a', '#2f9a54', '#57b45f', '#175f3c'];
const trk = (v) => [lp(-160, W + 200, v), 560 - 150 * sin(v * PI * 0.94 + 0.1) + 60 * v];
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 640, '#ffb48a', '#ffd9a8', '#fff0cc')); C(c, 430, 260, 92, '#fff6da'); [[330, 90, 2.2, '#8fb4b0'], [400, 80, 5, '#5f9a94'], [470, 70, 1, '#3f8478']].forEach(([y, a, s, k]) => band(c, (x) => y + a * hill(x, s), k, H, 12)); };
const tea = (c, f, k, t, n, gap, p) => { band(c, f, k, H, 12); for (let j = 0; j < n; j++) { const o = 20 + j * gap; c.beginPath(); for (let x = -20; x <= W + 20; x += 34) { const y = f(x) + o + 6 * sin(x / 130 + j), q = 3 * wave(t, 2, x / 700 + j * 0.1); c.moveTo(x + 17, y + q); c.arc(x, y + q, 17, 0, PI, true); } c.fillStyle = j % 2 ? sh(k, 0.17) : sh(k, 0.06); c.fill(); line(c, (x) => f(x) + o + 6 * sin(x / 130 + j) + 5, sh(k, -0.24), 7); } };
const DRAW = (c, t) => {
  N(3, (i) => { const x = fr(t + i / 3) * (W + 900) - 450, y = 250 + i * 76; c.save(); c.translate(x, y); c.scale(1, 0.15); C(c, 0, 0, 420, RG(c, 0, 0, 420, al('#ffffff', 0.85), al('#ffffff', 0))); c.restore(); });
  tea(c, (x) => 560 + 70 * hill(x + 400, 3), GT[0], t, 5, 42, 0);
  // jambatan: lengkok batu
  const v0 = 0.24, v1 = 0.83, n = 9; N(n, (i) => { const a = trk(lp(v0, v1, i / n)), b = trk(lp(v0, v1, (i + 1) / n)), bt = 980; P(c, [[a[0], a[1] + 30], [b[0], b[1] + 30], [b[0], bt], [a[0], bt]], '#e0b48a'); const w = b[0] - a[0], cx = (a[0] + b[0]) / 2, yt = (a[1] + b[1]) / 2 + 62 + w * 0.36; c.beginPath(); c.moveTo(cx - w * 0.36, bt + 20); c.lineTo(cx - w * 0.36, yt); c.arc(cx, yt, w * 0.36, PI, 0); c.lineTo(cx + w * 0.36, bt + 20); c.closePath(); pt(c, '#2f8474'); N(9, (k) => { const q = PI + (k / 8) * PI; L(c, cx + cos(q) * w * 0.37, yt + sin(q) * w * 0.37, cx + cos(q) * w * 0.45, yt + sin(q) * w * 0.45, '#a8764f', 5); }); N(8, (k) => L(c, a[0] - w * 0.12, yt + k * 42, a[0] + w * 0.12, yt + k * 42, al('#a8764f', 0.6), 4)); P(c, [[b[0] - w * 0.12, yt], [b[0], yt], [b[0], bt], [b[0] - w * 0.12, bt]], al('#a8764f', 0.35)); }); M(c, N(40, (i) => { const q = trk(lp(v0, v1, i / 39)); return [q[0], q[1] + 24]; }), null, '#c9935f', 24, true);
  M(c, N(60, (i) => { const q = trk(i / 59); return [q[0], q[1] + 10]; }), null, '#5f4634', 11, true);
  // kereta api: 7 gerabak bergerak merentas berterusan (dua set)
  const car = (v, k) => { const q = trk(v), r = trk(v + 0.01), a = atan2(r[1] - q[1], r[0] - q[0]); at(c, q[0], q[1], a, 1, () => { if (k === 0) { M(c, [[-76, 4], [-76, -66], [40, -68], [74, -44], [84, 4]], TB); P(c, [[36, -60], [64, -42], [68, -24], [36, -24]], '#dff3fb'); R(c, -76, -18, 158, 9, '#ffd24a'); C(c, 78, -8, 7, '#fff3b0'); R(c, -60, -56, 30, 24, '#dff3fb', 3); R(c, -20, -56, 30, 24, '#dff3fb', 3); } else { R(c, -76, -62, 152, 66, TB, 8); R(c, -78, -70, 156, 13, '#e6eef2', 6); R(c, -76, -18, 152, 9, '#ffd24a'); N(5, (i) => R(c, -66 + i * 28, -50, 20, 25, i % 2 ? '#ffeaa8' : '#dff3fb', 3)); R(c, 74, -8, 14, 6, '#2c2c34'); } [-48, 48].forEach((x) => { C(c, x, 6, 9, '#2c2c34'); C(c, x, 6, 3.5, '#cfd6da'); }); }); }; for (let k = 7; k >= 0; k--) { const v = fr(t + 0.3) * 1.62 - k * 0.0735 * 1; if (v > -0.04 && v < 1.02) car(v, k); }
  const hd = fr(t + 0.3) * 1.62; if (hd < 1.1) N(12, (i) => { const v = hd - 0.01 - i * 0.03, q = trk(v), u = i / 12; C(c, q[0], q[1] - 86 - u * 90, 14 + u * 44, al('#ffffff', 0.55 * (1 - u))); });
  tea(c, (x) => 760 + 80 * hill(x, 5.4) + (x > 1100 ? 0 : 0), GT[1], t, 5, 50, 1); tea(c, (x) => 930 + 50 * hill(x, 1.6), GT[2], t, 4, 56, 2);
  N(3, (i) => { const x = 240 + i * 700, y = 860 + (i % 2) * 130; L(c, x, y, x + 4, y - 190, '#7a5a3c', 9); N(4, (k) => E(c, x + 4 + [-34, 30, -12, 6][k], y - 190 + [0, -14, -40, 12][k], 52, 20, ['#8fc45a', '#a8d46a', '#7ab04a', '#57a050'][k])); });
};
const FG = (c) => grain(c, 0.16, 5);
export const G0912TeaTrain = () => <Scene bg={BG} d={DRAW} fg={FG} />;
