// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, sin, abs, floor, pow, fr, lp, ss, sh, al, LG, R, L, grain, N, once, fill} from './G0801CaneRollers';

/* cat marbling disikat menjadi alur ladang */
const KK = ['#c98a2c', '#f3e9d2', '#1f6f72', '#f3e9d2', '#7a2430', '#e0ad52', '#f3e9d2', '#2f8f8a', '#5a1a26', '#f0dcb0'];
const WD = once(() => { const r = mulberry32(4); let y = -520; const o = []; while (y < 1500) { const h = 9 + r() * 26; o.push([y, h, floor(o.length % 10), r() * 9]); y += h; } return o; });
const BG = (c) => fill(c, '#f3e9d2');
const DRAW = (c, t) => { const dn = ss(0.06, 0.42, t), up = ss(0.56, 0.92, t), yc = lp(-260, 1340, dn - up), cusp = (x) => { const u = abs(fr(x / 96) - 0.5) * 2; return pow(u, 2.3); };
  const D = (x, y) => { const k = ss(150, -40, y - yc), w = 26 * sin(TAU * (x / 1920 + t)) + 15 * sin(TAU * (x / 640 - t) + y * 0.006) + 9 * sin(TAU * (x / 320 + 2 * t) + y * 0.011); return y + w + k * (128 * (cusp(x + 14 * sin(y * 0.012)) - 0.4)); };
  WD().forEach(([y, h, k, q]) => { c.beginPath(); const e = (x) => y + 5 * sin(x / 70 + q) + 4 * sin(x / 33 + q * 2); for (let x = -8; x <= W + 8; x += 6) { const v = D(x, e(x)); x === -8 ? c.moveTo(x, v) : c.lineTo(x, v); } c.lineTo(W + 8, H + 20); c.lineTo(-8, H + 20); c.closePath(); c.fillStyle = KK[k]; c.fill(); if (k !== 1 && k !== 3 && k !== 6) { c.strokeStyle = al(sh(KK[k], -0.3), 0.5); c.lineWidth = 1.5; c.stroke(); } });
  if (yc > -200 && yc < 1290) { R(c, -20, yc - 96 + 26, W + 40, 46, 'rgba(40,20,10,0.22)', 10); N(20, (i) => { const x = 48 + i * 96; L(c, x + 12, yc - 40, x + 12, yc + 22, 'rgba(40,20,10,0.25)', 8); L(c, x, yc - 60, x, yc + 8, '#8f979c', 7); L(c, x - 1.5, yc - 60, x - 1.5, yc + 6, '#eef2f4', 2.4); }); R(c, -20, yc - 104, W + 40, 48, LG(c, 0, yc - 104, 0, yc - 56, '#e0b27a', '#b5803f', '#7f5426'), 8); } };
const FG = (c) => grain(c, 0.16, 5);
export const G0974MarbledFields = () => <Scene bg={BG} d={DRAW} fg={FG} />;
