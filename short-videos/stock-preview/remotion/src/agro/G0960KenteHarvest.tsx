// @ts-nocheck
import React from 'react';
import {W, H} from '../lib';
import {Scene, mk, abs, floor, fr, lp, ss, al, LG, M, R, L, at, N, once, fill} from './G0801CaneRollers';

/* jalur tenunan dengan motif tanaman, torak melintas */
const G = '#f2b21c', E0 = '#1f8a46', R1 = '#c8202e', K = '#17130f', Wt = '#f6ead0';
const cellK = (kind, x, y, v) => { const X = x - 11.5, Y = y - 7, a = abs(X), b = abs(Y); const q = [[G, K, R1, E0], [R1, G, K, Wt], [E0, K, G, R1], [K, G, E0, R1]][v]; switch (kind) {
  case 0: return floor((x + y) / 3) % 2 ^ floor((x - y + 30) / 3) % 2 ? q[0] : q[1];
  case 1: return a + b * 1.5 < 3 ? q[3] : a + b * 1.5 < 7 ? q[1] : a + b * 1.5 < 11 ? q[0] : q[2];
  case 2: { const e = (X / 9) ** 2 + (Y / 5.6) ** 2; return e < 1 ? ((x + y) % 2 ? G : '#d98a12') : X > 4 && b < 7 - abs(X - 10) * 0.8 ? E0 : X < -9 && b < 1.5 ? '#e8cf7a' : q[1]; }
  case 3: return floor((y + abs(((x + 4) % 8) - 4)) / 2.5) % 2 ? q[0] : q[2];
  case 4: return b < 1 && a < 10 ? E0 : (abs(a - (b * 1.2 + (floor(x / 4) % 2))) < 1.6 && b < 6) || (x % 4 < 2 && b < 6 - a * 0.3) ? '#63b548' : q[1] === E0 ? K : q[1];
  case 5: return x % 6 < 3 ? q[0] : y % 4 < 2 ? q[1] : q[3];
  default: return a < 4 && b < 3 ? R1 : (a < 10 && b < 1) || (a < 1 && b < 7) || abs(a - b * 1.5) < 1.2 && a < 9 ? G : q[1]; } };
const PAT = [[2, 0, 3, 1, 4, 5], [1, 5, 6, 3, 2, 0], [4, 3, 0, 2, 5, 6], [6, 0, 1, 4, 3, 5], [3, 2, 5, 0, 1, 4]];
const STR = PAT.map((p, n) => once(() => { const c = mk(192, 720, 2); p.forEach((k, b) => { for (let y = 0; y < 15; y++) for (let x = 0; x < 24; x++) { c.fillStyle = cellK(k, x, y, (b + n) % 4); c.fillRect(x * 8, b * 120 + y * 8, 8.3, 8.3); } R(c, 0, b * 120, 192, 8, [G, Wt, G, R1][b % 4]); R(c, 0, b * 120 + 112, 192, 8, K); }); return c.canvas; }));
const BG = (c) => fill(c, K);
const DRAW = (c, t) => { for (let i = 0; i < 10; i++) { const s = STR[(i * 2) % 5](), d = i % 2 ? 1 : -1, o = fr(d * t + (i * 0.31) % 1) * 720; for (let y = o - 720; y < H; y += 720) c.drawImage(s, i * 192, y, 192, 720.5); } for (let i = 0; i < 10; i++) { const u = fr(t * 2 + i * 0.1), y = u * (H + 400) - 200; c.fillStyle = LG(c, 0, y - 190, 0, y + 190, al('#fff3c8', 0), al('#fff3c8', 0.2), al('#fff3c8', 0)); c.fillRect(i * 192, y - 190, 192, 380); }
  const sh1 = (u, y, d) => { const x = d > 0 ? lp(-260, W + 260, u) : lp(W + 260, -260, u); L(c, d > 0 ? -40 : W + 40, y, x, y + 3, G, 5); at(c, x, y, 0, [d, 1], () => { M(c, [[-190, 16], [-110, 40], [110, 40], [190, 16], [110, -4], [-110, -4]], 'rgba(0,0,0,0.4)'); M(c, [[-190, 0], [-110, -30], [110, -30], [190, 0], [110, 30], [-110, 30]], LG(c, 0, -30, 0, 30, '#e0a868', '#a8622c', '#5c3213')); R(c, -84, -15, 168, 30, '#2a160a', 14); R(c, -70, -11, 140, 22, LG(c, 0, -11, 0, 11, '#ffe08a', G, '#a86f0c'), 10); N(16, (k) => L(c, -62 + k * 8.4, -11, -66 + k * 8.4, 11, al('#8a5a08', 0.6), 1.6)); }); };
  if (t > 0.04 && t < 0.46) sh1(ss(0.04, 0.46, t), 356, 1); if (t > 0.54 && t < 0.96) sh1(ss(0.54, 0.96, t), 716, -1); };
const FG = (c) => { c.fillStyle = 'rgba(0,0,0,0.2)'; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1.3); c.fillStyle = 'rgba(255,255,255,0.09)'; for (let x = 0; x < W; x += 4) c.fillRect(x, 0, 1.2, H); for (let i = 0; i <= 10; i++) R(c, i * 192 - 6, 0, 12, H, LG(c, i * 192 - 6, 0, i * 192 + 6, 0, 'rgba(0,0,0,0)', 'rgba(0,0,0,0.6)', 'rgba(0,0,0,0)')); };
export const G0960KenteHarvest = () => <Scene bg={BG} d={DRAW} fg={FG} />;
