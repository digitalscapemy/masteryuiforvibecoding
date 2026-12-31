import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1} from '../ramadan/M201CompassConstruct';
import {at, clip, E, glow, lin, P, R, rad, Scene, shadow, steam} from './K201ParcelFold';

/** Periuk kaca sup tulang: arus perolakan membawa tulang, lobak, saderi; buih naik dari api biru. */
const CX = 1240, T0 = 300, B0 = 850, HW = 400;
const st = (g: Ctx) => { g.fillStyle = lin(g, 0, 0, W, H, '#f6efe0', '#e6dcc4', '#c9b995'); g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) R(g, 60 + i * 90, 0, 54, 960, 0, 'rgba(255,255,255,0.13)'); g.fillStyle = '#4f5b52'; g.fillRect(0, 962, W, 118); g.fillStyle = '#6d7a6f'; g.fillRect(0, 962, W, 10); R(g, CX - 470, 900, 940, 66, 14, lin(g, 0, 900, 0, 966, '#3b4146', '#1d2124')); shadow(g, CX, 972, 520, 20, 0.5); };
const bone = (g: Ctx) => { P(g, 'M-104 -22C-128 -46 -92 -72 -72 -48C-60 -30 -50 -24 -30 -22H30C50 -24 60 -30 72 -48C92 -72 128 -46 104 -22C124 -8 124 14 104 26C128 50 92 74 72 52C60 34 50 26 30 24H-30C-50 26 -60 34 -72 52C-92 74 -128 50 -104 26C-124 14 -124 -8 -104 -22Z', lin(g, 0, -50, 0, 50, '#fffaf0', '#efe0c2', '#c4aa80')); P(g, 'M-60 -6H50', null, 'rgba(255,255,255,0.7)', 8); };
const ring = (g: Ctx) => { E(g, 0, 0, 62, 56, rad(g, -16, -18, 90, '#fff6e6', '#e8d3ae', '#b8966a')); E(g, 0, 0, 34, 29, '#c2764a'); E(g, -4, -4, 24, 19, '#e8a878'); };
const car = (g: Ctx) => { E(g, 0, 0, 44, 42, '#ea7a24'); E(g, 0, 0, 33, 31, '#f7994a'); E(g, 0, 0, 14, 13, '#ffc27d'); for (let i = 0; i < 8; i++) at(g, 0, 0, () => P(g, 'M0 -18V-29', null, '#ea7a24', 3), (i * TAU) / 8); };
const cel = (g: Ctx) => { P(g, 'M-50 -8C-30 -26 30 -26 50 -8C40 20 -40 20 -50 -8Z', '#9ccb66', '#6d9f42', 4); P(g, 'M-30 -8C-10 -16 14 -16 34 -6', null, '#d7efb0', 5); };
const on = (g: Ctx) => { for (const [q, c] of [[50, '#efe3c4'], [38, '#fff7e2'], [25, '#e8d6ac'], [12, '#fff7e2']] as const) E(g, 0, 0, q, q * 0.9, c); };
const leaf = (g: Ctx) => { P(g, 'M-64 0C-30 -30 30 -30 64 0C30 30 -30 30 -64 0Z', '#5f8a44', '#3f672f', 3); P(g, 'M-60 0H60', null, '#b6d68b', 3); };
const IT: [(g: Ctx) => void, number, number, number][] = [[bone, 0, 0.9, 1], [car, 0.13, 0.62, 1], [ring, 0.25, 0.86, 1], [cel, 0.36, 0.5, 0.95], [on, 0.75, 0.92, 1], [car, 0.6, 0.78, 0.8], [bone, 0.5, 0.95, 0.74], [leaf, 0.72, 0.95, 0.9], [cel, 0.82, 0.74, 0.9], [car, 0.92, 0.42, 0.85], [ring, 0.28, 0.7, 0.72]];
const dr = (g: Ctx, t: number) => {
  for (let i = 0; i < 17; i++) { const x = CX - 320 + i * 40, k = 1 + 0.25 * wave(t, 6 + (i % 3), i / 4); P(g, `M${x - 13} 902C${x - 18} 884 ${x - 4} 876 ${x} ${902 - 44 * k}C${x + 4} 876 ${x + 18} 884 ${x + 13} 902Z`, lin(g, 0, 858, 0, 902, '#9fe0ff', '#3f86f0'), null, 0, false); } glow(g, CX, 890, 400, '80,150,255', 0.3);
  const pot = () => g.roundRect(CX - HW, T0 - 130, HW * 2, B0 - T0 + 130, [10, 10, 80, 80]); clip(g, pot, () => {
    const top = (x: number) => T0 + 7 * wave(t, 2, x / 500) + 5 * wave(t, 3, -x / 330); let d = `M${CX - HW} ${B0}V${top(CX - HW)}`; for (let x = CX - HW; x <= CX + HW; x += 20) d += `L${x} ${top(x)}`; P(g, d + `V${B0}Z`, lin(g, 0, T0, 0, B0, 'rgba(255,214,120,0.88)', 'rgba(245,178,70,0.88)', 'rgba(222,138,44,0.92)'), null, 0, false);
    for (let i = 0; i < 26; i++) { const s = i % 2 ? 1 : -1, u = mod1(t * 2 + i / 26), q = 0.35 + 0.6 * ((i * 7) % 10) / 10, a = -Math.PI / 2 * 0 + u * TAU; const x = CX + s * (HW / 2 - 10) - s * Math.cos(a) * 170 * q, y = (T0 + B0) / 2 + 20 - Math.sin(a) * 220 * q, x2 = CX + s * (HW / 2 - 10) - s * Math.cos(a - 0.35) * 170 * q, y2 = (T0 + B0) / 2 + 20 - Math.sin(a - 0.35) * 220 * q; P(g, `M${x} ${y}L${x2} ${y2}`, null, 'rgba(255,250,215,0.33)', 6, false); }
    for (let i = 0; i < 70; i++) { const u = mod1(t * (2 + (i % 2)) + i * 0.381), x = CX - 330 + ((i * 137) % 660) + 12 * wave(t, 3, i / 7), y = B0 - 14 - u * (B0 - T0 - 20), q = 4 + 9 * u * (0.5 + (i % 4) / 5); E(g, x, y, q, q, 'rgba(255,255,240,0.24)', 'rgba(255,255,245,0.75)', 2); }
    IT.map(([f, p, q, s], i) => { const sd = i % 2 ? 1 : -1, a = (t + p) * TAU, x = CX + sd * (HW / 2 - 6) - sd * Math.cos(a) * 158 * q, y = (T0 + B0) / 2 + 22 - Math.sin(a) * 205 * q; return {f, x, y, s, r: a * sd + i}; }).forEach((o) => at(g, o.x, o.y, () => { o.f(g); }, o.r, o.s)); for (let i = 0; i < 16; i++) E(g, CX - 350 + i * 47 + 8 * wave(t, 2, i / 5), top(CX - 350 + i * 47) + 4, 20 + (i % 3) * 7, 7, 'rgba(255,244,190,0.7)');
    g.fillStyle = 'rgba(210,120,30,0.13)'; g.fillRect(CX - HW, T0, HW * 2, B0 - T0);
  });
  R(g, CX - HW, T0 - 130, HW * 2, B0 - T0 + 130, [10, 10, 80, 80] as unknown as number, null, 'rgba(255,255,255,0.85)', 9); R(g, CX - HW - 7, T0 - 130, HW * 2 + 14, B0 - T0 + 137, [10, 10, 86, 86] as unknown as number, null, 'rgba(120,140,140,0.5)', 3); R(g, CX - HW - 26, T0 - 150, HW * 2 + 52, 26, 13, lin(g, 0, T0 - 150, 0, T0 - 124, '#ffffff', '#b9c4c2')); for (const s of [-1, 1]) P(g, `M${CX + s * HW} ${T0 - 40}H${CX + s * (HW + 74)}V${T0 + 60}H${CX + s * HW}`, null, '#d9e0dd', 24); P(g, `M${CX - HW + 42} ${T0 - 90}V${B0 - 120}`, null, 'rgba(255,255,255,0.5)', 20); P(g, `M${CX - HW + 82} ${T0 - 60}V${B0 - 300}`, null, 'rgba(255,255,255,0.32)', 9); steam(g, CX, T0 - 80, 620, 280, t, 14, '255,255,255', 0.34, 9);
};
export const K253BrothCutaway: React.FC = () => <Scene st={st} dr={dr} grain={0.06} />;
