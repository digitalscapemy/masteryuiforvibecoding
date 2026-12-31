import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {Ctx, mod1, mix, seg} from '../ramadan/M201CompassConstruct';
import {E, lin, P, R, rad, Scene, shadow} from './K201ParcelFold';

/** Minimal monokrom: reben tahini jatuh dan berlipat kiri kanan di atas cakera batu. */
const CX = 760, BY = 800, SH = 36, st = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#f6ead6', '#ecdabd', '#d9c09a'); g.fillRect(0, 0, W, H); g.fillStyle = lin(g, 0, 800, 0, H, '#e4cda8', '#cbae82'); g.beginPath(); g.moveTo(0, 850); g.quadraticCurveTo(960, 780, W, 850); g.lineTo(W, H); g.lineTo(0, H); g.fill(); E(g, 1500, 420, 330, 330, 'rgba(255,250,238,0.38)'); E(g, 1500, 420, 230, 230, 'rgba(255,250,238,0.34)'); shadow(g, CX + 60, BY + 118, 620, 60, 0.36, '110,72,24');
  P(g, `M${CX - 480} ${BY + 20}V${BY + 74}C${CX - 480} ${BY + 170} ${CX + 480} ${BY + 170} ${CX + 480} ${BY + 74}V${BY + 20}Z`, lin(g, CX - 480, 0, CX + 480, 0, '#cbb08a', '#ead6b4', '#a98a60')); E(g, CX, BY + 20, 480, 96, lin(g, 0, BY - 76, 0, BY + 116, '#f7ead2', '#dcc39b'));
};
const band = (g: Ctx, y: number, dir: number, w: number, k: number, lum: number) => { // satu lipatan separa: dari -dir ke dir
  const x0 = -dir * w, x1 = x0 + dir * 2 * w * k, c = (v: number) => `rgb(${mix(150, 252, v * lum)},${mix(108, 236, v * lum)},${mix(58, 206, v * lum)})`; P(g, `M${CX + x0} ${y + 10}C${CX + x0 * 0.4} ${y + 34} ${CX + x1 * 0.4} ${y + 34} ${CX + x1} ${y + 6}`, null, c(0.42), 50, false); P(g, `M${CX + x0} ${y}C${CX + x0 * 0.4} ${y + 24} ${CX + x1 * 0.4} ${y + 24} ${CX + x1} ${y - 4}`, null, lin(g, CX - w, 0, CX + w, 0, c(0.94), c(0.82), c(0.66)), 42, false); P(g, `M${CX + x0 * 0.9} ${y - 11}C${CX + x0 * 0.4} ${y + 10} ${CX + x1 * 0.4} ${y + 10} ${CX + x1 * 0.94} ${y - 15}`, null, 'rgba(255,253,244,0.75)', 8, false); };
const dr = (g: Ctx, t: number) => {
  const N = 8, s = t * N, i0 = Math.floor(s), f = s - i0, e = 0.5 - 0.5 * Math.cos(f * Math.PI), dir = i0 % 2 ? 1 : -1; // timbunan tenggelam satu lapis setiap lipatan
  E(g, CX, BY + 22, 330, 58, 'rgba(150,108,58,0.4)'); const base = BY + 4; for (let q = 9; q >= 1; q--) { const lev = 9 - q, d = q % 2 ? -dir : dir; band(g, q === 9 ? base : base - lev * SH + f * SH, d, q === 9 ? 306 : 306 - lev * 17 + f * 17, 1, 1); }
  const ty = base - 9 * SH + f * SH, tw = 170; band(g, ty, dir, tw, e, 1); const hx = CX - dir * tw + dir * 2 * tw * e, hy = ty - SH * seg(f, 0.72, 1); P(g, `M${hx} ${ty}V${hy}`, null, '#ecd6ad', 44, false); // aliran dari atas ke hujung lipatan
  const p = (o: number, w: number, c: string | CanvasGradient) => { let d = `M${CX + o} -30`; for (let i = 1; i <= 24; i++) { const v = i / 24, x = mix(CX, hx, v ** 2.4) + 10 * Math.sin(v * 9 - t * TAU * 4) * v * (1 - v) * 2; d += `L${x + o * (1 - v * 0.2)} ${-30 + v * (hy + 24)}`; } P(g, d, null, c, w, false); }; p(5, 62, '#a47640'); p(0, 54, lin(g, CX - 40, 0, CX + 40, 0, '#fdf1d8', '#f0d9ad', '#cda66b')); p(-14, 9, 'rgba(255,255,250,0.85)'); E(g, hx, hy - 4, 44, 21, '#f8e8c6');
  // kepulan bijan melayang
  for (let i = 0; i < 12; i++) { const u = mod1(t + i / 12), x = 1220 + ((i * 131) % 600), y = 1000 - u * 880, o = Math.sin(u * Math.PI); g.save(); g.translate(x + 30 * wave(t, 1, i / 12), y); g.rotate(u * TAU + i); E(g, 3, 6, 15, 8, `rgba(120,80,30,${0.22 * o})`); E(g, 0, 0, 15, 8, `rgba(255,246,224,${o})`, `rgba(190,150,96,${0.6 * o})`, 2); g.restore(); } void R; void rad;
};
export const K259TahiniFold: React.FC = () => <Scene st={st} dr={dr} grain={0.05} />;
