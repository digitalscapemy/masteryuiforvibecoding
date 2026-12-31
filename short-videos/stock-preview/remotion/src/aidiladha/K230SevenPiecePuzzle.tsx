import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, seg} from '../ramadan/M201CompassConstruct';
import {at, E, lin, P, Pg, R, rad, Scene, shadow} from './K201ParcelFold';

/** Puzzle kayu berbentuk lembu, tujuh bahagian: setiap keping terangkat, melayang keluar dan masuk semula. */
const COW = 'M250 330C214 336 196 380 200 440C204 520 190 600 176 660L212 668C232 610 240 540 246 500C250 560 268 596 300 612L292 800H380L396 640C500 668 640 668 730 640L748 800H836L842 600C880 560 900 510 910 460L980 452C1030 446 1052 410 1040 380C1056 348 1050 300 1020 276C1040 256 1040 226 1020 200C1014 228 998 242 972 246C940 236 906 238 884 250C856 246 838 232 830 204C812 232 816 262 838 282C820 296 806 312 790 326C620 346 420 330 250 330Z';
const REG: P2[][] = [[[100, 200], [420, 200], [400, 440], [100, 470]], [[100, 470], [400, 440], [440, 900], [100, 900]], [[420, 200], [610, 200], [600, 470], [400, 440]], [[400, 440], [600, 470], [600, 900], [440, 900]], [[610, 200], [806, 200], [826, 480], [600, 470]], [[600, 470], [826, 480], [900, 900], [600, 900]], [[806, 100], [1200, 100], [1200, 700], [840, 620], [826, 480]]];
const COL = ['#e4574a', '#f0b13c', '#3f9d8c', '#f3e3c3', '#3d6fae', '#ec8a4b', '#7fae4f'], DIR: P2[] = [[-120, -90], [-120, 90], [-20, -130], [-20, 130], [40, -130], [40, 130], [50, -70]];
const clipS = new Map<number, Path2D>(); const OX = 760, OY = 40;
const st = (g: Ctx) => {
  const r = mulberry32(17); for (let i = 0; i < 7; i++) { const y = i * 160; g.fillStyle = lin(g, 0, y, 0, y + 158, ['#c79a68', '#bd8d5a', '#d0a674'][i % 3], ['#b98a58', '#ad7d4c', '#c19563'][i % 3]); g.fillRect(0, y, W, 158); g.fillStyle = 'rgba(70,36,10,0.55)'; g.fillRect(0, y + 157, W, 4); for (let k = 0; k < 30; k++) { const v = y + r() * 154, x = r() * W, l = 300 + r() * 700; P(g, `M${x} ${v}C${x + l * 0.3} ${v + r() * 16 - 8} ${x + l * 0.6} ${v - r() * 16 + 8} ${x + l} ${v}`, null, `rgba(90,48,16,${0.06 + r() * 0.12})`, 1 + r() * 3); } }
  g.fillStyle = rad(g, 700, 300, 1450, 'rgba(255,244,214,0.35)', 'rgba(50,20,0,0.42)'); g.fillRect(0, 0, W, H);
  // papan dulang dengan lekuk
  shadow(g, OX + 640, 560, 660, 520, 0.5); R(g, OX + 60, 96, 1080, 900, 46, lin(g, OX, 96, OX + 1100, 996, '#f0d5a4', '#dcb67c', '#c39757')); R(g, OX + 66, 100, 1068, 888, 42, null, 'rgba(255,248,225,0.6)', 5); for (let k = 0; k < 40; k++) { const v = 110 + r() * 870; P(g, `M${OX + 76} ${v}C${OX + 400} ${v + r() * 40 - 20} ${OX + 800} ${v - r() * 40 + 20} ${OX + 1124} ${v + 6}`, null, `rgba(140,86,30,${0.06 + r() * 0.12})`, 1 + r() * 2.5); }
  at(g, OX, OY, () => { g.save(); g.translate(-3, -4); P(g, COW, '#8a5c2c'); g.restore(); P(g, COW, '#a97840'); g.save(); g.clip(new Path2D(COW)); g.translate(9, 13); g.strokeStyle = 'rgba(70,36,8,0.5)'; g.lineWidth = 26; g.stroke(new Path2D(COW)); g.restore(); for (const q of REG) Pg(g, q, null, null); g.save(); g.clip(new Path2D(COW)); for (const q of REG) Pg(g, q, null, 'rgba(80,42,12,0.35)', 3); g.restore(); });
};
const piece = (g: Ctx, i: number, k: number, t: number) => {
  const [dx, dy] = DIR[i], x = dx * k, y = dy * k * 0.62 - 26 * k, reg = clipS.get(i) ?? (() => { const p = new Path2D(); REG[i].forEach(([a, b], j) => (j ? p.lineTo(a, b) : p.moveTo(a, b))); p.closePath(); clipS.set(i, p); return p; })(), cow = new Path2D(COW), cx = REG[i].reduce((a, b) => a + b[0], 0) / REG[i].length, cy = REG[i].reduce((a, b) => a + b[1], 0) / REG[i].length, rot = (i % 2 ? 1 : -1) * 0.09 * k;
  const put = (ox: number, oy: number, fn: () => void) => { g.save(); g.translate(OX + cx + ox, OY + cy + oy); g.rotate(rot); g.scale(1 + 0.07 * k, 1 + 0.07 * k); g.translate(-cx, -cy); g.clip(reg); g.clip(cow); fn(); g.restore(); };
  if (k > 0.01) for (let q = 0; q < 4; q++) put(x + (10 + q * 5) * k, y + (30 + q * 9) * k, () => { g.fillStyle = 'rgba(50,22,4,0.12)'; g.fillRect(0, 0, 1300, 1000); }); for (let q = 7; q > 0; q--) put(x + q * 0.6, y + q * 1.5 - 5, () => { g.fillStyle = q > 1 ? 'rgba(90,50,20,1)' : 'rgba(150,96,44,1)'; g.fillRect(0, 0, 1300, 1000); });
  put(x, y - 5, () => { g.fillStyle = COL[i]; g.fillRect(0, 0, 1300, 1000); const r = mulberry32(i + 3); g.strokeStyle = 'rgba(60,30,10,0.13)'; for (let q = 0; q < 34; q++) { const v = 150 + q * 22 + r() * 10; g.lineWidth = 1.5 + r() * 2.5; g.beginPath(); g.moveTo(100, v); g.bezierCurveTo(400, v + 22 * Math.sin(q), 800, v - 22 * Math.sin(q * 1.3), 1200, v); g.stroke(); } g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 9; g.save(); g.translate(3, 4); g.stroke(cow); g.stroke(reg); g.restore(); g.strokeStyle = 'rgba(50,22,4,0.4)'; g.lineWidth = 6; g.save(); g.translate(-1, -1); g.stroke(reg); g.stroke(cow); g.restore();
    if (i === 6) { E(g, 958, 316, 15, 15, '#2b1a10'); E(g, 953, 311, 5, 5, '#fff'); P(g, 'M1012 408C1000 420 984 420 974 412', null, '#2b1a10', 6); } if (i === 1) E(g, 330, 540, 40, 52, 'rgba(255,255,255,0.45)'); if (i === 5) E(g, 700, 560, 56, 42, 'rgba(255,255,255,0.4)'); }); void t;
};
const dr = (g: Ctx, t: number) => {
  const ks = Array.from({length: 7}, (_, i) => seg(t, 0.04 + i * 0.05, 0.16 + i * 0.05) - seg(t, 0.56 + i * 0.05, 0.68 + i * 0.05)); [0, 1, 2, 3, 4, 5, 6].sort((a, b) => ks[a] - ks[b]).forEach((i) => piece(g, i, ks[i] + 0.05 * ks[i] * wave(t, 3, i / 7), t));
  for (const [x, y, c, p] of [[230, 860, '#e4574a', 0], [420, 930, '#3f9d8c', 0.3], [150, 240, '#f0b13c', 0.6]] as const) at(g, x + 6 * wave(t, 1, p), y, () => { shadow(g, 10, 16, 66, 62, 0.45); E(g, 0, 0, 52, 52, rad(g, -18, -20, 86, '#ffffff', c, '#5b2c14')); }, 0);
};
export const K230SevenPiecePuzzle: React.FC = () => <Scene st={st} dr={dr} grain={0.07} />;
