// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, mk, PI, sin, floor, fr, P, E, R, at, once, rn, fill} from './G0801CaneRollers';

/* kain ikat butir gandum, tepi berbulu berdenyut */
const PH = 540, PW = 320;
const TX = once(() => { const c = mk(PW, PH, 2), D = (rx, ry, k, y = 270, x = 160) => P(c, [[x - rx, y], [x, y - ry], [x + rx, y], [x, y + ry]], k); fill(c, '#a81e4a'); for (const y of [0, 540]) for (const x of [0, 320]) { D(120, 205, '#f3e7cf', y, x); D(98, 170, '#1f4aa0', y, x); D(66, 116, '#e9b03a', y, x); D(34, 60, '#a81e4a', y, x); } D(150, 250, '#1f4aa0'); D(128, 214, '#f3e7cf'); D(104, 176, '#a81e4a');
  for (let j = 0; j < 6; j++) for (const s of [-1, 1]) at(c, 160 + s * 7, 205 + j * 30, s * 0.55 - PI / 2 + (s > 0 ? 0 : 0), 1, () => E(c, 26, 0, 27, 11, '#e9b03a')); E(c, 160, 176, 11, 27, '#e9b03a'); R(c, 156, 180, 8, 220, '#f3e7cf'); return c.canvas; });
const JT = rn(481, 6), BG = (c) => fill(c, '#a81e4a');
const DRAW = (c, t) => { const w = 4, im = TX(); for (let i = 0; i < W / w; i++) { const d = JT[i], x = i * w, g = JT[floor(i / 5)], b = (d.a - 0.5) * 40 + (g.b - 0.5) * 26, pu = (0.62 + 0.38 * sin(TAU * (t * 2 - x / 960))) * b + 16 * sin(TAU * (t + g.c)), y0 = fr(t + 0.25) * PH * (floor(x / PW) % 2 ? 1 : 1), sx = (x % PW) * 2; for (const [o, a] of [[0, 1], [15 * d.d + 7, 0.5], [-15 * d.e - 7, 0.33]]) { c.globalAlpha = a; for (let y = y0 + pu + o - PH * 2; y < H; y += PH) if (y > -PH) c.drawImage(im, sx, 0, w * 2, PH * 2, x, y, w + 0.3, PH + 0.3); } } c.globalAlpha = 1; };
const FG = (c) => { const r = mulberry32(9); for (let x = 0; x < W; x += 4) { c.fillStyle = `rgba(${r() > 0.5 ? '255,240,220' : '20,0,20'},${0.04 + r() * 0.1})`; c.fillRect(x, 0, 2, H); } for (let y = 0; y < H; y += 7) { c.fillStyle = 'rgba(30,0,20,0.1)'; c.fillRect(0, y, W, 2); } };
export const G0965IkatGrain = () => <Scene d={DRAW} fg={FG} />;
