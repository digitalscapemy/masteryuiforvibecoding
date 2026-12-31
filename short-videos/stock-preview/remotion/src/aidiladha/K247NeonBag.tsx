import React from 'react';
import {H, mulberry32, W, wave} from '../lib';
import {Ctx, clamp} from '../ramadan/M201CompassConstruct';
import {at, E, glow, lin, P, R, Scene} from './K201ParcelFold';

/** Papan neon: beg hadiah, hati dan tiga rumah menyala berturutan di dinding bata malam. */
const st = (g: Ctx) => { g.fillStyle = '#120c18'; g.fillRect(0, 0, W, H); const r = mulberry32(70); for (let j = 0; j < 28; j++) for (let i = -1; i < 17; i++) { const v = r(); R(g, i * 124 + (j % 2) * 62 + 3, j * 40 + 3, 118, 34, 4, `rgb(${34 + v * 16},${24 + v * 11},${42 + v * 16})`); if (v > 0.8) R(g, i * 124 + (j % 2) * 62 + 12, j * 40 + 8, 60, 6, 3, 'rgba(255,255,255,0.035)'); } g.fillStyle = lin(g, 0, 700, 0, H, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.6)'); g.fillRect(0, 700, W, 380); P(g, 'M1240 0V96M1420 0V96', null, '#0a070d', 9); P(g, 'M1700 1080C1690 900 1660 780 1560 700', null, '#0a070d', 11); for (const [x, y] of [[1240, 96], [1420, 96]]) R(g, x - 16, y - 8, 32, 18, 5, '#2b2333'); };
const T: [string, string, number][] = [['M1130 430H1530L1572 900H1088Z', '255,70,160', 0], ['M1470 430L1500 900', '255,70,160', 0.02], ['M1230 480V380C1230 260 1430 260 1430 380V480', '90,230,255', 0.08], ['M1320 780C1180 680 1210 560 1290 580C1310 586 1320 604 1320 618C1320 604 1330 586 1350 580C1430 560 1460 680 1320 780Z', '255,214,90', 0.16], ['M700 850V760L770 700L840 760V850Z', '90,230,255', 0.26], ['M752 850V800H788V850', '255,214,90', 0.28], ['M520 850V776L578 724L636 776V850Z', '120,255,170', 0.34], ['M562 850V806H594V850', '255,214,90', 0.36], ['M890 850V776L948 724L1006 776V850Z', '255,120,90', 0.42], ['M932 850V806H964V850', '255,214,90', 0.44]];
const dr = (g: Ctx, t: number) => {
  T.forEach(([d, c, a], i) => { const u = t - 0.03 - a, fl = u < 0 ? 0 : u < 0.05 ? (Math.sin(u * 900) > 0.1 ? 0.75 : 0.12) : 1, off = clamp((0.985 - i * 0.008 - t) / 0.03, 0, 1), beat = i === 3 ? 0.76 + 0.24 * Math.max(0, wave(t, 8)) : 0.94 + 0.06 * wave(t, 5, i / 7), k = fl * off * beat; at(g, 7, 12, () => P(g, d, null, 'rgba(0,0,0,0.5)', 14)); P(g, d, null, '#33293f', 13); P(g, d, null, '#4a3f58', 5); if (k > 0) { for (const [w, o] of [[84, 0.035], [54, 0.06], [34, 0.12], [20, 0.4]] as const) P(g, d, null, `rgba(${c},${o * k})`, w); P(g, d, null, `rgba(255,255,255,${0.92 * k})`, 7); } });
  const all = clamp((t - 0.05) / 0.45, 0, 1) * clamp((0.98 - t) / 0.05, 0, 1); glow(g, 1320, 660, 720, '255,70,160', 0.17 * all); glow(g, 770, 800, 460, '90,230,255', 0.12 * all);
  // bungkusan titik berlari dari beg ke rumah
  for (let i = 0; i < 16; i++) { const p = ((t * 3 - i / 16) % 1 + 1) % 1, x = 1080 - i * 38, y = 930 + 0 * i, k = Math.exp(-p * 3.2) * all; E(g, x, y, 9, 9, '#33293f'); if (k > 0.02) { glow(g, x, y, 60, '255,214,90', 0.8 * k); E(g, x, y, 7, 7, `rgba(255,250,225,${k})`); } }
  for (let i = 0; i < 7; i++) { const u = (t + i / 7) % 1, q = Math.sin(u * Math.PI); glow(g, 200 + ((i * 331) % 1600) + 60 * wave(t, 1, i / 7), 1080 - u * 260, 150, i % 2 ? '255,90,170' : '100,210,255', 0.05 * q * all); }
};
export const K247NeonBag: React.FC = () => <Scene st={st} dr={dr} ph={0.6} grain={0.07} />;
