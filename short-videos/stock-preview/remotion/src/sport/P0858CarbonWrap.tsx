import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, arr, Ctx, Cv, lg, mix, mod, poly, rg, sh} from './kit1720';

/** Makro: pita gentian karbon membalut tiub rangka, anyaman twill berputar. */
const R = 190, CY = 560;
const draw = (c: Ctx, t: number) => {
  c.fillStyle = lg(c, 0, 0, W, H, [[0, '#0b1116'], [1, '#05070a']]); c.fillRect(0, 0, W, H); c.fillStyle = rg(c, 760, 300, 1000, [[0, '#12414d'], [1, '#05070a00']]); c.fillRect(0, 0, W, H);
  for (let i = 0; i < 12; i++) { c.fillStyle = al('#36d6e7', 0.035 + 0.02 * wave(t, 1, i * 0.1)); c.fillRect(i * 170 + 30, 0, 4, H); }
  c.save(); c.translate(960, CY); c.rotate(-0.13); c.translate(-960, -CY);
  c.fillStyle = rg(c, 960, CY + 300, 900, [[0, '#000000aa'], [1, '#00000000']]); c.fillRect(-100, CY + 180, 2200, 260);
  const rot = t * TAU * 2, wrap = -200 + 2450 * (0.1 + 0.8 * (0.5 - 0.5 * Math.cos(TAU * (t + 0.22)))), CW = 26, NA = 40, da = TAU / NA;
  // tiub: sel anyaman dipeta pada silinder
  for (let i = 0; i < 90; i++) { const x = -160 + i * CW; for (let j = 0; j < NA; j++) { const a = j * da + rot, a2 = a + da, m = (a + a2) / 2, cs = Math.cos(m); if (cs < -0.05) continue; const y0 = CY + R * Math.sin(a), y1 = CY + R * Math.sin(a2), edge = wrap + 120 * Math.sin(a), on = x < edge; const n = mod(i + j, 4) < 2, sp = Math.max(0, Math.cos(m + 0.75)) ** 10, sp2 = Math.max(0, Math.cos(m - 0.9)) ** 24; let col: string; if (on) { col = n ? mix('#14181d', '#56626e', sp * 0.9 + 0.1 * cs) : mix('#080a0d', '#2f3841', sp * 0.5 + 0.12 * cs); col = mix(col, '#36d6e7', sp2 * (n ? 0.7 : 0.35)); } else col = mix('#4c5a63', '#dbe5ea', Math.max(0, cs * 0.55 + sp * 0.6)); if (on) { const g = lg(c, x, y0, n ? x + CW : x, n ? y0 : y1, [[0, sh(col, -0.35)], [0.5, sh(col, 0.08)], [1, sh(col, -0.35)]]); c.fillStyle = g; } else c.fillStyle = col; c.fillRect(x, Math.min(y0, y1), CW + 0.6, Math.abs(y1 - y0) + 0.8); } }
  // tepi pita aktif
  const pts = arr(25, (k) => { const a = -Math.PI / 2 + (k / 24) * Math.PI; return [wrap + 120 * Math.sin(a), CY + R * Math.sin(a)] as [number, number]; }); poly(c, pts, undefined, '#36d6e7', 7, false); poly(c, pts, undefined, '#e6fdff', 2.5, false);
  // helaian pita datang dari gulungan
  const [hx, hy] = [wrap - 120, CY - R + 4], rx = wrap + 420, ry = 60; const N = 26, sg = arr(N + 1, (k) => { const u = k / N, x = hx + (rx - hx) * u, y = hy + (ry - hy) * u + Math.sin(u * Math.PI) * 46; return [x, y] as [number, number]; }); for (let k = 0; k < N; k++) { const [x0, y0] = sg[k], [x1, y1] = sg[k + 1], w = 120; for (let j = 0; j < 6; j++) { const n = mod(k + j, 4) < 2, o = -w + (j * 2 * w) / 6, p = o + w / 3; poly(c, [[x0 + o, y0 - o * 0.14], [x1 + o, y1 - o * 0.14], [x1 + p, y1 - p * 0.14], [x0 + p, y0 - p * 0.14]], n ? mix('#1b2026', '#6d7b88', 0.3 + 0.3 * Math.sin(k * 0.5 + t * TAU * 2)) : '#0c0f13', '#05070a', 1); } }
  const bx = rx, by = ry - 20; c.fillStyle = '#0c0f13'; c.beginPath(); c.ellipse(bx, by, 190, 120, -0.14, 0, TAU); c.fill(); c.strokeStyle = '#2f3841'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { c.beginPath(); c.ellipse(bx, by, 190 - i * 20, 120 - i * 13, -0.14, 0, TAU); c.stroke(); } c.fillStyle = '#36d6e7'; c.beginPath(); c.ellipse(bx, by, 44, 28, -0.14, 0, TAU); c.fill(); c.restore();
  for (let i = 0; i < 40; i++) { const q = mod(i * 0.618 + t), x = mod(i * 0.377) * W, y = H - q * H; c.fillStyle = al('#8af2ff', 0.5 * Math.sin(Math.PI * q)); c.beginPath(); c.arc(x + 24 * wave(t, 2, i * 0.1), y, 1.6 + mod(i * 0.21) * 2, 0, TAU); c.fill(); }
};
export const P0858CarbonWrap: React.FC = () => <Cv draw={draw} />;
