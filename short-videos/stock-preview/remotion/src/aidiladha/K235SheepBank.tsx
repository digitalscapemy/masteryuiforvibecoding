import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, mod1, pol} from '../ramadan/M201CompassConstruct';
import {at, clip, E, glow, lin, P, R, rad, Scene, shadow} from './K201ParcelFold';

/** Tabung korban: biri-biri seramik berkilat menelan syiling polos yang jatuh berpusing dari kanan. */
const CX = 1190, CY = 600, st = (g: Ctx) => { g.fillStyle = lin(g, 0, 0, 0, H, '#ffd9de', '#ffc2c9', '#f29aa8'); g.fillRect(0, 0, W, H); glow(g, 860, 300, 900, '255,255,255', 0.6); g.fillStyle = lin(g, 0, 830, 0, H, '#f7a9b5', '#e07f92', '#c9627b'); g.beginPath(); g.moveTo(0, 850); g.bezierCurveTo(500, 826, 1400, 826, W, 850); g.lineTo(W, H); g.lineTo(0, H); g.fill(); };
const coin = (g: Ctx, x: number, y: number, s: number, a: number, rot: number) => at(g, x, y, () => { const w = Math.cos(a), W0 = Math.max(0.1, Math.abs(w)), th = 15 * Math.sin(a); for (let k = 7; k >= 0; k--) E(g, (th * k) / 7, 0, 62 * W0, 62, k ? '#c07c1c' : null); E(g, 0, 0, 62 * W0, 62, lin(g, -40, -60, 40, 60, '#fff0a8', '#ffcb45', '#dd9420')); E(g, 0, 0, 49 * W0, 49, null, 'rgba(170,105,15,0.65)', 4.5); g.save(); g.scale(W0, 1); P(g, 'M0 24C-32 -2 -20 -28 0 -14C20 -28 32 -2 0 24Z', 'rgba(180,112,18,0.75)'); g.restore(); E(g, -26 * W0, -28, 13 * W0, 7, 'rgba(255,255,255,0.8)', null, 0, -0.6); }, rot, s);
const N = 5; // lima syiling setiap gelung
const dr = (g: Ctx, t: number) => {
  const f = mod1(t * N), hit = Math.exp(-(mod1(f - 0.62) / 0.12)) * (f > 0.62 || f < 0.2 ? 1 : 0), sq = hit * Math.cos(mod1(f - 0.62) * 24) * 0.035, bl = CY + 258;
  shadow(g, CX + 10, bl + 14, 430, 52, 0.5, '120,30,60'); for (const [x, y, s, a] of [[1720, 880, 1, 1.25], [1640, 926, 0.9, 1.3], [1800, 940, 1.05, 1.22]]) { shadow(g, x, y + 20, 74, 14, 0.4, '120,30,60'); at(g, x, y, () => { for (let k = 6; k >= 0; k--) E(g, 0, 14 - k * 3.4 * 1.2, 62, 20, k ? '#c98a24' : '#a86c12'); E(g, 0, -10, 62, 20, lin(g, -60, 0, 60, 0, '#fff0a8', '#ffcb45', '#dd9420')); E(g, 0, -10, 46, 14, null, 'rgba(170,105,15,0.6)', 4); }, 0, s); void a; }
  at(g, CX, bl, () => { at(g, 0, -258, () => {
    for (const x of [-190, -80, 110, 210]) at(g, x, 170, () => { P(g, 'M-38 -40H38L34 72C34 92 -34 92 -34 72Z', lin(g, -38, 0, 38, 0, '#ffffff', '#f5dfe0', '#c997a4')); P(g, 'M-35 52H35L34 72C34 92 -34 92 -34 72Z', '#8c5566'); });
    // badan bulu seramik
    const bump: [number, number, number][] = []; for (let i = 0; i < 16; i++) { const [x, y] = pol(1, (i * TAU) / 16); bump.push([x * 262, y * 168 + 10, 92]); } for (const [x, y, q] of bump) E(g, x, y, q, q * 0.92, rad(g, x - 30, y - 34, q * 1.6, '#ffffff', '#fdf0ee', '#dba9b4')); E(g, 0, 10, 300, 200, rad(g, -110, -110, 520, '#ffffff', '#fbeeec', '#e6bcc4')); for (let i = 0; i < 17; i++) { const x = -200 + (i % 6) * 84 + (i > 5 && i < 12 ? 40 : 0), y = -80 + Math.floor(i / 6) * 86; E(g, x, y, 34, 30, null, 'rgba(214,150,165,0.5)', 9, 0, 0.35, 2.8); }
    E(g, -120, -120, 90, 34, 'rgba(255,255,255,0.95)', null, 0, -0.4); R(g, -60, -178, 150, 20, 10, '#7a4152'); R(g, -56, -176, 142, 9, 5, '#4d2434'); E(g, 316, 20, 44, 40, rad(g, 300, 4, 70, '#ffffff', '#f7dfe0', '#cf98a6'));
    at(g, -318, -58, () => { for (const s of [-1, 1]) at(g, s * 70 + 4, -46, () => E(g, s * 34, 6, 48, 20, rad(g, s * 24, -4, 60, '#a8697c', '#8c5566', '#5e3445')), s * 0.3); E(g, 0, 10, 96, 118, rad(g, -34, -40, 210, '#b87a8b', '#8c5566', '#532c3d')); for (const [x, y, q] of [[-46, -84, 38], [0, -104, 44], [46, -84, 38]]) E(g, x, y, q, q, rad(g, x - 10, y - 14, q * 1.6, '#ffffff', '#fbeeec', '#dba9b4'));
      const bk = Math.max(0, 1 - Math.abs(mod1(t * 2) - 0.5) / 0.018); for (const s of [-1, 1]) { E(g, s * 36 - 8, 6, 14, 17 * (1 - 0.9 * bk), '#2b141e'); E(g, s * 36 - 12, 0, 5, 5 * (1 - bk), '#fff'); E(g, s * 58 - 6, 44, 20, 12, 'rgba(255,140,160,0.45)'); } P(g, 'M-26 62C-14 76 4 76 14 62', null, '#2b141e', 7); E(g, -42, -26, 26, 13, 'rgba(255,255,255,0.4)', null, 0, -0.6);
      for (const s of [-1, 1]) at(g, s * 84, -60, () => { P(g, 'M0 0C50 -46 104 6 74 48C52 76 14 58 26 32', null, '#a86c12', 34); P(g, 'M0 0C50 -46 104 6 74 48C52 76 14 58 26 32', null, '#ffc94a', 26); P(g, 'M6 -8C46 -40 88 2 68 38', null, 'rgba(255,250,215,0.75)', 7); }, 0, s, 1);
    }, 0.03 * wave(t, 2) + sq * 0.8);
  }); }, 0, 1 + sq, 1 - sq);
  // syiling jatuh: masuk melalui celah
  for (let k = 0; k < 2; k++) { const u = f + k, p = u - 1 + 0.38, q = p < 0 ? p + 1 : p; void q; } const v = mod1(f + 0.38), y0 = -90, ye = bl - 258 - 172, y = y0 + (ye - y0 + 90) * v * v, x = CX + 15; clip(g, () => g.rect(0, 0, W, ye + 8), () => coin(g, x, y, 1.12, t * TAU * N * 1 + v * 5 * 0, 0.05));
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.12 + i * 0.127), d = 60 + 120 * (1 - hit); if (hit > 0.06) at(g, x + Math.cos(a) * d, ye + Math.sin(a) * d * 0.8, () => P(g, 'M0 -15L4 -4L15 0L4 4L0 15L-4 4L-15 0L-4 -4Z', '#fff4c0'), 0, hit * 1.2); }
};
export const K235SheepBank: React.FC = () => <Scene st={st} dr={dr} grain={0.03} />;
