// @ts-nocheck
import React from 'react';
import {W, H, TAU, mulberry32} from '../lib';
import {Scene, sin, cos, cl, sh, pal, LG, once, fill} from './G0801CaneRollers';

/* medan aliran: ribuan garis melentur seperti barli */
const SB = once(() => { const r = mulberry32(7), o = []; for (let j = 0; j < 46; j++) for (let i = 0; i < 78; i++) o.push([(i + r()) * 25 - 20, (j + r()) * 27 - 30, r(), r()]); return o; });
const CL = ['#e9d89a', '#cdb96a', '#a9b98a', '#7f9a72', '#f6edc4', '#5f7f62'];
const BG = (c) => fill(c, LG(c, 0, 0, W, H, '#12281f', '#1b3a2c', '#0e1f1a'));
const DRAW = (c, t) => { const T0 = TAU * t, g = (x, y) => 1.5 * sin(x / 420 + 0.9 * sin(T0) + y / 610) + 1.0 * cos(y / 300 - x / 800 + 0.9 * cos(T0)) + 0.5 * sin((x + y) / 260 - T0) - 0.5; SB().forEach(([x0, y0, a, b]) => { let x = x0, y = y0; const p = [[x, y]]; for (let i = 0; i < 5; i++) { const q = g(x, y); x += 15 * cos(q); y += 15 * sin(q); p.push([x, y]); } const q = g(x, y), v = 0.5 + 0.5 * sin(q * 1.3 + 0.4), k = pal(CL, cl(v * 0.75 + a * 0.25)); c.strokeStyle = k; c.lineWidth = 1.5 + b * 1.8; c.globalAlpha = 0.5 + 0.5 * v; c.beginPath(); c.moveTo(...p[0]); c.bezierCurveTo(...p[1], ...p[2], ...p[3]); c.lineTo(...p[5]); c.stroke(); if (b > 0.42) { c.globalAlpha = 0.95; c.fillStyle = sh(k, 0.14); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { const u = 1 + i * 6.2, X = x + u * cos(q) - s * 2.8 * sin(q), Y = y + u * sin(q) + s * 2.8 * cos(q); c.beginPath(); c.ellipse(X, Y, 4.6, 2.1, q + s * 0.35, 0, TAU); c.fill(); } c.lineWidth = 0.9; c.beginPath(); for (const s of [-0.16, 0, 0.16]) { c.moveTo(x + 20 * cos(q), y + 20 * sin(q)); c.lineTo(x + 46 * cos(q + s), y + 46 * sin(q + s)); } c.stroke(); } }); c.globalAlpha = 1; };
export const G0975FlowBarley = () => <Scene bg={BG} d={DRAW} />;
