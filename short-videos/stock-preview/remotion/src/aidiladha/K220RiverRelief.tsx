import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, P2} from '../ramadan/M201CompassConstruct';
import {at, clip, E, lin, P, Pg, R, Scene} from './K201ParcelFold';

/** Gaya cetak kayu ukiyo-e: bot membawa bungkusan ke kampung air ketika senja. */
const INK = '#1c2b4a';
const st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, 0, 620, '#1f3f73', [0.16, '#3f6fa0'], [0.45, '#e9d9b6'], [0.75, '#f3b27a'], '#e2714f'); g.fillRect(0, 0, W, 640); const r = mulberry32(8);
  for (let y = 0; y < 640; y += 5) { g.fillStyle = `rgba(28,43,74,${0.02 + r() * 0.045})`; g.fillRect(0, y, W, 1.6); }
  E(g, 520, 400, 104, 104, '#d8432f'); g.fillStyle = '#2f5b7c'; g.fillRect(0, 636, W, 460);
  for (const [x, y, w] of [[250, 330, 460], [700, 250, 380], [1240, 330, 520], [60, 455, 300], [900, 420, 420]]) { P(g, `M${x} ${y}h${w}c26 0 26 22 0 22h${-w * 0.3}c-20 0 -20 18 0 18h${w * 0.12}c22 0 22 18 0 18h${-w * 0.7}c-24 0 -24 -20 0 -20h${w * 0.14}c18 0 18 -18 0 -18h${-w * 0.26}c-24 0 -24 -20 0 -20Z`, 'rgba(247,236,210,0.86)', INK, 2.4); }
  P(g, 'M0 640V560C140 520 250 470 340 480C460 490 520 560 660 590C860 620 1000 540 1160 500C1240 480 1300 420 1370 420C1450 420 1500 500 1620 520C1740 540 1840 500 1920 510V640Z', '#5b83a0', INK, 3); P(g, 'M1300 446C1330 424 1350 420 1370 420C1400 420 1430 440 1450 462C1420 452 1410 474 1390 456C1370 478 1350 452 1330 466Z', '#f7ecd2'); P(g, 'M0 640V600C260 560 420 620 700 622C1000 624 1300 590 1920 600V640Z', '#2f5b7c', INK, 3);
};
const hut = (g: Ctx, x: number, y: number, s: number, c: string, lit: number) => at(g, x, y, () => {
  for (const q of [-120, -50, 30, 110]) P(g, `M${q} 0V130`, null, INK, 10); for (const q of [-120, 30]) P(g, `M${q} 60L${q + 70} 10`, null, INK, 5); P(g, 'M-150 0H150V-16H-150Z', '#8a5a3a', INK, 4); P(g, 'M-126 -16V-116H118V-16Z', '#c99a62', INK, 4); for (let q = -110; q < 110; q += 18) P(g, `M${q} -112V-18`, null, 'rgba(28,43,74,0.35)', 2.4); P(g, 'M-40 -16V-92H24V-16Z', INK); P(g, 'M-34 -16V-86H18V-16Z', `rgba(255,${190 + 40 * lit},110,${0.75 + 0.25 * lit})`, null, 0, false); R(g, 52, -88, 44, 40, 2, `rgba(255,${190 + 40 * lit},110,${0.7 + 0.3 * lit})`, INK, 4);
  P(g, 'M-172 -104L-92 -222H86L168 -104C60 -118 -70 -118 -172 -104Z', c, INK, 5); for (let q = 0; q < 14; q++) P(g, `M${-88 + q * 13} -218L${-160 + q * 24.6} -112`, null, 'rgba(28,43,74,0.42)', 2.6); P(g, 'M-98 -222H92', null, INK, 11);
}, 0, s);
/** Barisan ombak: lengkung tertutup berkala. */
const sea = (g: Ctx, t: number, y: number, amp: number, L: number, k: number, c: string, foam: string, dir: number) => {
  const n = Math.ceil(W / L) + 2, off = (((t * k * dir) % 1) + 1) % 1; let d = `M${-L * 1.5} ${H + 20}V${y}`; const top: string[] = []; for (let i = -1; i < n; i++) { const x = (i - 0.5 + off) * L; d += `L${x} ${y}C${x + L * 0.3} ${y} ${x + L * 0.46} ${y - amp} ${x + L * 0.66} ${y - amp}C${x + L * 0.86} ${y - amp} ${x + L * 0.88} ${y - amp * 0.36} ${x + L * 0.76} ${y - amp * 0.3}C${x + L * 0.88} ${y - amp * 0.1} ${x + L * 0.95} ${y} ${x + L} ${y}`; }
  P(g, d + `L${W + L} ${H + 20}Z`, c, INK, 4, false); for (let i = -1; i < n; i++) { const x = (i - 0.5 + off) * L; P(g, `M${x + L * 0.42} ${y - amp * 0.72}C${x + L * 0.54} ${y - amp * 0.98} ${x + L * 0.82} ${y - amp * 0.98} ${x + L * 0.8} ${y - amp * 0.42}C${x + L * 0.75} ${y - amp * 0.7} ${x + L * 0.66} ${y - amp * 0.56} ${x + L * 0.66} ${y - amp * 0.76}C${x + L * 0.58} ${y - amp * 0.6} ${x + L * 0.52} ${y - amp * 0.76} ${x + L * 0.42} ${y - amp * 0.72}Z`, foam, INK, 2.6, false); for (let q = 1; q < 4; q++) P(g, `M${x + L * 0.08 * q} ${y + q * 13}C${x + L * 0.34} ${y + q * 13} ${x + L * 0.48} ${y - amp * 0.62 + q * 17} ${x + L * 0.64} ${y - amp * 0.56 + q * 17}`, null, 'rgba(247,236,210,0.6)', 3.4, false); }
};
const boat = (g: Ctx, t: number) => at(g, 760, 838 + 11 * wave(t, 2), () => {
  P(g, 'M-330 -36C-250 20 -190 48 -80 52H130C240 46 300 0 356 -78C270 -30 180 -14 0 -14C-150 -14 -260 -18 -330 -36Z', '#9c4a34', INK, 6); P(g, 'M-300 -20C-200 12 -90 18 40 18C180 16 270 -10 330 -52', null, '#f3b27a', 6); P(g, 'M-240 18C-150 34 -60 36 60 36C150 34 230 16 280 -14', null, 'rgba(28,43,74,0.5)', 4);
  const bx = (x: number, y: number, w: number, h: number, c: string) => { R(g, x, y - h, w, h, 3, c, INK, 4.5); P(g, `M${x + w / 2} ${y - h}V${y}M${x} ${y - h * 0.5}H${x + w}`, null, '#d8432f', 7); };
  bx(-190, -14, 96, 74, '#ecd2a0'); bx(-88, -14, 110, 84, '#e0b778'); bx(28, -14, 90, 70, '#ecd2a0'); bx(-144, -88, 92, 66, '#e0b778'); bx(-42, -98, 84, 60, '#ecd2a0'); bx(-96, -154, 76, 54, '#ecd2a0');
  P(g, 'M200 -20V-196C200 -214 236 -214 236 -196', null, INK, 8); at(g, 236, -190, () => { P(g, 'M0 0V14', null, INK, 4); P(g, 'M-24 20C-34 44 -30 66 -18 78H18C30 66 34 44 24 20Z', '#ffcf6e', INK, 4.5); P(g, 'M-29 38H29M-28 58H28', null, 'rgba(28,43,74,0.6)', 3); }, 0.12 * wave(t, 2, 0.2)); P(g, 'M-320 -60L-410 60', null, INK, 9); P(g, 'M-396 40L-440 86L-420 98L-384 54Z', '#8a5a3a', INK, 4);
}, 0.035 * wave(t, 2, 0.22));
const dr = (g: Ctx, t: number) => {
  sea(g, t, 660, 20, 240, 1, '#6f9db3', '#f7ecd2', -1); hut(g, 1660, 610, 1.05, '#7b5a4a', wave(t, 3)); hut(g, 1330, 600, 0.74, '#5f6a52', wave(t, 2, 0.4)); P(g, 'M1420 612H1520', null, INK, 12); sea(g, t, 742, 34, 320, 1, '#4b83a3', '#f7ecd2', 1);
  boat(g, t); sea(g, t, 900, 54, 384, 1, '#2f648c', '#f7ecd2', -1); sea(g, t, 1020, 84, 480, 1, '#1f4673', '#f7ecd2', 1);
  for (let i = 0; i < 7; i++) { const x = 980 + i * 44 + 30 * wave(t, 1, i / 7), y = 170 + Math.abs(i - 3) * 22 + 10 * wave(t, 1, i / 7 + 0.3), f = 12 * wave(t, 5, i / 7); P(g, `M${x - 20} ${y - f}Q${x - 8} ${y - 10} ${x} ${y}Q${x + 8} ${y - 10} ${x + 20} ${y - f}`, null, INK, 4.4, false); }
};
export const K220RiverRelief: React.FC = () => <Scene st={st} dr={dr} grain={0.2} />;
