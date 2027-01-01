// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, PI, sin, fr, cl, lp, mix, sh, al, LG, pt, P, C, E, R, L, at, leaf, glow, grain, N, rn, band, fill} from './G0801CaneRollers';

/* poster langit besar: lif bijirin kayu tepi rel */
const OX = '#a8432c', HZ = 800;
const CLD = rn(150, 6);
const BG = (c) => { fill(c, LG(c, 0, 0, 0, HZ, '#1f6fb8', '#5fa8dc', '#b4dcec', '#fbe6b8')); };
const big = (c, x, y, s, t, sd, t0) => { const r = mulberry32(sd), P2 = []; N(46, (i) => { const v = r(), w = (1 - v * 0.62) * 330, a = (r() - 0.5) * 2; P2.push([a * w, -v * 430 - (r() * 30), 62 + r() * 74 * (1 - v * 0.4), r()]); }); P2.sort((a, b) => b[1] - a[1]); [[14, 24, '#7f9fb8'], [0, 0, 0]].forEach(([ox, oy, k]) => P2.forEach(([a, b, q, p]) => { const bl = 1 + 0.06 * wave(t, 1, p); C(c, x + (a + ox) * s, y + (b + oy) * s, q * s * bl, k || LG(c, 0, y + (b - q) * s, 0, y + (b + q) * s, '#ffffff', mix('#fff3df', '#c9d9e6', cl((b + 430) / 480)))); })); R(c, x - 400 * s, y - 20 * s, 800 * s, 46 * s, LG(c, 0, y - 20 * s, 0, y + 26 * s, '#c9d9e6', '#9fb9cc'), 23 * s); };
const DRAW = (c, t) => {
  N(3, (i) => { const x = fr(t + i / 3) * (W + 1100) - 550; big(c, x, 620 - (i % 2) * 60, 0.82 + (i % 2) * 0.28, t, i + 3); }); N(5, (i) => { const x = fr(t + i / 5 + 0.1) * (W + 600) - 300; R(c, x - 130, 680 + (i % 3) * 24, 260, 15, al('#ffffff', 0.85), 8); R(c, x - 70, 668 + (i % 3) * 24, 130, 20, al('#ffffff', 0.85), 10); });
  band(c, (x) => HZ - 8 + 4 * sin(x / 200), '#c98f2a', H); // lif
  at(c, 1330, HZ + 20, 0, 1, () => { E(c, 120, 4, 330, 18, al('#5a3a14', 0.4)); P(c, [[-110, 0], [-110, -420], [-72, -500], [72, -500], [110, -420], [110, 0]], OX); P(c, [[34, 0], [34, -500], [72, -500], [110, -420], [110, 0]], sh(OX, -0.24)); N(28, (j) => L(c, -110, -16 - j * 15, 110, -16 - j * 15, al('#5f1f10', 0.34), 2.5)); P(c, [[-122, -416], [-80, -506], [80, -506], [122, -416], [110, -416], [72, -496], [-72, -496], [-110, -416]], '#4a4f58'); R(c, -52, -596, 104, 96, OX); R(c, 14, -596, 38, 96, sh(OX, -0.24)); P(c, [[-66, -592], [0, -642], [66, -592]], '#4a4f58'); R(c, -18, -566, 30, 34, '#f7e6bc'); R(c, -60, -340, 120, 90, '#f7e6bc'); R(c, -52, -332, 104, 74, null, 0, OX, 5); N(3, (i) => [-1, 1].forEach((s) => leaf(c, 0, -272 - i * 15, -PI / 2 + s * 0.6, 24, 7, OX))); R(c, 110, -130, 190, 130, sh(OX, 0.06)); P(c, [[104, -126], [205, -184], [306, -126]], '#4a4f58'); R(c, 160, -90, 90, 90, '#4a2c1c'); R(c, -230, -150, 120, 150, '#d9c49a'); P(c, [[-240, -146], [-170, -196], [-100, -146]], '#4a4f58'); P(c, [[-60, -150], [-170, -70], [-158, -58], [-52, -134]], '#8f979e'); });
  // tiang telegraf dan rel
  N(7, (i) => { const x = 60 + i * 210, h = 150 - i * 4; if (x > 1080 && x < 1700) return; L(c, x, HZ + 30, x, HZ + 30 - h, '#5a3a24', 8); L(c, x - 26, HZ + 44 - h, x + 26, HZ + 44 - h, '#5a3a24', 6); }); [44, 62].forEach((h) => { c.beginPath(); N(60, (k) => { const x = k * 33, y = HZ - 72 - h * 0.6 + 16 * sin(fr((x - 60) / 210) * PI) ; k ? c.lineTo(x, y) : c.moveTo(x, y); }); pt(c, null, al('#3a2c24', 0.5), 2.4); });
  P(c, [[0, HZ + 30], [W, HZ + 30], [W, HZ + 60], [0, HZ + 60]], '#8a7058'); N(64, (i) => R(c, i * 31, HZ + 36, 14, 20, '#4a3626')); R(c, 0, HZ + 36, W, 5, '#dfe3e6'); R(c, 0, HZ + 51, W, 6, '#dfe3e6');
  // kereta api jauh melintas
  const u = fr(t + 0.25), X = lp(-1100, W + 200, u); N(7, (i) => { const x = X + i * 130; R(c, x, HZ - 32, 122, 62, i === 6 ? '#e0a02e' : ['#8f979e', '#a8432c', '#6f8a4a'][i % 3], i === 6 ? 10 : 3); if (i < 6) N(6, (k) => L(c, x + 10 + k * 20, HZ - 28, x + 10 + k * 20, HZ + 26, al('#000000', 0.2), 3)); else { R(c, x + 72, HZ - 24, 30, 20, '#dff3fb', 3); C(c, x + 122, HZ + 4, 7, '#fff6c8'); glow(c, x + 130, HZ + 4, 90, '#fff6c8', 0.6); } [20, 100].forEach((q) => C(c, x + q, HZ + 34, 11, '#2c2c30')); });
  // gandum hadapan
  N(4, (j) => { const y = HZ + 76 + j * 62, k = ['#dca836', '#e9bd4c', '#c98f2a', '#f2cc62'][j]; band(c, (x) => y + 6 * sin(x / 120 + j * 2), k, H); const s = 0.6 + j * 0.3, g = 15 * s; for (let x = -g; x < W + g; x += g) { const w = 15 * s * sin(TAU * 2 * t - x / 210 + j * 0.6), h = 46 * s; c.beginPath(); c.moveTo(x, y + 20 * s); c.quadraticCurveTo(x + w * 0.2, y - h * 0.5, x + w, y - h); pt(c, null, sh(k, 0.22), 3 * s); E(c, x + w * 1.1, y - h - 9 * s, 4 * s, 13 * s, sh(k, 0.34), sh(k, -0.3), 1.2, w * 0.02); } });
};
const FG = (c) => grain(c, 0.16, 4);
export const G0936ElevatorPrairie = () => <Scene bg={BG} d={DRAW} fg={FG} />;
