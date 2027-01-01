import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, bike3, cam, Ctx, Cv, draw3, lerp, lg, mod, poly, P2, P3, rg, sh} from './kit1720';

/** Terowong gunung: gelang lampu natrium meluncur, empat basikal dengan lampu belakang merah. */
const R = 560, arc = (k: number, r = R): [number, number] => { const a = -0.28 + k * (Math.PI + 0.56); return [r * Math.cos(a), 150 + r * Math.sin(a)]; };
const draw = (c: Ctx, t: number) => {
  const cm = cam([0, 0, 170], Math.PI + 0.05 * wave(t, 1), 0.1, 900, 1000, 960, 600), F = 14, GAP = 520, mv = mod(t * 24) * GAP, g = (p: P3[]) => p.map((q) => cm(q).slice(0, 2) as P2);
  c.fillStyle = '#0b0603'; c.fillRect(0, 0, W, H); const X = (i: number) => -700 + i * GAP - mv;
  for (let i = F; i >= 0; i--) { const x0 = Math.max(X(i), -780), x1 = X(i + 1); if (x1 < -780) continue; const d = Math.min(1, (x0 + 700) / (F * GAP)), near = lerp(1, 0.16, d);
    for (let k = 0; k < 16; k++) { const a = arc(k / 16), b = arc((k + 1) / 16), l = near * (0.5 + 0.5 * Math.sin((Math.PI * (k + 0.5)) / 16)); poly(c, g([[x0, a[0], a[1]], [x1, a[0], a[1]], [x1, b[0], b[1]], [x0, b[0], b[1]]]), sh('#d9741e', -1 + 0.15 + l * 0.62), sh('#d9741e', -1 + 0.15 + l * 0.62), 1); }
    poly(c, g([[x0, -560, 0], [x1, -560, 0], [x1, 560, 0], [x0, 560, 0]]), sh('#7a4a2a', -0.75 + near * 0.35)); for (const y of [-470, 470]) poly(c, g([[x0, y - 7, 1], [x1, y - 7, 1], [x1, y + 7, 1], [x0, y + 7, 1]]), al('#ffd9a0', near * 0.8)); poly(c, g([[x0 + 100, -6, 1], [x0 + 320, -6, 1], [x0 + 320, 6, 1], [x0 + 100, 6, 1]]), al('#ffd9a0', near * 0.7));
    // rusuk dan lampu
    const rib = arr(25, (k) => { const [y, z] = arc(k / 24, R - 6); return [x1, y, z] as P3; }); poly(c, g(rib), undefined, sh('#3b1e0c', near * 0.12), Math.max(2, 34 * cm([x1, 0, 600])[2]), false);
    for (const s of [-1, 1]) { const y = s * 190, z = 660, q = g([[x1 - 200, y - 16, z], [x1 - 20, y - 16, z], [x1 - 20, y + 16, z], [x1 - 200, y + 16, z]]); poly(c, q, '#fff0cf'); const m = cm([x1 - 110, y, z]), r = 220 * m[2]; if (r < 900) { c.fillStyle = rg(c, m[0], m[1], r, [[0, al('#ffc061', 0.55)], [1, '#ff9a2a00']]); c.fillRect(m[0] - r, m[1] - r, 2 * r, 2 * r); } }
  }
  const e = cm([F * GAP - 700, 0, 260]); c.fillStyle = rg(c, e[0], e[1], 190, [[0, '#fff6dd'], [0.22, '#ffd48acc'], [1, '#ff9a3a00']]); c.fillRect(e[0] - 190, e[1] - 190, 380, 380);
  const bs = [[1750, 150, '#f5f1e6'], [1150, -190, '#4aa3df'], [620, 130, '#e8553a'], [120, -150, '#f0c33c']] as const;
  bs.forEach(([x, y, f], i) => { const xx = x + 110 * wave(t, 1, i * 0.27), yy = y + 60 * wave(t, 1, i * 0.4 + 0.1); poly(c, g([[xx - 240, yy - 30, 1], [xx + 260, yy - 30, 1], [xx + 260, yy + 30, 1], [xx - 240, yy + 30, 1]]), '#00000088'); draw3(c, bike3({x: xx, y: yy, s: 1.3, lean: 0.05 * wave(t, 1, i * 0.4 + 0.35), a: t * 360 * 18, k: t * 360 * 7 + i * 80, c: {f, rim: '#6b4a30', sp: '#e8c9a0', metal: '#c9a27a'}, n: 10}), cm, {hi: 0.45}); const q = cm([xx - 90, yy, 320]), r = 120 * q[2], k = 0.55 + 0.45 * (wave(t, 10, i * 0.25) > 0 ? 1 : 0); c.fillStyle = rg(c, q[0], q[1], r, [[0, '#ffdcd6'], [0.1, al('#ff2a1c', k)], [1, '#ff1a0a00']]); c.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); });
  c.fillStyle = lg(c, 0, 0, W, 0, [[0, '#00000099'], [0.25, '#00000000'], [0.75, '#00000000'], [1, '#00000099']]); c.fillRect(0, 0, W, H);
};
export const P0810TunnelPass: React.FC = () => <Cv draw={draw} />;
