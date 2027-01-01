// @ts-nocheck
import React from 'react';
import {W, H, wave} from '../lib';
import {Scene, mk, PI, sin, abs, min, max, floor, fr, ss, mix, al, LG, pt, P, M, E, R, L, at, N, once, Sp, put, rn, fbm, fill} from './G0801CaneRollers';

/* arang: mentol bawang putih menjadi hitam dalam kabinet panas */
const PP = '#e8e2d8', CK = '#26211f';
const texn = once(() => { const c = mk(W, H, 1), d = c.createImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, v = fbm(x / 5, y / 7, 3) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v > 138 ? 245 : 20; d.data[i + 3] = abs(v - 138) * 0.62; } c.putImageData(d, 0, 0); return c.canvas; });
const bulb = (k) => Sp(300, 330, (c) => { const A = mix('#f6f1e8', '#1c1716', k), D = mix('#8a8078', '#050404', k), E2 = mix('#ffffff', '#6a5a54', k); M(c, [[-16, -140], [14, -142], [26, -92], [78, -50], [116, 24], [96, 92], [30, 120], [-34, 120], [-98, 90], [-116, 22], [-76, -52], [-28, -92]], LG(c, -116, -40, 116, 60, E2, A, D), CK, 5); N(9, (i) => { const s = (i - 4) / 4; c.beginPath(); c.moveTo(s * 15, -104); c.bezierCurveTo(s * 72, -44, s * 138, 34, s * 40, 118); pt(c, null, al(CK, 0.45 + 0.2 * (i % 2)), i % 2 ? 6 : 3); }); N(50, (i) => { const r = rn(1, i + 2)[0], s = r.a * 2 - 1, y = -60 + r.b * 150, x = s * 104 * sin(((y + 110) / 250) * PI); L(c, x, y, x + s * 8, y + 16 + r.c * 22, al(CK, 0.16 + 0.34 * max(0, s)), 3); }); N(9, (i) => L(c, -28 + i * 7, 118, -34 + i * 8, 136 + (i % 3) * 6, CK, 3)); });
const BL = N(7, (i) => bulb(i / 6));
const BG = (c) => { fill(c, PP); N(190, (i) => { const r = rn(1, i)[0]; L(c, 130 + r.a * 1120, r.b * H, 130 + r.a * 1120 + 130, r.b * H - 150, al(CK, 0.06 + r.c * 0.07), 8 + r.d * 20); }); R(c, 110, 60, 1180, 960, al('#3a322f', 0.9), 20); R(c, 150, 100, 1100, 880, LG(c, 0, 100, 0, 980, '#5a4c46', '#2a2321'), 8); N(260, (i) => { const r = rn(1, i + 400)[0]; L(c, 150 + r.a * 1060, 110 + r.b * 850, 180 + r.a * 1060, 96 + r.b * 850, al(r.c > 0.5 ? '#8a7a70' : '#100c0b', 0.22), 3); }); R(c, 110, 60, 1180, 960, null, 20, CK, 12); N(2, (i) => { R(c, 150, 446 + i * 420, 1100, 20, '#a89a8e', 2, CK, 4); N(40, (k) => L(c, 160 + k * 27, 450 + i * 420, 172 + k * 27, 462 + i * 420, CK, 2.5)); }); };
const DRAW = (c, t) => {
  // gegelung bara
  N(2, (i) => { const g = 0.55 + 0.45 * wave(t, 2, i * 0.5), y = 506 + i * 420; R(c, 150, y - 90, 1100, 160, LG(c, 0, y - 90, 0, y + 70, al('#ff6a1e', 0), al('#ff6a1e', 0.28 * g), al('#ff6a1e', 0))); const p = N(111, (k) => [180 + k * 9.45, y + 13 * sin(k * 0.9)]); P(c, p, null, al('#ff5a14', 0.35), 20, true); P(c, p, null, mix('#c93a0c', '#ffb04a', g), 8, true); P(c, p.map(([a, b]) => [a, b - 2]), null, al('#fff0c0', g), 2.5, true); });
  N(10, (i) => { const r = floor(i / 5), q = i % 5, x = 262 + q * 219, y = 322 + r * 420, p = fr(t - q * 0.07 - r * 0.12), k = ss(0.06, 0.62, p) * (1 - ss(0.86, 0.98, p)), f = k * 6, a = min(5, floor(f)); E(c, x, y + 124, 110, 13, al('#000000', 0.5)); put(c, BL[a], x, y, 0, 0.92); c.globalAlpha = f - a; put(c, BL[a + 1], x, y, 0, 0.92); c.globalAlpha = 1; });
  N(16, (i) => { const d = rn(1, i + 30)[0], u = fr(d.a + t), x = 200 + d.b * 1000, y = 480 + (i % 2) * 400 - u * 290; P(c, N(12, (k) => [x + 16 * sin(k * 0.7 + u * 8 + i), y - k * 9]), null, al('#f3e9dd', 0.3 * sin(PI * u)), 10, true); });
  // ulas terbuka di kanan
  at(c, 1610, 840, 0, 1.5, () => { E(c, 10, 74, 150, 22, al(CK, 0.5)); const sh0 = 0.5 + 0.5 * wave(t, 1); [[-70, 20, -0.5], [20, 26, 0.2], [84, 30, 0.9]].forEach(([x, y, a], i) => at(c, x, y, a, 1, () => { M(c, [[-8, -66], [30, -40], [44, 10], [20, 46], [-26, 42], [-38, 0], [-26, -42]], LG(c, -40, -40, 40, 40, '#5a4a46', '#15100f'), CK, 4); M(c, [[-20, -36], [-4, -50], [0, -30], [-18, 4]], al('#ffb07a', 0.35 + 0.4 * sh0)); N(8, (k) => L(c, 8 + k * 3, -30 + k * 7, 26, -16 + k * 7, al('#000000', 0.5), 2)); })); });
};
const FG = (c) => { c.drawImage(texn(), 0, 0, W, H); };
export const G0838BlackGarlic = () => <Scene bg={BG} d={DRAW} fg={FG} />;
