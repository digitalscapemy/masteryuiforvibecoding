// @ts-nocheck
import React from 'react';
import {W, H, TAU, pulse, mulberry32} from '../lib';
import {Scene, PI, sin, cos, max, sqrt, fr, cl, lp, ss, al, RG, pt, P, C, E, N, Sp, put, fill, cyl} from './G0801CaneRollers';

/* oren jatuh ke dalam jaring elastik */
const NV = '#122a5c', CX = 1240, OR = Sp(240, 240, (c) => { C(c, 0, 0, 94, RG(c, -30, -34, 150, '#ffd27a', '#ff9a1e', '#f0720a', '#b84a06')); const r = mulberry32(4); N(150, () => { const a = r() * TAU, q = sqrt(r()) * 88; C(c, cos(a) * q, sin(a) * q, 2.2, al(r() > 0.5 ? '#c95a08' : '#ffe0a0', 0.5)); }); P(c, N(10, (i) => [cos(i * 0.628) * (i % 2 ? 7 : 16) + 20, sin(i * 0.628) * (i % 2 ? 7 : 16) - 46]), '#3f7a2c'); E(c, -36, -44, 24, 13, al('#ffffff', 0.55), null, 0, -0.7); });
const ROW = []; for (let j = 0; j < 7; j++) for (let i = 0; i < (j % 2 ? 2 : 3); i++) ROW.push({x: (i - (j % 2 ? 0.5 : 1)) * 158, y: -j * 134, j, i});
const BG = (c) => { fill(c, RG(c, CX, 480, 1300, '#2a5aa8', '#163a7c', NV)); for (let y = -40; y < H + 60; y += 62) for (let x = ((y / 62) % 2) * 54 - 60; x < W + 60; x += 108) { P(c, [[x, y], [x + 54, y + 31], [x, y + 62], [x - 54, y + 31]], null, al('#5a8ad8', 0.16), 5); } };
const DRAW = (c, t) => {
  const s = t * 2 + 0.5, u = fr(s); // dua beg setiap gelung
  const bagx = (k) => k; const tot = ROW.length; const wid = (y, filled) => { const top = filled, e = ss(top - 90, top + 60, y); return lp(118, 258, e) * (y > 905 ? sqrt(max(0, 1 - ((y - 905) / 90) ** 2)) : 1); };
  const body = (dy, prog, closed) => { const pos = ROW.map((o, i) => { const st = i / tot * 0.66, v = cl((prog - st) / 0.16), y1 = 890 + o.y + dy, y = lp(-140, y1, v * v), b = pulse(prog, st + 0.16, 0.03) * 14; return {x: CX + o.x * ss(0.3, 0.95, v), y: y + b, v, o, i}; }); const top = lp(1010, 30, cl(prog / 0.84)) + dy;
    const W1 = (y) => wid(y - dy, top - dy); const lines = (k, w, lo, hi, front) => { for (let m = 0; m < 9; m++) [1, -1].forEach((d) => { c.beginPath(); let on = false; for (let y = lo; y <= 985 + dy; y += 12) { const ph = (m / 9) * TAU + d * (y - dy) / 118, x = CX + cos(ph) * W1(y); const vis = front ? sin(ph) >= -0.02 : sin(ph) < 0.02; if (vis) { on ? c.lineTo(x, y) : c.moveTo(x, y); on = true; } else on = false; } pt(c, null, k, w); }); };
    lines('#9c2f14', 7, closed ? max(150, top - 190) : 150, 0, false); pos.forEach((p) => { if (p.v > 0) { E(c, p.x + 8, p.y + 12, 92, 92, al('#4a1a04', 0.3)); put(c, OR, p.x, p.y, p.i * 1.3 + (1 - p.v) * 4, 1); } }); lines('#c23c1a', 10, 150, 0, true); lines('#ff8a5a', 4.5, 150, 0, true); };
  const dp = ss(0.76, 0.98, u); if (dp > 0) body(0, 0, false); body(dp * 1150, cl(u / 0.72) * 0.84, false);
  // tiub acuan
  E(c, CX, 168, 146, 32, '#0c1c40'); cyl(c, CX - 140, -20, 280, 190, '#aebfd8'); E(c, CX, 168, 140, 28, '#e6eefa'); E(c, CX, 168, 112, 20, '#1c3668'); N(5, (i) => { const y = 24 + i * 30 + fr(t * 2) * 0; c.beginPath(); c.ellipse(CX, y, 146, 26, 0, 0.1, PI - 0.1); pt(c, null, '#ff8a5a', 7); });
};
const FG = (c) => { };
export const G0842OrangeNetting = () => <Scene bg={BG} d={DRAW} fg={FG} />;
