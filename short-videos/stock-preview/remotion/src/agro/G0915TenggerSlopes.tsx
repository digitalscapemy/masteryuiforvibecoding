// @ts-nocheck
import React from 'react';
import {W, pulse, wave} from '../lib';
import {Scene, sin, abs, min, fr, lp, mix, sh, al, LG, RG, pt, P, M, C, R, L, at, grain, N, rn, fill, hatch} from './G0801CaneRollers';

/* poster berarsir: petak sayur curam di gunung berapi */
const ASH = '#4a4658', EM = ['#1f9a5a', '#57bf5a', '#a8d94a', '#14774a', '#8fce3c'], CRM = '#f7ead0';
const BG = (c) => { fill(c, LG(c, 0, 0, 0, 700, '#ff9a6a', '#ffc98a', CRM)); hatch(c, (c) => c.rect(0, 0, W, 560), -0.1, 22, al('#ffffff', 0.16), 8, [0, 0, W, 600]); // kawah
  const v = [[900, 620], [1120, 380], [1200, 300], [1290, 318], [1370, 296], [1440, 380], [1700, 620]]; P(c, v, ASH); P(c, [[1290, 318], [1370, 296], [1440, 380], [1700, 620], [1330, 620], [1350, 460]], sh(ASH, -0.3)); N(12, (i) => { const x = 960 + i * 62; c.beginPath(); c.moveTo(lp(1210, 1380, i / 11), 320); c.quadraticCurveTo(lp(1150, 1470, i / 11), 460, x, 620); pt(c, null, al('#8a8298', 0.5), 7); }); M(c, [[300, 620], [520, 420], [640, 380], [760, 430], [980, 620]], '#6b6480'); };
const RID = [[-120, 560, 760, 1180, 0], [420, 700, 1300, 1260, 1], [1040, 560, 2040, 1200, 2]];
const DRAW = (c, t) => {
  // asap kawah
  N(13, (i) => { const u = fr(i / 13 + t), x = 1290 + 90 * u + 46 * sin(u * 7 + i * 2), y = 310 - u * 300, q = 34 + u * 92; C(c, x + 7, y + 8, q, al(ASH, 0.35 * (1 - u))); C(c, x, y, q, mix('#ffffff', '#ffdcb4', u), null); }); N(13, (i) => { const u = fr(i / 13 + t), x = 1290 + 90 * u + 46 * sin(u * 7 + i * 2), y = 310 - u * 300, q = 34 + u * 92; c.beginPath(); c.arc(x - q * 0.1, y - q * 0.1, q * 0.72, 3, 4.9); pt(c, null, al(ASH, 0.3 * (1 - u)), 5); });
  RID.forEach(([x0, yT, x1, yB, n]) => { const mid = (x0 + x1) / 2, top = (u) => [lp(x0, x1, u), yT + 420 * abs(u - 0.5) ** 1.15 + 12 * sin(u * 23 + n)], bot = (u) => [lp(x0 - 120, x1 + 120, u), yB]; const cols = 13, rows = 7; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const q = (a, b) => { const A = top(a), B = bot(a), k = b ** 0.9; return [lp(A[0], B[0], k), lp(A[1], B[1], k)]; }; const ofs = (j % 2) * 0.5, a = (i + ofs) / cols, b = min(1, (i + 1 + ofs) / cols), p = [q(a, j / rows), q(b, j / rows), q(b, (j + 1) / rows), q(a, (j + 1) / rows)]; if (a >= 1) continue; const k = EM[(i * 3 + j * 2 + n) % 5], lit = a < 0.5 ? 0.06 : -0.24, g = 0.18 * pulse(t, fr(i / cols + j * 0.07 + n * 0.2), 0.12); P(c, p, sh(k, lit + g), sh('#14553a', lit), 3.5); const m = 7; N(m, (w) => { const u = (w + 0.5) / m; if ((i + j + n) % 3 === 2) { N(5, (z) => { const P1 = [lp(lp(p[0][0], p[1][0], u), lp(p[3][0], p[2][0], u), (z + 0.5) / 5), lp(lp(p[0][1], p[1][1], u), lp(p[3][1], p[2][1], u), (z + 0.5) / 5)]; C(c, P1[0] + 1.5 * wave(t, 3, w * 0.1 + z * 0.1), P1[1], 5.5, sh(k, 0.4 + lit)); }); } else L(c, lp(p[0][0], p[1][0], u), lp(p[0][1], p[1][1], u), lp(p[3][0], p[2][0], u), lp(p[3][1], p[2][1], u), sh(k, (w % 2 ? 0.34 : -0.3) + lit * 0.5), 4); }); } M(c, N(30, (i) => top(i / 29)), null, CRM, 7, true); if (n === 1) { const h = top(0.5); at(c, h[0] - 90, h[1] + 26, 0, 1, () => N(4, (i) => { R(c, i * 50, -34, 42, 36, '#fff6e6', 2, ASH, 4); P(c, [[i * 50 - 7, -32], [i * 50 + 21, -60], [i * 50 + 49, -32]], ['#e0453a', '#3f8fb0', '#e0453a', '#f2a93c'][i], ASH, 4); })); } });
  // kabus melimpah atas rabung
  rn(16, 7).forEach((d) => { const u = fr(d.a + t), x = -500 + u * (W + 1000), y = 600 + 90 * sin(u * 8 + d.b * 6) + d.c * 120, rx = 190 + d.d * 190; c.save(); c.translate(x, y); c.scale(1, 0.24); C(c, 0, 0, rx, RG(c, 0, 0, rx, al('#fff7ea', 0.85), al('#fff7ea', 0.5), al('#fff7ea', 0))); c.restore(); });
};
const FG = (c) => grain(c, 0.2, 8);
export const G0915TenggerSlopes = () => <Scene bg={BG} d={DRAW} fg={FG} />;
