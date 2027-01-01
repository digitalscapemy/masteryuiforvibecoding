// @ts-nocheck
import React from 'react';
import {W, H, TAU, wave, mulberry32} from '../lib';
import {Scene, mk, sin, abs, floor, fr, lp, sh, al, LG, RG, P, M, C, E, L, clip, N, once, Sp, put, rn, ns, hill, band, fill} from './G0801CaneRollers';

/* arang dan pastel: timbunan jerami kon dalam lapisan kabus */
const LY = [[400, 90, 2, '#a8b8b4', 0], [500, 80, 5.5, '#8fa59a', 0], [620, 80, 1.2, '#748c76', 0.5], [760, 70, 4, '#8a9a62', 0.85], [900, 60, 7, '#a3a556', 1.3]];
const F = (i) => (x) => LY[i][0] - LY[i][1] * hill(x + i * 311, LY[i][2]);
const TXT = once(() => { const c = mk(W, H, 1), d = c.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, v = ns(x / 3, y / 4, 1) * 0.6 + ns(x / 9 + y / 20, y / 9, 2) * 0.4; d.data[i] = d.data[i + 1] = d.data[i + 2] = v > 0.5 ? 255 : 30; d.data[i + 3] = abs(v - 0.5) * 105; } c.putImageData(d, 0, 0); return c.canvas; });
const stack = Sp(260, 420, (c) => { c.translate(0, 190); E(c, 40, 2, 120, 16, al('#2c2a1c', 0.45)); L(c, 0, 0, 4, -372, '#4a3a2c', 9); const p = [[-88, 0], [-96, -70], [-76, -170], [-34, -270], [0, -322], [34, -270], [76, -170], [96, -70], [88, 0]]; M(c, p, LG(c, -96, 0, 96, 0, '#e6cf8a', '#c9a858', '#8a6c38')); const r = mulberry32(3); clip(c, (c) => { c.moveTo(-92, 2); c.bezierCurveTo(-110, -120, -40, -270, 0, -324); c.bezierCurveTo(40, -270, 110, -120, 92, 2); }, () => N(560, () => { const y = -r() * 330, w = 98 * (1 - (-y / 330) ** 1.6), x = (r() - 0.5) * 2 * w; L(c, x, y, x * 1.08 + (r() - 0.5) * 8, y + 26 + r() * 30, al(['#fff0bc', '#6b5228', '#d9b866', '#3a2c18'][floor(r() * 4)], 0.45), 1.6 + r() * 2); })); N(26, () => { const s = r() > 0.5 ? 1 : -1, y = -20 - r() * 260, w = 94 * (1 - (-y / 330) ** 1.6); L(c, s * w, y, s * (w + 9), y + 22, al('#c9a858', 0.8), 2.4); }); });
const ST = [[2, 300, 0], [2, 900, 0], [2, 1420, 0], [2, 1760, 0], [3, 560, 0], [3, 1180, 0], [3, 1640, 0], [4, 250, 0], [4, 1400, 0]];
const BG = (c) => fill(c, LG(c, 0, 0, 0, 600, '#c6ccd0', '#e6dfd0', '#f2dfc0'));
const DRAW = (c, t) => {
  C(c, 1500, 200, 300, RG(c, 1500, 200, 300, al('#fff6dc', 0.95), al('#fff6dc', 0))); LY.forEach(([y, a, s, k, z], i) => { const f = F(i); band(c, f, LG(c, 0, y - a, 0, y + 230, sh(k, 0.12), sh(k, -0.16)), H, 14); N(46, (q) => { const r = rn(1, q + i * 50)[0], x = r.a * W, yy = f(x) + 8 + r.b * 150; L(c, x, yy, x + 50 + r.c * 120, yy + (f(x + 80) - f(x)) * 0.9, al(r.d > 0.5 ? '#ffffff' : '#2c3424', 0.12), 7 + r.c * 12); }); if (i < 3) N(40, (q) => { const r = rn(1, q + i * 77)[0], x = (q % 2 ? 0.1 : 0.62) * W + r.a * 360, yy = f(x), h = 30 + r.b * 40 + i * 12; P(c, [[x - 11, yy + 6], [x, yy - h], [x + 11, yy + 6]], sh(k, -0.36)); }); ST.filter((q) => q[0] === i).forEach(([, x]) => { put(c, stack, x, f(x) + 8 - 190 * z * 1 + 0, 0, z); if (i === 4) N(5, (w) => L(c, x + 150 + w * 44, f(x + 150 + w * 44) + 8, x + 152 + w * 44, f(x + 150 + w * 44) - 62, '#5a4836', 9)); if (i === 4) [18, 44].forEach((h) => L(c, x + 140, f(x + 150) - h, x + 336, f(x + 326) - h, '#6b5842', 7)); });
    rn(5, i + 3).forEach((d) => { const x = fr(d.a + t * (i % 2 ? -1 : 1)) * (W + 1300) - 650, rx = 430 + d.b * 260; c.save(); c.translate(x, y + 74 + d.c * 46); c.scale(1, 0.15); C(c, 0, 0, rx, RG(c, 0, 0, rx, al('#f7f3e9', 0.9 - i * 0.12), al('#f7f3e9', 0.45 - i * 0.05), al('#f7f3e9', 0))); c.restore(); }); });
  N(6, (i) => { const u = fr(t + i / 6), x = lp(-60, W + 60, u), y = 240 + i * 36 + 30 * sin(TAU * (u * 2 + i * 0.2)), f = 14 * wave(t, 8, i * 0.3); M(c, [[x - 32, y - f], [x - 9, y - 5], [x, y + 2], [x + 9, y - 5], [x + 32, y - f], [x + 7, y + 6], [x - 7, y + 6]], '#2c2a26'); });
};
const FG = (c) => c.drawImage(TXT(), 0, 0, W, H);
export const G0928TransylvaniaHaystacks = () => <Scene bg={BG} d={DRAW} fg={FG} />;
