import React from 'react';
import {TAU, useT} from '../lib';
import {clamp, Cv, fr, seq} from './P0601StartCorral';

/** Kawanan zebra sebagai jalur optik; siluet kepala terbentuk daripada anjakan fasa jalur. */
const ZB = seq(6, (i) => ({x: 90 + i * 330, y: i % 2 ? 560 : 430, s: i % 2 ? 1.25 : 1.05}));
export const P0722ZebraMassStart: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, 1920, 1080);
  const K = '#101014', wob = (x: number, y: number) => 30 * Math.sin(TAU * (x / 760 - 2 * t)) + 16 * Math.sin(TAU * (y / 420 + x / 1200 + t));
  // latar: jalur mendatar beralun
  c.fillStyle = K; const P = 54; for (let j = -2; j < 24; j++) { const y0 = j * P + fr(t * 2) * P * 0; c.beginPath(); for (let x = 0; x <= 1920; x += 24) c.lineTo(x, y0 + wob(x, y0) * 0.6); for (let x = 1920; x >= 0; x -= 24) c.lineTo(x, y0 + P * (0.46 + 0.14 * Math.sin(TAU * (x / 900 - t))) + wob(x, y0) * 0.6); c.fill(); }
  // zebra: badan dijejak, diisi putih lalu jalur menegak melengkung
  const zebra = (z: {x: number; y: number; s: number}, i: number) => {
    const a = TAU * (8 * t + i * 0.19), hop = -20 * Math.sin(a), nod = 0.07 * Math.sin(a + 0.8); c.save(); c.translate(z.x + 22 * Math.sin(TAU * (t + i / 6)), z.y + hop); c.scale(z.s, z.s);
    const leg = (x: number, q: number, f: number) => { const s1 = Math.sin(a + q), u = Math.max(0, Math.cos(a + q)), kx = x + 60 * s1, ky = 200 - 30 * u, fx = kx + 50 * s1 - f * 60 * u, fy = 340 - 110 * u; c.lineCap = 'round'; c.lineJoin = 'round'; for (const [w, col] of [[52, '#fbfaf6'], [40, K], [28, '#fbfaf6']] as const) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, 110); c.lineTo(kx, ky); c.stroke(); c.lineWidth = w * 0.72; c.beginPath(); c.moveTo(kx, ky); c.lineTo(fx, fy); c.stroke(); } c.strokeStyle = K; c.lineWidth = 12; for (let k = 0; k < 4; k++) { const e = 0.2 + k * 0.22, X = x + (kx - x) * e, Y = 110 + (ky - 110) * e; c.beginPath(); c.moveTo(X - 13, Y - 4); c.lineTo(X + 13, Y + 4); c.stroke(); } c.fillStyle = K; c.beginPath(); c.ellipse(fx + 8, fy + 6, 24, 13, 0, 0, TAU); c.fill(); };
    leg(-118, 0.5, 1); leg(118, Math.PI + 0.5, -1);
    c.strokeStyle = K; c.lineWidth = 15; c.beginPath(); c.moveTo(-190, 30); c.quadraticCurveTo(-250, 20 + 40 * Math.sin(a), -290, 70 + 60 * Math.sin(a + 0.7)); c.stroke();
    const body = new Path2D('M-196 40C-204 -40 -130 -66 -40 -56C40 -46 90 -70 128 -110C160 -150 176 -210 214 -262C232 -290 262 -292 274 -262L352 -196C372 -178 362 -144 336 -146C300 -150 274 -160 258 -150C236 -110 226 -30 196 40C186 110 120 130 20 124C-80 130 -186 120 -196 40Z');
    c.save(); c.rotate(nod); c.lineWidth = 17; c.strokeStyle = '#fbfaf6'; c.stroke(body); c.fillStyle = '#fbfaf6'; c.fill(body); c.save(); c.clip(body); c.fillStyle = K;
    for (let k = 0; k < 20; k++) { const x = -210 + k * 31 + 7 * Math.sin(a + k * 0.5), w = 9 + 6 * Math.sin(k * 1.7); c.beginPath(); c.moveTo(x - w, 150); c.bezierCurveTo(x + 8 - w, 60, x + 30 - w, 0, x + 10 + k * 3 - w, -300); c.lineTo(x + 10 + k * 3 + w * 0.7, -300); c.bezierCurveTo(x + 30 + w, 0, x + 8 + w, 60, x + w, 150); c.fill(); }
    c.fillStyle = K; c.beginPath(); c.ellipse(350, -164, 36, 30, 0.5, 0, TAU); c.fill(); c.restore(); c.strokeStyle = K; c.lineWidth = 7; c.stroke(body);
    // surai tegak, telinga, mata
    c.fillStyle = '#e0322b'; c.beginPath(); c.moveTo(84, -76); for (let k = 0; k <= 12; k++) { const u = k / 12, x = 84 + 132 * u, y = -76 - 190 * u; c.lineTo(x - 26 - 9 * Math.sin(a + k), y - 16); c.lineTo(x + 7, y - 6); } c.lineTo(222, -262); c.fill(); c.fillStyle = '#fbfaf6'; c.strokeStyle = K; c.lineWidth = 7; c.beginPath(); c.moveTo(216, -262); c.quadraticCurveTo(214, -320, 240, -334); c.quadraticCurveTo(262, -310, 248, -272); c.closePath(); c.fill(); c.stroke(); c.fillStyle = K; c.beginPath(); c.arc(284, -214, 9, 0, TAU); c.fill(); c.restore();
    leg(-150, Math.PI + 0.1, 1); leg(150, 0.1, -1); c.restore();
  };
  ZB.map((z, i) => ({z, i})).sort((a, b) => a.z.y - b.z.y).forEach(({z, i}) => zebra(z, i));
  c.fillStyle = '#e0322b'; for (let k = 0; k < 9; k++) { const u = fr(t * 3 + k / 9), x = 2100 - u * 2400, y = 90 + ((k * 197) % 900); c.globalAlpha = clamp(1); c.fillRect(x, y, 170 + (k % 3) * 80, 10); } c.globalAlpha = 1;
}} />;
