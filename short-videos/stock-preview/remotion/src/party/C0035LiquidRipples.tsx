import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {cl, Cv, el, fillAll, flip, lg, mod, put, rg, sh, sm} from './C0001TissueSquares';

/** Cebisan mendarat atas cecair merah jambu berkilat, riak bulat dengan kilauan. */
const C = ['#ffffff', '#ffd76a', '#ff5f9e', '#9be0e8', '#c9a3ff'], r = mulberry32(351);
const A: {x: number; y: number; p: number; s: number; c: string; a: number; k: number}[] = [];
for (let i = 0; i < 30; i++) { const y = 330 + ((i * 0.7548) % 1) * 740, x = 60 + ((i * 0.618) % 1) * 1380; A.push({x, y, p: r(), s: (0.55 + ((y - 330) / 740) * 0.75) * (0.8 + r() * 0.4), c: C[i % 5], a: r() * TAU, k: i % 3}); }
A.sort((a, b) => a.y - b.y);
export const C0035LiquidRipples: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#ffdbe6', '#ffafc8', '#ff86ad', '#f76a98')); k.save(); k.translate(1500, 300); k.scale(1, 0.34); el(k, 0, 0, 900, 900, rg(k, 0, 0, 900, 'rgba(255,255,255,.75)', 'rgba(255,255,255,0)')); k.restore(); });
  for (let i = 0; i < 26; i++) { const d = i / 26, y = 250 + d * d * 840; c.strokeStyle = `rgba(255,255,255,${0.1 + 0.1 * Math.sin(TAU * (t + i * 0.37))})`; c.lineWidth = 2 + d * 7; c.beginPath(); for (let j = 0; j <= 24; j++) { const x = j * 82 - 20; c.lineTo(x, y + (4 + 12 * d) * Math.sin(x / (160 + 190 * d) + i * 2.1 + TAU * t * (i % 2 ? 1 : -1))); } c.stroke(); }
  for (const o of A) { const q = mod(t * 2 + o.p), h = 0.34; if (q > h) { const u = (q - h) / (1 - h); for (let j = 0; j < 4; j++) { const v = u - j * 0.1; if (v <= 0) continue; const R = 260 * o.s * v ** 0.75, al = (1 - u) ** 1.3 * (1 - j * 0.18) * sm(0, 0.06, v); c.save(); c.translate(o.x, o.y); c.scale(1, 0.34); c.lineWidth = (13 - j * 2) * o.s * (1 - v * 0.6); c.strokeStyle = `rgba(214,60,120,${0.5 * al})`; c.beginPath(); c.arc(0, 9 * o.s, R, 0, TAU); c.stroke(); c.strokeStyle = `rgba(255,255,255,${0.9 * al})`; c.beginPath(); c.arc(0, 0, R, 0, TAU); c.stroke(); c.restore(); } } }
  for (const o of A) { const q = mod(t * 2 + o.p), h = 0.34, u = q / h, sz = 27 * o.s, dr = (x: number, y: number, a: number, al: number, sq: number) => { c.globalAlpha = al; flip(c, x, y, o.a * (q < h ? 1 : 0.2), a, q < h ? 0 : o.a, 1, () => { c.fillStyle = sh(o.c, 0.15 * Math.cos(a)); if (o.k === 0) { c.beginPath(); c.arc(0, 0, sz, 0, TAU); c.fill(); } else if (o.k === 1) c.fillRect(-sz, -sz * 0.7, sz * 2, sz * 1.4); else { c.beginPath(); c.moveTo(0, -sz * 1.1); c.lineTo(sz, sz * 0.8); c.lineTo(-sz, sz * 0.8); c.fill(); } }); c.globalAlpha = 1; void sq; };
    if (q < h) { c.save(); c.translate(o.x, o.y); c.scale(1, 0.34); const R = 30 * o.s * (1 + 2 * (1 - u)); el(c, 0, 0, R, R, `rgba(190,40,100,${0.34 * u * u})`); c.restore(); dr(o.x + 30 * Math.sin(u * 5 + o.a) * (1 - u), o.y - (1 - u * u) * 900 * o.s, TAU * (1 - u) * 1.5 + 1.2, cl(u * 6), 1); }
    else { const v = (q - h) / (1 - h), al = 1 - sm(0.3, 0.75, v); if (al > 0) { dr(o.x, o.y + 3 * Math.sin(v * 20) * (1 - v) * 3, 1.2, al, 1); if (v < 0.16) for (let j = 0; j < 7; j++) { const g = (j / 7) * TAU + o.a, w = v / 0.16, x = o.x + 62 * o.s * w * Math.cos(g), y = o.y + 20 * o.s * w * Math.sin(g) - 150 * o.s * w * (1 - w); el(c, x, y, 6 * o.s * (1 - w * 0.6), 6 * o.s * (1 - w * 0.6), '#ffe3ee'); } } } }
}} />;
