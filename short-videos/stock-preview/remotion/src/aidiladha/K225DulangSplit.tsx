import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2, pol, seg} from '../ramadan/M201CompassConstruct';
import {at, clip, E, lin, P, Pg, R, rad, Scene, shadow} from './K201ParcelFold';

/** Hidang sedulang: nasi dibahagi empat, setiap bahagian meluncur ke pinggan jiran dan bercantum semula. */
const CX = 760, CY = 540, PL: P2[] = [[330, -290], [330, 290], [-330, 290], [-330, -290]];
const st = (g: Ctx) => {
  g.fillStyle = '#d8b878'; g.fillRect(0, 0, W, H); // tikar mengkuang
  for (let j = -1; j < 24; j++) for (let i = -1; i < 42; i++) { const x = i * 48, y = j * 48, o = (i + j) % 2, z = (Math.floor(i / 4) + Math.floor(j / 4)) % 2, c = o ? (z ? '#c2563c' : '#e6cb91') : z ? '#b04a34' : '#cfae6c'; g.fillStyle = o ? lin(g, x, y, x, y + 48, c, 'rgba(110,60,20,0.55)') : lin(g, x, y, x + 48, y, c, 'rgba(110,60,20,0.55)'); if (Math.abs(((i + j) % 12) - 6) < 2) g.fillStyle = o ? '#3d7d5c' : '#2f6a4c'; g.fillRect(x + 1, y + 1, 46, 46); g.fillStyle = 'rgba(255,240,200,0.16)'; for (let k = 0; k < 3; k++) o ? g.fillRect(x + 2, y + 8 + k * 14, 44, 3) : g.fillRect(x + 8 + k * 14, y + 2, 3, 44); }
  g.fillStyle = rad(g, 640, 400, 1350, 'rgba(255,246,215,0.35)', 'rgba(60,25,5,0.45)'); g.fillRect(0, 0, W, H);
};
const plate = (g: Ctx) => { shadow(g, 14, 20, 186, 184, 0.45); E(g, 0, 0, 162, 162, '#fffaf0'); E(g, 0, 0, 150, 150, null, '#2f7a5a', 6); for (let i = 0; i < 24; i++) { const [x, y] = pol(136, (i * TAU) / 24); E(g, x, y, 5, 5, i % 2 ? '#d9553f' : '#2f7a5a'); } E(g, 0, 0, 118, 118, rad(g, 24, 30, 160, '#ffffff', '#e2d8c2')); };
const RC = mulberry32(8), GR = Array.from({length: 1000}, () => { const a = RC() * TAU, d = Math.sqrt(RC()); return [Math.cos(a) * d * 243, Math.sin(a) * d * 243, RC() * 3.1, RC()]; });
const food = (g: Ctx, t: number) => {
  E(g, 0, 0, 246, 246, rad(g, -50, -60, 330, '#fff3cf', '#fbdf95', '#eebf62')); for (const [x, y, a, q] of GR) { g.save(); g.translate(x, y); g.rotate(a); E(g, 0, 0, 13, 4.4, q > 0.8 ? '#f5a02f' : q > 0.3 ? '#fffbea' : '#ffe39a', 'rgba(160,100,20,0.28)', 1); g.restore(); }
  for (let i = 0; i < 4; i++) at(g, 0, 0, () => { at(g, 112, 0, () => { P(g, 'M-62 -20C-48 -54 20 -58 52 -34C76 -14 66 28 32 40C-6 54 -54 44 -66 16C-70 4 -68 -8 -62 -20Z', rad(g, -14, -18, 90, '#b5673a', '#8a4526', '#57270f')); P(g, 'M-44 -18C-26 -36 14 -38 36 -24M-46 4C-20 -10 20 -10 44 4M-36 24C-14 16 14 16 30 24', null, 'rgba(255,196,130,0.4)', 6); P(g, 'M-60 6L-96 14', null, '#fff3df', 15); E(g, -100, 8, 11, 10, '#fff3df'); E(g, -98, 22, 11, 10, '#fff3df'); }, 0.4);
    for (const [a, d] of [[0.6, 178], [-0.62, 186], [0.2, 206]]) { const [x, y] = pol(d, a); E(g, x, y, 15, 15, '#d9402f'); E(g, x - 4, y - 5, 5, 4, 'rgba(255,255,255,0.6)'); } for (const [a, d] of [[-0.3, 200], [0.52, 120], [-0.58, 110]]) { const [x, y] = pol(d, a); at(g, x, y, () => { P(g, 'M0 0C-22 -8 -26 -28 0 -38C26 -28 22 -8 0 0Z', '#4f9a45', '#2d6a2e', 2); P(g, 'M0 0V-32', null, '#a9d98c', 2.4); }, a * 5); } }, TAU / 8 + (i * TAU) / 4 - TAU / 4);
};
const dr = (g: Ctx, t: number) => {
  const ks = [0, 1, 2, 3].map((i) => seg(t, 0.08 + i * 0.07, 0.28 + i * 0.07) - seg(t, 0.62 + i * 0.06, 0.82 + i * 0.06)), gap = seg(t, 0.01, 0.08) - seg(t, 0.93, 0.99);
  PL.forEach(([x, y]) => at(g, CX + x * 1.28, CY + y * 1.12, () => plate(g))); shadow(g, CX + 18, CY + 28, 340, 336, 0.5);
  E(g, CX, CY, 296, 296, lin(g, CX - 300, CY - 300, CX + 300, CY + 300, '#f6c08d', '#c97b48', '#8e4a27')); E(g, CX, CY, 284, 284, null, 'rgba(255,235,205,0.7)', 5); for (let i = 0; i < 36; i++) { const [x, y] = pol(272, (i * TAU) / 36); E(g, CX + x, CY + y, 6, 6, 'rgba(110,50,20,0.5)'); } E(g, CX, CY, 256, 256, rad(g, CX - 60, CY - 60, 380, '#e6a26c', '#b9693a')); for (let i = 0; i < 12; i++) at(g, CX, CY, () => P(g, 'M0 -40C34 -90 34 -150 0 -200C-34 -150 -34 -90 0 -40Z', null, 'rgba(110,50,20,0.3)', 4), (i * TAU) / 12);
  for (let i = 0; i < 4; i++) { const k = ks[i], a0 = -TAU / 4 + (i * TAU) / 4, m = a0 + TAU / 8, [gx, gy] = pol(9 * gap, m), sc = 1 - 0.3 * k, [bx, by] = pol(118 * sc * k * 1.0, m), x = CX + gx + PL[i][0] * 1.28 * k - bx, y = CY + gy + PL[i][1] * 1.12 * k - by, up = Math.sin(k * Math.PI); if (k > 0.01) shadow(g, x + bx + 26 * up + 8, y + by + 38 * up + 10, 120 * sc + 40, 110 * sc + 40, 0.36);
    at(g, x, y, () => { const w: P2[] = [[0, 0]]; for (let q = 0; q <= 20; q++) w.push(pol(252, a0 + (q / 20) * (TAU / 4))); at(g, 5, 9, () => Pg(g, w, '#e2ab4e')); clip(g, () => { w.forEach(([p, q], j) => (j ? g.lineTo(p, q) : g.moveTo(p, q))); }, () => food(g, t)); }, 0.12 * up * (i % 2 ? 1 : -1), sc * (1 + 0.1 * up)); }
  for (const [x, y, c] of [[1560, 250, '#7a3f1f'], [1640, 850, '#d9553f']] as const) at(g, x, y, () => { shadow(g, 12, 18, 104, 104, 0.45); E(g, 0, 0, 88, 88, '#fffaf0'); E(g, 0, 0, 72, 72, c); for (let i = 0; i < 3; i++) { const u = (t + i / 3) % 1; E(g, 0, 0, 66 * u, 66 * u, null, `rgba(255,235,200,${0.4 * (1 - u)})`, 4); } E(g, -20, -22, 20, 11, 'rgba(255,255,255,0.4)', null, 0, -0.6); });
};
export const K225DulangSplit: React.FC = () => <Scene st={st} dr={dr} grain={0.1} />;
