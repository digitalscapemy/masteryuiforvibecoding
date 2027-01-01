import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, put, sprite, word} from './kit0104';
/** Maki disusun jadi 2028 atas papan batu; gulungan berputar bergelombang. */
const R = 43, G = word({y: 265, h: 430, font: 'geo', gap: 44}), P = G.flatMap((g) => { const a = g.pts(R * 2.02); return (g.ch === '2' ? a : a.slice(0, -1)).map((p) => ({...p, i: g.i})); });
const KIND = [['#f58a5b', '#ffb48c'], ['#7fb54a', '#b6da78'], ['#f6c944', '#ffe48a'], ['#d8434e', '#f2868a']];
const maki = (k: number) => sprite('mk' + k, 124, 124, (c) => {
  c.translate(62, 62); const r = mulberry32(k + 3);
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(5, 8, 51, 0, TAU); c.fill(); c.fillStyle = '#122018'; c.beginPath(); c.arc(0, 0, 51, 0, TAU); c.fill(); c.strokeStyle = '#3c5b44'; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, 48.5, 3.3, 5.2); c.stroke();
  c.fillStyle = '#efe9da'; c.beginPath(); c.arc(0, 0, 45, 0, TAU); c.fill();
  for (let i = 0; i < 150; i++) { const a = r() * TAU, d = 20 + r() * 23; c.save(); c.translate(Math.cos(a) * d, Math.sin(a) * d); c.rotate(r() * 6); c.fillStyle = ['#fffdf6', '#fbf6ea', '#e2dac6'][i % 3]; c.beginPath(); c.ellipse(0, 0, 4.6, 2.5, 0, 0, TAU); c.fill(); c.restore(); }
  c.fillStyle = KIND[k][0]; c.beginPath(); c.roundRect(-19, -16, 38, 32, 11); c.fill(); c.strokeStyle = KIND[k][1]; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-15 + i * 11, -12); c.quadraticCurveTo(-7 + i * 11, 0, -15 + i * 11, 12); c.stroke(); }
});
const draw = (c: CanvasRenderingContext2D, t: number) => {
  const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#3b4247'); g.addColorStop(1, '#20252a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.drawImage(sprite('slate5', W, H, (x) => { const r = mulberry32(8); for (let i = 0; i < 900; i++) { x.strokeStyle = `rgba(${r() > 0.5 ? '255,255,255' : '0,0,0'},${0.02 + r() * 0.05})`; x.lineWidth = 1 + r() * 2; const X = r() * W, Y = r() * H, l = 30 + r() * 220; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + l / 2, Y + r() * 14 - 7, X + l, Y + r() * 10); x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(255, 905, 1440, 20); x.save(); x.translate(960, 890); x.rotate(-0.012); x.fillStyle = '#b5352c'; x.beginPath(); x.roundRect(-720, -12, 1440, 15, 8); x.fill(); x.fillStyle = '#d9584a'; x.fillRect(-715, -11, 1420, 4); x.rotate(0.02); x.fillStyle = '#b5352c'; x.beginPath(); x.roundRect(-710, 18, 1430, 15, 8); x.fill(); x.fillStyle = '#e8c27a'; x.fillRect(560, 18, 14, 15); x.fillRect(590, 18, 6, 15); x.restore();
  }), 0, 0, W, H);
  for (const p of P) { const q = wave(t, 1, -p.x / 1900), b = Math.max(0, wave(t, 2, -p.x / 1900)); put(c, maki((p.i + (Math.round(p.u * 40) % 3)) % 4), p.x, p.y - b * 10, q * 1.5, 0.86 + b * 0.07); }
  for (const [x, y, s] of [[140, 120, 1], [1775, 935, 1]]) { c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.arc(x + 6, y + 10, 66 * s, 0, TAU); c.fill(); for (let i = 0; i < 9; i++) { c.fillStyle = ['#8fbf4d', '#a9d263', '#7cac3d'][i % 3]; c.beginPath(); c.arc(x + Math.cos(i * 2.4) * (46 - i * 5) * s, y + Math.sin(i * 2.4) * (46 - i * 5) * s, (34 - i * 2) * s, 0, TAU); c.fill(); } }
  for (let i = 0; i < 6; i++) { const a = i * 0.5 + wave(t, 1, i * 0.1) * 0.08; c.save(); c.translate(1740, 125); c.rotate(a); c.fillStyle = i % 2 ? '#f7b9a8' : '#fbd3c4'; c.beginPath(); c.ellipse(20, 0, 76 - i * 7, 34, 0, 0, TAU); c.fill(); c.strokeStyle = '#eea08d'; c.lineWidth = 2; c.stroke(); c.restore(); }
};
export const N0005SushiMaki: React.FC = () => <Cv draw={draw} />;
