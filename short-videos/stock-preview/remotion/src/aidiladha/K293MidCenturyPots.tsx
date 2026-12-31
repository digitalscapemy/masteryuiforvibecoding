import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, mod1, seg} from '../ramadan/M201CompassConstruct';
import {at, E, P, Pg, R, Scene} from './K201ParcelFold';

/** Kertas dinding 60-an: periuk pelbagai bentuk membuka penutup bergilir, bintang atom dan bumerang berpusing. */
const OR = '#e2711d', OL = '#6f7b2c', MU = '#e5ae2b', CR = '#f6ecd2', BR = '#4a2a16', TL = '#2f7d78', CO = [OR, OL, MU, TL], X = (i: number, j: number) => 192 + i * 384 - (j % 2) * 192, Y = (j: number) => 250 + j * 360;
const st = (g: Ctx) => { g.fillStyle = CR; g.fillRect(0, 0, W, H); for (let j = -1; j < 4; j++) for (let i = -1; i < 7; i++) at(g, X(i, j), Y(j) - 20, () => P(g, 'M0 -172C110 -172 176 -110 176 0C176 110 110 172 0 172C-110 172 -176 110 -176 0C-176 -110 -110 -172 0 -172Z', ['#f0d9a2', '#e9dfb8', '#f3c892', '#d9e0c4'][(i * 3 + j * 2 + 8) % 4])); };
const body = (g: Ctx, k: number, a: string, b: string) => {
  if (k === 0) { P(g, 'M-104 -10H104V46C104 78 84 92 54 92H-54C-84 92 -104 78 -104 46Z', a); R(g, -138, 8, 42, 18, 9, BR); R(g, 96, 8, 42, 18, 9, BR); for (let i = 0; i < 5; i++) Pg(g, [[-72 + i * 36, 18], [-58 + i * 36, 42], [-72 + i * 36, 66], [-86 + i * 36, 42]], i % 2 ? CR : b); }
  else if (k === 1) { P(g, 'M-92 -10H92C112 34 86 78 40 78H-40C-86 78 -112 34 -92 -10Z', a); for (const s of [-1, 1]) P(g, `M${s * 34} 74L${s * 60} 112`, null, BR, 11); P(g, 'M-104 8C-150 4 -150 50 -96 46', null, BR, 13); P(g, 'M104 8C150 4 150 50 96 46', null, BR, 13); P(g, 'M-96 26H96', null, b, 15); P(g, 'M-90 48H90', null, CR, 7); }
  else if (k === 2) { R(g, -72, -10, 144, 104, 12, a); P(g, 'M72 12H168', null, BR, 20); for (let i = 0; i < 4; i++) { R(g, -56 + i * 30, 12, 18, 62, 9, i % 2 ? b : CR); } }
  else { P(g, 'M-86 -10H86L104 92H-104Z', a); P(g, 'M-90 10C-146 -10 -150 70 -100 62', null, BR, 13); P(g, 'M88 26L148 -14', null, a, 24); for (let i = 0; i < 3; i++) at(g, -48 + i * 48, 44, () => { for (let q = 0; q < 4; q++) P(g, 'M-20 0H20', null, q % 2 ? b : CR, 5, true); E(g, 0, 0, 13, 13, i % 2 ? b : CR); }); } };
const LW = [112, 100, 80, 92];
const dr = (g: Ctx, t: number) => {
  for (let j = -1; j < 4; j++) for (let i = -1; i < 7; i++) { const s = (i * 7 + j * 3 + 21) % 4, x = X(i, j) + 192, y = Y(j) - 180; at(g, x, y, () => { for (let q = 0; q < 12; q++) at(g, 0, 0, () => { const l = q % 3 === 0 ? 58 : 36; P(g, `M0 -10V${-l}`, null, BR, 4); E(g, 0, -l, q % 3 ? 5 : 9, q % 3 ? 5 : 9, CO[(s + (q % 3)) % 4]); }, (q * TAU) / 12); E(g, 0, 0, 13, 13, CO[s]); }, (t * TAU) / 4 * (s % 2 ? 1 : -1)); }
  for (let j = -1; j < 4; j++) for (let i = -1; i < 7; i++) { const k = (i + j * 2 + 9) % 4, c = CO[(i * 3 + j + 8) % 4], b = CO[(i * 3 + j + 9) % 4], u = mod1(t * 2 - ((i + j * 1.5 + 12) % 5) / 5), op = seg(u, 0, 0.16) - seg(u, 0.44, 0.6), lw = LW[k]; at(g, X(i, j), Y(j), () => { // wap lingkar
    if (op > 0.01) for (const e of [-1, 0, 1]) { const x = e * 40, h = 96 * op, y0 = -16; let d = `M${x} ${y0}`; for (let q = 1; q <= 14; q++) d += `L${x + 13 * Math.sin(q * 0.72 - t * TAU * 6 + e) * Math.min(1, q / 4)} ${y0 - (h * q) / 14}`; P(g, d, null, e ? '#fff9e6' : MU, 12 * op, false); }
    body(g, k, c, b); at(g, -lw * 0.0, -14 - 104 * op, () => { P(g, `M${-lw} 4C${-lw + 10} ${-52} ${lw - 10} ${-52} ${lw} 4Z`, b); R(g, -lw - 6, -4, lw * 2 + 12, 14, 7, BR); P(g, `M${-lw * 0.6} -20C${-lw * 0.3} -36 0 -38 ${lw * 0.2} -36`, null, 'rgba(255,255,255,0.4)', 6); E(g, 0, -48, 14, 14, k % 2 ? CR : OR, BR, 5); }, 0.2 * op * (i % 2 ? 1 : -1) + 0.03 * op * wave(t, 6)); }); }
};
export const K293MidCenturyPots: React.FC = () => <Scene st={st} dr={dr} ph={0.04} grain={0.12} />;
