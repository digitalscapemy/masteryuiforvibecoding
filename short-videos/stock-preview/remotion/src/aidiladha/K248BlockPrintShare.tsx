import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, clamp} from '../ramadan/M201CompassConstruct';
import {at, E, P, R, Scene} from './K201ParcelFold';

/** Kain cap blok: bakul, biri-biri, dahan dan mangkuk mengalir pepenjuru; setiap petak dicap semula beralun. */
const IN = '#23406e', TU = '#d9962b', MD = '#b5432f', CR = '#f3e8d0', S = 240;
const st = (g: Ctx) => { g.fillStyle = CR; g.fillRect(0, 0, W, H); const r = mulberry32(3); for (let i = 0; i < W; i += 5) { g.fillStyle = `rgba(130,100,60,${0.03 + r() * 0.07})`; g.fillRect(i, 0, 2, H); } for (let i = 0; i < H; i += 5) { g.fillStyle = `rgba(130,100,60,${0.03 + r() * 0.07})`; g.fillRect(0, i, W, 2); } };
const M: ((g: Ctx) => void)[] = [
  (g) => { P(g, 'M-62 -10H62L46 52H-46Z', IN); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) R(g, -49 + i * 17 + (j % 2) * 5, 0 + j * 16, 11, 10, 2, CR); R(g, -70, -18, 140, 13, 6, MD); P(g, 'M-52 -18C-52 -92 52 -92 52 -18', null, IN, 9); for (const [x, y] of [[-28, -30], [0, -36], [28, -30]]) E(g, x, y, 16, 15, x ? TU : MD); },
  (g) => { for (const x of [-32, -14, 18, 36]) R(g, x - 5, 22, 10, 36, 4, IN); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; E(g, Math.cos(a) * 46, Math.sin(a) * 26, 17, 17, IN); } E(g, 0, 0, 48, 30, IN); for (const [x, y] of [[-24, -10], [0, -16], [24, -10], [-12, 8], [14, 8]]) E(g, x, y, 9, 9, null, CR, 4, 0, 0.4, 5); E(g, 66, -18, 18, 25, IN, null, 0, -0.3); E(g, 70, -22, 3.4, 3.4, CR); P(g, 'M56 -38C36 -58 12 -36 30 -22C40 -16 46 -26 38 -32', null, TU, 9); },
  (g) => { P(g, 'M0 74C-8 30 8 -20 0 -74', null, IN, 7); for (let i = 0; i < 5; i++) for (const s of [-1, 1]) at(g, 0, 52 - i * 28, () => P(g, 'M0 0C12 -26 40 -34 58 -28C52 -8 26 8 0 0Z', i % 2 ? IN : MD), 0, s, 1); E(g, 0, -80, 11, 14, TU); },
  (g) => { P(g, 'M-66 -8H66C62 40 30 56 0 56C-30 56 -62 40 -66 -8Z', MD); for (let i = 0; i < 5; i++) P(g, `M${-44 + i * 22} 8L${-34 + i * 22} 26L${-24 + i * 22} 8`, null, CR, 5); R(g, -24, 54, 48, 11, 4, MD); for (let i = 0; i < 3; i++) P(g, `M${-26 + i * 26} -20C${-40 + i * 26} -38 ${-12 + i * 26} -50 ${-26 + i * 26} -72`, null, TU, 8); }];
const dr = (g: Ctx, t: number) => {
  const ox = t * S * 4, oy = t * S * 2; for (let j = -4; j < 7; j++) for (let i = -6; i < 10; i++) { const x = i * S + ox, y = j * S + oy, k = (((i + 2 * j) % 4) + 4) % 4; if (x < -S || y < -S || x > W + S || y > H + S) continue; const w = (((t * 1 - (x + y * 0.6) / 3600) % 1) + 1) % 1, p = Math.exp(-(((w - 0.5) / 0.035) ** 2)), wear = 0.9 + 0.1 * wave(t, 1, (x + y) / 3000);
    at(g, x, y, () => { g.globalAlpha = wear; at(g, 0, 0, () => { P(g, 'M-104 -104H104V104H-104Z', null, (i + j) % 2 ? IN : MD, 5); for (let q = 0; q < 8; q++) for (const [u, v] of [[-91 + q * 26, -116], [-91 + q * 26, 116], [-116, -91 + q * 26], [116, -91 + q * 26]]) E(g, u, v, 4.4, 4.4, TU); for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) P(g, `M${u * 98} ${v * 98}H${u * 58}C${u * 62} ${v * 74} ${u * 74} ${v * 62} ${u * 98} ${v * 58}Z`, (i + j) % 2 ? MD : IN); at(g, 0, 0, () => M[k](g), 0.03 * wave(t, 1, (i + j) / 5), 0.92); }, 0, 1 - 0.09 * p); g.globalAlpha = 1; if (p > 0.03) R(g, -118, -118, 236, 236, 6, `rgba(35,64,110,${0.08 * p})`); }); }
};
export const K248BlockPrintShare: React.FC = () => <Scene st={st} dr={dr} grain={0.18} />;
