import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {rgba, Cv, mix, mod, sprite, word} from './kit0104';
/** Papan hitam kafe: 2028 kapur, cawan, wap dan bintang; garis bergetar seperti dilukis semula. */
const G = word({y: 285, h: 330, font: 'round', gap: 44});
const chalk = (c: CanvasRenderingContext2D, pts: {x: number; y: number}[], w: number, col: string, r: () => number, den = 1) => { for (let i = 1; i < pts.length; i++) { const A = pts[i - 1], B = pts[i], L = Math.hypot(B.x - A.x, B.y - A.y), n = Math.ceil(L * den); for (let k = 0; k < n; k++) { const f = k / n, q = (r() + r() - 1) * w * 0.5; c.fillStyle = rgba(col, 0.25 + r() * 0.65); const s = 0.8 + r() * 2.1; c.fillRect(mix(A.x, B.x, f) + q + (r() - 0.5) * 2, mix(A.y, B.y, f) + (r() - 0.5) * w, s, s); } } };
const arc = (x: number, y: number, a: number, b: number, s = 0, e = TAU) => Array.from({length: 50}, (_, i) => { const q = s + ((e - s) * i) / 49; return {x: x + Math.cos(q) * a, y: y + Math.sin(q) * b}; });
const board = (v: number) => sprite('cb' + v, W, H, (c) => {
  const r = mulberry32(v * 31 + 7), off = (p: {x: number; y: number; a: number}[], k: number) => p.map((q) => ({x: q.x - Math.sin(q.a) * k + (r() - 0.5) * 1.6, y: q.y + Math.cos(q.a) * k + (r() - 0.5) * 1.6}));
  for (const g of G) { const p = g.pts(6), yl = g.i % 2 ? '#ffd866' : '#ffffff'; for (let k = -24; k <= 24; k += 8) chalk(c, off(p, k), 10, yl, r, 1.7); chalk(c, off(p, -42), 4, '#9fd8cf', r, 1.6); chalk(c, off(p, 42), 4, '#9fd8cf', r, 1.6); }
  for (const s of [1, -1]) { for (let i = 0; i < 13; i++) { const x = 960 + s * (70 + i * 54), y = 790 + Math.sin(i * 0.5) * 12; chalk(c, arc(x, y - 16, 20, 9, 0.3, 5.6), 3, '#b7e0a0', r, 1.5); chalk(c, arc(x + s * 20, y + 16, 20, 9, 0.3, 5.6), 3, '#b7e0a0', r, 1.5); } chalk(c, [{x: 960 + s * 46, y: 790}, {x: 960 + s * 760, y: 800}], 3, '#ffffff', r); }
  chalk(c, arc(960, 790, 26, 26), 4, '#ff9d8a', r, 1.6); chalk(c, arc(960, 790, 12, 12), 5, '#ff9d8a', r, 1.6);
  for (const X of [300, 1620]) { chalk(c, arc(X, 890, 84, 16), 4, '#ffffff', r, 1.5); chalk(c, arc(X, 892, 84, 92, 0.05, Math.PI - 0.05), 5, '#ffffff', r, 1.5); chalk(c, arc(X + (X < 900 ? 96 : -96), 920, 30, 26), 5, '#ffffff', r, 1.5); chalk(c, arc(X, 992, 126, 14, 0, Math.PI), 4, '#ffffff', r, 1.5); chalk(c, arc(X, 892, 60, 8), 7, '#d9a066', r, 1.4); }
  for (let i = 0; i < 20; i++) { const x = 170 + i * 84, y = 150 + 46 * Math.sin(i * 1.7), R = 12 + (i % 3) * 7; for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI; chalk(c, [{x: x - Math.cos(a) * R, y: y - Math.sin(a) * R}, {x: x + Math.cos(a) * R, y: y + Math.sin(a) * R}], 2.5, ['#ffffff', '#ffd866', '#ff9d8a', '#9fd8cf'][i % 4], r, 1.6); } }
});
const draw = (c: CanvasRenderingContext2D, t: number) => {
  c.drawImage(sprite('cbg', W, H, (x) => { x.fillStyle = '#6b4023'; x.fillRect(0, 0, W, H); x.fillStyle = '#8c5831'; x.fillRect(0, 0, W, 16); x.fillRect(0, 0, 16, H); x.fillStyle = '#23302c'; x.fillRect(46, 46, W - 92, H - 92); const r = mulberry32(9); for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(230,240,235,${0.015 + r() * 0.03})`; x.lineWidth = 40 + r() * 90; x.beginPath(); const y = 80 + r() * 900; x.moveTo(100 + r() * 600, y); x.quadraticCurveTo(960, y + (r() - 0.5) * 300, 1100 + r() * 700, y + (r() - 0.5) * 140); x.stroke(); } x.strokeStyle = 'rgba(0,0,0,.5)'; x.lineWidth = 12; x.strokeRect(50, 50, W - 100, H - 100); }), 0, 0, W, H);
  c.drawImage(board(Math.floor(mod(t) * 48) % 4), 0, 0, W, H);
  const r = mulberry32(3); for (const X of [300, 1620]) for (const o of [-34, 0, 34]) chalk(c, Array.from({length: 26}, (_, j) => ({x: X + o + Math.sin(j * 0.42 - TAU * (t * 3 + o)) * (5 + j * 0.5), y: 862 - j * 6})), 5, '#ffffff', r, 1);
};
export const N0026ChalkMenu: React.FC = () => <Cv draw={draw} />;
