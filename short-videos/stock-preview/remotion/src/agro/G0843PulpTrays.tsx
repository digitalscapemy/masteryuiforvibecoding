// @ts-nocheck
import React from 'react';
import {W, H, TAU} from '../lib';
import {Scene, PI, sin, floor, fr, lp, ss, mix, sh, al, LG, pt, P, C, E, R, L, at, clip, N, Sp, put, rn, band, fill} from './G0801CaneRollers';

/* dulang telur pulpa: dram acuan, kepingan, timbunan */
const BG = (c) => { fill(c, LG(c, 0, 0, W, H, '#ffe9da', '#f9d2bd', '#f0b99f')); R(c, 0, 880, W, 200, LG(c, 0, 880, 0, H, '#e6a88c', '#c98468')); N(260, (i) => { const r = rn(1, i)[0]; C(c, r.a * W, r.b * 880, 2 + r.c * 3, al('#ffffff', 0.25)); }); };
const cup = (c, x, y, s, k) => { E(c, x, y + 8 * s, 46 * s, 20 * s, sh(k, -0.22)); E(c, x, y, 44 * s, 18 * s, sh(k, -0.4)); E(c, x + 4 * s, y + 5 * s, 36 * s, 12 * s, sh(k, -0.15)); c.beginPath(); c.ellipse(x, y, 45 * s, 19 * s, 0, PI * 0.95, PI * 1.95); pt(c, null, sh(k, 0.35), 4 * s); };
const tray = (c, x, y, s, k, dz = 0) => at(c, x, y, 0, s, () => { const q = (u, v) => [(u - v) * 1.0, (u + v) * 0.42]; const a = [q(-190, -150), q(190, -150), q(190, 150), q(-190, 150)]; P(c, [a[3], a[2], [a[2][0], a[2][1] + 30], [a[3][0], a[3][1] + 30]], sh(k, -0.16)); P(c, [a[1], a[2], [a[2][0], a[2][1] + 30], [a[1][0], a[1][1] + 30]], sh(k, -0.3)); N(5, (i) => { const u = lp(-170, 170, (i + 0.5) / 5), p = q(u, 150); C(c, p[0], p[1] + 30, 20, sh(k, -0.16)); }); N(4, (i) => { const u = lp(-130, 130, (i + 0.5) / 4), p = q(190, u); C(c, p[0], p[1] + 30, 20, sh(k, -0.3)); }); P(c, a, k, sh(k, 0.3), 4); N(4, (v) => N(5, (u) => { const p = q(-150 + u * 75, -112 + v * 75); cup(c, p[0], p[1], 0.94, k); })); N(4, (v) => N(3, (u) => { const p = q(-112 + u * 112, -75 + v * 50); })); });
const KS = ['#b9c0b0', '#a9b2a4', '#c6cabb', '#b2b9ab'];
const SP3 = KS.map((k) => Sp(760, 420, (c) => tray(c, 0, 0, 1, k)));
const DRAW = (c, t) => {
  const CXX = 470, CYY = 560, R0 = 250, seg = 8, a0 = t * TAU;
  // tangki pulpa
  P(c, [[120, 690], [820, 690], [780, 940], [160, 940]], LG(c, 120, 0, 820, 0, '#8fa08c', '#b9c7b2', '#6f806c'));
  // dram
  E(c, CXX + 30, 900, 360, 30, al('#8a4a30', 0.25)); C(c, CXX, CYY, R0, LG(c, CXX - R0, CYY - R0, CXX + R0, CYY + R0, '#f6faf2', '#a8b6a4', '#5c6c5a')); at(c, CXX, CYY, a0, 1, () => { N(seg, (i) => at(c, 0, 0, (i / seg) * TAU, 1, () => { N(3, (j) => { c.beginPath(); c.arc(R0 - 8, (j - 1) * 50, 24, -PI / 2, PI / 2); pt(c, '#8a9a86'); }); const th = fr((i / seg * TAU + a0 - PI * 0.5) / TAU), cov = ss(0.02, 0.2, th) * (1 - ss(0.6, 0.66, th)); if (cov > 0.02) { c.beginPath(); c.moveTo(R0 - 10, -84); N(3, (j) => { c.lineTo(R0 + 8 * cov, (j - 1) * 50 - 25); c.arc(R0 - 4, (j - 1) * 50, 24 + 14 * cov, -PI / 2, PI / 2); }); c.lineTo(R0 - 10, 84); pt(c, mix('#8f9c94', '#c6cabb', th * 2)); } R(c, 40, -5, 130, 10, al('#4a5a48', 0.5), 5); })); C(c, 0, 0, R0 - 76, null, al('#4a5a48', 0.35), 8); C(c, 0, 0, 52, '#ff9a6a'); C(c, 0, 0, 24, '#8a4a30'); });
  clip(c, (c) => { c.moveTo(136, 720); c.lineTo(808, 720); c.lineTo(780, 940); c.lineTo(160, 940); }, () => { band(c, (x) => 738 + 7 * sin(TAU * (x / 168 - 3 * t)) + 4 * sin(TAU * (x / 112 + 2 * t)), al('#aebbb2', 0.93), 950, 8, 120, 830); N(40, (i) => { const r = rn(1, i + 7)[0], u = fr(r.a + t); L(c, 130 + u * 690, 770 + r.b * 150, 150 + u * 690, 764 + r.b * 150 + r.c * 12, al('#eef3ea', 0.6 * sin(PI * u)), 4); }); }); P(c, [[120, 690], [820, 690], [780, 940], [160, 940]], null, '#4a5a48', 8);
  // lengan pindah: dulang terbang dari dram ke timbunan, 4 setiap gelung
  const s = t * 4, n = floor(s), u = s - n, X1 = 1400, bs = 860; const H1 = 46;
  E(c, X1, 940, 430, 60, al('#8a4a30', 0.3)); for (let i = 7; i >= 1; i--) { const y = bs - (7 - i) * H1 + 0; } const sink = ss(0.72, 1, u) * H1; clip(c, (c) => c.rect(0, 0, W, 1000), () => { for (let i = 8; i >= 0; i--) { const y = 560 + i * H1 + sink; if (y < 980) put(c, SP3[((n - i) % 4 + 4) % 4], X1, y, 0, 0.98); } });
  const v = ss(0.02, 0.7, u), px = lp(CXX + 150, X1, v), py = lp(330, 560 - H1, v) - 200 * sin(PI * v) * (1 - v * 0.3) + sink; put(c, SP3[(n + 1) % 4], px, py, (1 - v) * -0.5, lp(0.5, 0.98, v) * ss(0, 0.07, u)); { const bk = ss(0.74, 0.99, u), hx = lp(px, CXX + 150, bk), hy = lp(py - 30, 300, bk) - 120 * sin(PI * bk); c.translate(hx - px, 0); L(c, px, 0, px, hy - 30, '#ff9a6a', 22); R(c, px - 90, hy - 46, 180, 26, '#8a4a30', 12); [-70, 0, 70].forEach((q) => R(c, px + q - 13, hy - 24, 26, 26, '#ff9a6a', 8)); c.translate(px - hx, 0); }
};
const FG = (c) => { P(c, [[1000, 1000], [1400, 1000], [1800, 1000], [1800, H], [1000, H]], '#a8644a'); R(c, 1000, 992, 800, 18, '#ffe0cc', 6); };
export const G0843PulpTrays = () => <Scene bg={BG} d={DRAW} fg={FG} />;
