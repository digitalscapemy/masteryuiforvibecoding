import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {at, Cv, el, fillAll, flip, lg, mix, mod, put, rg, sh, sm, X} from './C0001TissueSquares';

/** Daun eukaliptus ditebuk; cakera daun berpusar keluar dari lubang. */
const r = mulberry32(58), G = ['#8fae94', '#6f957b', '#b3c7a8', '#5d8570', '#a3b99a'];
const L = [[120, 210, 0.5, 1.5], [330, 520, -0.35, 1.9], [70, 800, 0.25, 1.6], [640, 130, 1.1, 1.25], [520, 930, -0.9, 1.35]].map(([x, y, a, s], i) => ({x, y, a, s, c: G[i], h: [[-70, 0], [-20, -32], [-15, 34], [40, -26], [45, 28], [95, 4]]}));
const src = L.flatMap((l) => l.h.map(([u, v]) => [l.x + l.s * (u * Math.cos(l.a) - v * Math.sin(l.a)), l.y + l.s * (u * Math.sin(l.a) + v * Math.cos(l.a))]));
const D = Array.from({length: 150}, () => ({s: src[Math.floor(r() * src.length)], p: r(), e: [700 + r() * 1400, r() * 1500 - 200], R: 40 + r() * 120, a: r() * TAU, c: G[Math.floor(r() * 5)], z: 12 + r() * 11, k: 1 + Math.floor(r() * 3)}));
const leaf = (c: X, l: (typeof L)[0]) => { c.beginPath(); c.moveTo(-170, 0); c.bezierCurveTo(-120, -85, 60, -95, 165, 0); c.bezierCurveTo(60, 95, -120, 85, -170, 0); l.h.forEach(([u, v]) => { c.moveTo(u + 12, v); c.arc(u, v, 12, 0, TAU, true); }); };
export const C0005EucalyptusPunch: React.FC = () => <Cv d={(c, t) => {
  put(c, 'bg5', (k) => { fillAll(k, lg(k, 0, 0, W, H, '#f6f0e3', '#ece3d0')); for (let i = 0; i < W; i += 4) { k.fillStyle = `rgba(120,100,70,${0.02 + r() * 0.05})`; k.fillRect(i, 0, 1.6, H); } for (let i = 0; i < H; i += 4) { k.fillStyle = `rgba(255,255,255,${0.04 + r() * 0.12})`; k.fillRect(0, i, W, 1.6); } fillAll(k, rg(k, 500, 300, 1700, 'rgba(255,250,235,.35)', 'rgba(255,250,235,0)', 'rgba(110,90,60,.16)')); });
  for (const l of L) { const b = 0.03 * wave(t, 1, l.x / 700);
    at(c, l.x + 14, l.y + 22, l.a + b, l.s, () => { leaf(c, l); c.fillStyle = 'rgba(80,70,45,.2)'; c.fill('evenodd'); });
    at(c, l.x, l.y, l.a + b, l.s, () => { leaf(c, l); c.fillStyle = lg(c, -150, -70, 150, 80, sh(l.c, 0.28), l.c, sh(l.c, -0.16)); c.fill('evenodd'); c.lineWidth = 1.3; c.strokeStyle = sh(l.c, -0.35, 0.7); c.stroke(); c.save(); c.clip('evenodd'); c.strokeStyle = sh(l.c, 0.45, 0.75); c.lineWidth = 3; c.beginPath(); c.moveTo(-170, 0); c.lineTo(165, 0); c.stroke(); c.lineWidth = 1; for (let i = -7; i < 8; i++) for (const s of [-1, 1]) { c.beginPath(); c.moveTo(i * 21, 0); c.quadraticCurveTo(i * 21 + 25, s * 32, i * 21 + 62, s * 72); c.stroke(); } c.restore(); c.strokeStyle = sh(l.c, -0.3); c.lineWidth = 6; c.beginPath(); c.moveTo(-170, 0); c.quadraticCurveTo(-210, 6, -250, 30); c.stroke(); });
  }
  for (const o of D) {
    const q = mod(t + o.p), e = q ** 0.8, sp = Math.sin(q * Math.PI), x = o.s[0] + (o.e[0] - o.s[0]) * e + o.R * sp * Math.cos(o.a + TAU * 2 * q), y = o.s[1] + (o.e[1] - o.s[1]) * e + o.R * sp * Math.sin(o.a + TAU * 2 * q), al = sm(0, 0.04, q) * (1 - sm(0.86, 1, q)), h = 8 + 34 * sp, tl = TAU * o.k * q, s = o.z * (1 + 0.5 * sp) / 12;
    if (x > W + 60) continue;
    c.globalAlpha = al; el(c, x + h * 0.5, y + h, 12 * s, 12 * s * Math.max(0.2, Math.abs(Math.cos(tl))), 'rgba(80,70,45,.16)', o.a);
    flip(c, x, y, o.a, tl, 0.6, s, () => { el(c, 0, 0, 12, 12, Math.cos(tl) > 0 ? lg(c, -10, -10, 10, 10, sh(o.c, 0.25), sh(o.c, -0.1)) : mix(o.c, '#e7e6cf', 0.45)); c.strokeStyle = sh(o.c, 0.45, 0.7); c.lineWidth = 1; c.beginPath(); c.moveTo(-11, 2); c.lineTo(11, -2); c.moveTo(-2, 1); c.lineTo(5, 9); c.moveTo(0, 0); c.lineTo(6, -9); c.stroke(); });
    c.globalAlpha = 1;
  }
}} />;
