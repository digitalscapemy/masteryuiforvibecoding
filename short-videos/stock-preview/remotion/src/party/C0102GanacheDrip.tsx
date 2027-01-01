import React from 'react';
import {H, TAU, W} from '../lib';
import {Cv, el, fillAll, lg, mk, mod, put, rg, rr, sh, sm} from './C0001TissueSquares';

/** Dekat: ganache gelap menitis di sisi kek krim merah jambu, setiap titisan berkitar. */
const N = 17, D = mk(N, 1021, (r, i) => ({x: 90 + i * 108 + (r() - 0.5) * 34, L: 210 + r() * 330, w: 25 + r() * 16, p: r()}));
const PR = '#3a1a12';
export const C0102GanacheDrip: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, 430, '#ffc4d4', '#ffdbe5')); k.fillStyle = lg(k, 0, 0, W, 0, '#e9799a', '#ff9fb9', '#ffb7cb', '#ff9db8', '#d9688b'); k.fillRect(0, 430, W, 650); for (let i = 0; i < 9; i++) { const y = 500 + i * 70; k.fillStyle = 'rgba(190,60,100,.13)'; k.fillRect(0, y, W, 8); k.fillStyle = 'rgba(255,255,255,.2)'; k.fillRect(0, y + 8, W, 6); } });
  // muka atas ganache: elips lebar dengan kilau bergerak
  c.beginPath(); c.ellipse(W / 2, 430, 1120, 150, 0, 0, TAU); c.fillStyle = lg(c, 0, 290, 0, 580, '#6b3626', '#4a2317', PR); c.fill(); c.save(); c.clip(); for (let i = 0; i < 3; i++) { const x = mod(i / 3 + t) * (W + 900) - 450; c.beginPath(); c.ellipse(x, 372 + i * 24, 260, 15, 0, 0, TAU); c.fillStyle = `rgba(255,214,190,${0.22 - i * 0.04})`; c.fill(); } c.restore();
  const len = (o: (typeof D)[0]) => { const q = mod(t + o.p), g = sm(0, 0.55, q), rt = sm(0.78, 1, q); return 60 + o.L * g * (1 - rt); };
  const pth = (dx: number, dy: number) => { c.beginPath(); c.moveTo(-60, 380); c.lineTo(-60, 560 + dy); D.forEach((o, i) => { const y0 = 552 - 44 * Math.sin((o.x / W) * Math.PI) * -1 - 20, l = len(o), w = o.w; c.bezierCurveTo(o.x - 54 + dx, y0 + dy, o.x - w * 1.05 + dx, y0 + 10 + dy, o.x - w + dx, y0 + 46 + dy); c.lineTo(o.x - w * 1.06 + dx, y0 + l + dy); c.bezierCurveTo(o.x - w * 1.25 + dx, y0 + l + w * 1.9 + dy, o.x + w * 1.25 + dx, y0 + l + w * 1.9 + dy, o.x + w * 1.06 + dx, y0 + l + dy); c.lineTo(o.x + w + dx, y0 + 46 + dy); void i; }); c.lineTo(W + 60, 560 + dy); c.lineTo(W + 60, 380); c.closePath(); };
  pth(9, 14); c.fillStyle = 'rgba(140,30,60,.28)'; c.fill(); pth(0, 0); c.fillStyle = lg(c, 0, 430, 0, 1080, '#53281b', '#3f1c13', '#351610'); c.fill();
  for (const o of D) { const y0 = 532 + 44 * Math.sin((o.x / W) * Math.PI), l = len(o), w = o.w; rr(c, o.x - w * 0.62, y0 + 20, w * 0.34, Math.max(20, l - 10), w * 0.17, 'rgba(255,206,184,.5)'); el(c, o.x, y0 + l + w * 0.35, w * 0.98, w * 1.05, rg(c, o.x - w * 0.35, y0 + l, w * 1.5, 'rgba(150,80,58,.95)', 'rgba(70,32,22,.5)', 'rgba(58,26,18,0)')); el(c, o.x - w * 0.36, y0 + l + w * 0.1, w * 0.22, w * 0.34, 'rgba(255,240,230,.9)'); }
  c.lineWidth = 10; c.strokeStyle = 'rgba(255,214,190,.32)'; c.beginPath(); c.ellipse(W / 2, 424, 1110, 142, 0, 0.35, Math.PI - 0.35); c.stroke();
  // strawberi + blok coklat di atas muka kek
  put(c, 's', (k) => { for (const [x, y, s, a] of [[1250, 350, 1.1, 0.2], [1420, 372, 1.35, -0.25], [1590, 352, 1, 0.35]] as const) { k.save(); k.translate(x, y); k.rotate(a); k.scale(s, s); el(k, 14, 74, 84, 17, 'rgba(20,5,0,.5)'); k.beginPath(); k.moveTo(0, 84); k.bezierCurveTo(-96, 30, -88, -66, 0, -58); k.bezierCurveTo(88, -66, 96, 30, 0, 84); k.fillStyle = rg(k, -26, -24, 120, '#ff8a86', '#e8303a', '#a3141f'); k.fill(); for (let i = 0; i < 22; i++) { const u = ((i * 0.618) % 1) * 130 - 65, v = ((i * 0.7548) % 1) * 116 - 44; if (Math.abs(u) > 70 - Math.max(0, v) * 0.85) continue; el(k, u, v, 3.4, 5, '#ffd98a'); } for (let i = 0; i < 6; i++) { k.save(); k.translate(0, -56); k.rotate(-1.3 + i * 0.52); k.beginPath(); k.moveTo(0, 6); k.quadraticCurveTo(-15, -24, 0, -50); k.quadraticCurveTo(15, -24, 0, 6); k.fillStyle = i % 2 ? '#4f9f4a' : '#6fbd5e'; k.fill(); k.restore(); } k.restore(); } }); void sh; void H;
}} />;
