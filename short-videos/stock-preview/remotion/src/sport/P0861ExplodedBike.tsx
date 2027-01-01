import React from 'react';
import {H, W, wave} from '../lib';
import {bike3, cam, Ctx, Cv, draw3, lg, mod, P2, P3, poly, rg, Seg, sm, win} from './kit1720';

/** Basikal jalan raya berpecah mengikut komponen kemudian bercantum semula, studio kelabu. */
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, 0, H, [[0, '#d9dde2'], [0.62, '#eef0f2'], [0.64, '#dfe3e7'], [1, '#c3c9cf']]); c.fillRect(0, 0, W, H); c.fillStyle = rg(c, 960, 420, 900, [[0, '#ffffff'], [1, '#ffffff00']]); c.fillRect(0, 0, W, H);
  const u = mod(t + 0.42), k = win(u, 0.1, 0.36, 0.68, 0.92), cm = cam([25, 0, 150], 1.15 + 0.16 * wave(t, 1), 0.16, 1500, 2150, 940, 590), cr = '#d7263d';
  const s = bike3({a: t * 360, k: 30, n: 16, c: {f: cr, f2: '#22262c', rim: '#4a515b', sp: '#8a939d', seat: '#22262c', bar: '#22262c', metal: '#9aa3ad'}});
  // kumpulan komponen ikut kedudukan asal segmen (x ke depan, z ke atas)
  const mid = (g: Seg): P3 => { const n = g.p.length; return [0, 1, 2].map((i) => g.p.reduce((a, p) => a + p[i], 0) / n) as P3; };
  const grp = s.map((g, i): P3 => { const [x, y, z] = mid(g), NW = 8 + 16 + 1; if (i < NW) return [-230, 0, -4]; if (i < NW * 2) return [250, 0, -4]; const col = g.c; if (col === '#9aa3ad' || col === '#59616b' || (Math.abs(x) < 70 && z < 140 && col !== cr)) return [-20, y < 0 ? -190 : 190, -60]; if (z > 250 && x < 0) return [-40, 0, 150]; if (col === '#22262c' && x < 20) return [-40, 0, 110]; if (col === '#22262c' && z < 215) return [150, 0, -50]; if (col === '#22262c') return [110, 0, 150]; return [0, 0, 30]; });
  const order = (v: P3) => (Math.abs(v[1]) > 100 ? 0.1 : v[2] > 90 ? 0.2 : 0), mv = s.map((g, i): Seg => { const d = grp[i], e = sm(0, 1, Math.min(1, Math.max(0, k * 1.2 - order(d)))); return {...g, p: g.p.map(([x, y, z]) => [x + d[0] * e, y + d[1] * e, z + d[2] * e + 6 * k * wave(t, 2, d[0] / 700)] as P3)}; });
  const sd = (x: number, r: number, o: number) => { const q = cm([x, 0, 0]); c.fillStyle = rg(c, q[0], q[1], r, [[0, `rgba(60,68,78,${o})`], [1, 'rgba(60,68,78,0)']]); c.save(); c.translate(0, q[1] * 0.82); c.scale(1, 0.18); c.fillRect(q[0] - r, q[1] - r, 2 * r, 2 * r); c.restore(); }; sd(-119 - 230 * k, 230, 0.5); sd(172 + 250 * k, 230, 0.5); sd(20, 320, 0.35);
  if (k > 0.02) { const ln = (a: P3, b: P3) => { const A = cm(a), B = cm(b); c.setLineDash([12, 10]); c.lineDashOffset = -t * 22 * 20; poly(c, [[A[0], A[1]], [B[0], B[1]]] as P2[], undefined, `rgba(215,38,61,${0.5 * k})`, 2.5, false); c.setLineDash([]); }; ln([-119, 0, 100], [-119 - 230 * k, 0, 96]); ln([172, 0, 100], [172 + 250 * k, 0, 96]); ln([-62, 0, 240], [-62 - 40 * k, 0, 284 + 130 * k]); ln([117, 0, 240], [140 + 110 * k, 0, 256 + 150 * k]); ln([0, -190 * k, 20], [0, 190 * k, 80]); }
  draw3(c, mv, cm, {hi: 0.45, min: 1});
};
export const P0861ExplodedBike: React.FC = () => <Cv draw={draw} />;
