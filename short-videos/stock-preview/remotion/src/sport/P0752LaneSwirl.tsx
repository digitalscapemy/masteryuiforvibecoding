import React from 'react';
import {TAU, useT} from '../lib';
import {Cv, mix, seq} from './P0601StartCorral';

const A0 = mix('#c8472c', '#c8472c', 0);
/** Lorong balapan cair: garis putih mengikut medan pusaran. */
export const P0752LaneSwirl: React.FC = () => <Cv draw={(c, t) => {
  c.fillStyle = A0; c.fillRect(0, 0, 1920, 1080);
  const V = [[520, 400, 330, 1], [1390, 660, 380, -1], [960, 1160, 250, 1], [1700, 80, 260, 1]];
  const wp = (x: number, y: number): [number, number] => { let X = x, Y = y; V.forEach(([a, b, r, s], i) => { const vx = a + 46 * Math.cos(TAU * (t + i * 0.27)), vy = b + 40 * Math.sin(TAU * (t + i * 0.27)), dx = X - vx, dy = Y - vy, q = s * (2.5 + 0.5 * Math.sin(TAU * (t + i * 0.2))) * Math.exp(-(dx * dx + dy * dy) / (r * r)), C = Math.cos(q), S = Math.sin(q); X = vx + dx * C - dy * S; Y = vy + dx * S + dy * C; }); return [X + 14 * Math.sin(TAU * (y / 500 + t)), Y + 24 * Math.sin(TAU * (x / 900 - t))]; };
  const LW = 76, N = 24, off = ((t * 2) % 1) * LW * 2, rows = seq(N + 1, (j) => seq(121, (i) => wp(-160 + i * 18.7, -380 + j * LW + off)));
  const COL = ['#c8472c', '#b53a22'];
  for (let j = 0; j < N; j++) { const a = rows[j], b = rows[j + 1]; c.fillStyle = COL[j % 2]; c.beginPath(); a.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); for (let i = 120; i >= 0; i--) c.lineTo(b[i][0], b[i][1]); c.fill();
    // lipatan cahaya ikut kelengkungan
    for (let i = 2; i < 118; i += 2) { const dx = a[i + 2][0] - a[i][0], dy = a[i + 2][1] - a[i][1], sh = Math.sin(Math.atan2(dy, dx) * 2 + 0.6); c.fillStyle = sh > 0 ? `rgba(255,190,150,${0.27 * sh})` : `rgba(70,10,10,${-0.36 * sh})`; c.beginPath(); c.moveTo(a[i][0], a[i][1]); c.lineTo(a[i + 2][0], a[i + 2][1]); c.lineTo(b[i + 2][0], b[i + 2][1]); c.lineTo(b[i][0], b[i][1]); c.fill(); } }
  c.lineJoin = 'round'; rows.forEach((a) => { c.strokeStyle = 'rgba(60,8,8,.35)'; c.lineWidth = 10; c.beginPath(); a.forEach((p, i) => (i ? c.lineTo(p[0] + 3, p[1] + 5) : c.moveTo(p[0] + 3, p[1] + 5))); c.stroke(); c.strokeStyle = '#fff6ec'; c.lineWidth = 8; c.beginPath(); a.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.stroke(); });
  // butir getah
  for (let i = 0; i < 1400; i++) { const x = (i * 0.618034 % 1) * 1920, y = (i * 0.754877 % 1) * 1080; c.fillStyle = i % 2 ? 'rgba(255,200,170,.16)' : 'rgba(50,6,6,.18)'; c.fillRect(x, y, 2.5, 2.5); }
}} />;
