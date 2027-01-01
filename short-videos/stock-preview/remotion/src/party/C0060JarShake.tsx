import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bit, Cv, el, fillAll, grain, lerp, lg, mk, mod, put, rg, rr, sm} from './C0001TissueSquares';

/** Balang kaca digoncang: isi berpusar, kemudian mendap semula. */
const CX = 1260, K = ['#ff5f7e', '#ffc93f', '#4bb3f0', '#62c98f', '#ffffff', '#b27bea'];
const A = mk(520, 601, (r) => { const h = r(), x = (r() * 2 - 1) * 0.94; return {x, h, z: r(), c: K[Math.floor(r() * 6)], a: r() * TAU, k: Math.floor(r() * 4), s: 9 + r() * 9, R: 0.25 + r() * 0.72, up: r(), d: r(), f: 1 + Math.floor(r() * 3), g: r() * TAU}; }).sort((a, b) => a.z - b.z);
export const C0060JarShake: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.3);
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#a9d3ec', '#d5e9f2', '#f2eede')); el(k, 300, 250, 620, 620, rg(k, 300, 250, 620, 'rgba(255,250,225,.95)', 'rgba(255,245,215,.3)', 'rgba(255,245,215,0)')); for (let i = 0; i < 9; i++) { const x = 90 + i * 240; el(k, x, 800 - (i % 3) * 34, 190, 190, rg(k, x, 800 - (i % 3) * 34, 190, 'rgba(120,170,120,.5)', 'rgba(120,170,120,.35)', 'rgba(120,170,120,0)')); } k.fillStyle = '#fbf8f2'; k.fillRect(0, 0, W, 34); k.fillRect(850, 0, 30, 880); k.fillRect(0, 440, 850, 18); k.fillStyle = 'rgba(120,130,140,.25)'; k.fillRect(880, 0, 7, 880); k.fillRect(0, 458, 850, 5); k.fillStyle = lg(k, 0, 870, 0, H, '#fffdf8', '#e6ddd0'); k.fillRect(0, 870, W, 210); k.fillStyle = 'rgba(120,100,80,.22)'; k.fillRect(0, 870, W, 5); grain(k, 0.03); });
  const en = sm(0.02, 0.08, t) * (1 - sm(0.24, 0.34, t)), sx = 46 * en * Math.sin(TAU * 14 * t), sr = 0.07 * en * Math.sin(TAU * 14 * t + 0.7), ly = -36 * en, fly = (d: number) => sm(0.03 + d * 0.1, 0.14 + d * 0.1, t) * (1 - sm(0.42 + d * 0.34, 0.62 + d * 0.36, t));
  c.save(); c.translate(CX + 70, 968); c.scale(1, 0.14); el(c, 0, 0, 420, 420, rg(c, 0, 0, 420, `rgba(70,60,80,${0.5 - 0.2 * en})`, 'rgba(70,60,80,0)')); c.restore();
  c.save(); c.translate(CX + sx, 950 + ly); c.rotate(sr); const B = 262, T = -640;
  const body = () => { c.beginPath(); c.moveTo(-B + 34, 0); c.quadraticCurveTo(-B, 0, -B, -44); c.lineTo(-B, T + 120); c.bezierCurveTo(-B, T + 50, -196, T + 46, -188, T - 6); c.lineTo(188, T - 6); c.bezierCurveTo(196, T + 46, B, T + 50, B, T + 120); c.lineTo(B, -44); c.quadraticCurveTo(B, 0, B - 34, 0); c.closePath(); };
  body(); c.fillStyle = lg(c, -B, 0, B, 0, 'rgba(210,235,245,.6)', 'rgba(255,255,255,.18)', 'rgba(190,220,235,.5)'); c.fill(); c.save(); body(); c.clip();
  for (const o of A) { const e = fly(o.d), rx = o.x * (B - 24), ry = -14 - o.h * 205 - 26 * Math.cos(o.x * 2), g = o.g + TAU * 3 * t, fx = o.R * (B - 30) * Math.cos(g) * (0.7 + 0.3 * o.d), fy = -70 - o.up * 500 + 40 * Math.sin(g * 1) + 30 * wave(t, 2, o.up), x = lerp(rx, fx, e) + sx * -0.3 * (1 - e), y = lerp(ry, fy, e); bit(c, x, y, o.a + e * 3 * wave(t, 1, o.up), 0.5 + e * TAU * o.f * t * 2 * 1 + (1 - e) * (o.d - 0.5), o.s, o.c, o.k); } c.restore();
  c.lineWidth = 9; body(); c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = 'rgba(90,140,170,.5)'; c.stroke(); rr(c, -B + 26, T + 150, 22, 360, 11, 'rgba(255,255,255,.6)'); rr(c, -B + 58, T + 170, 8, 220, 4, 'rgba(255,255,255,.4)'); rr(c, B - 42, T + 200, 12, 300, 6, 'rgba(255,255,255,.35)'); c.fillStyle = 'rgba(180,220,235,.55)'; c.beginPath(); c.ellipse(0, -14, B - 30, 15, 0, 0, Math.PI); c.fill();
  rr(c, -204, T - 30, 408, 30, 12, 'rgba(235,248,252,.85)'); c.lineWidth = 3; c.strokeStyle = 'rgba(90,140,170,.45)'; c.stroke();
  // gabus + tali
  c.beginPath(); c.moveTo(-186, T - 30); c.lineTo(-200, T - 118); c.quadraticCurveTo(0, T - 140, 200, T - 118); c.lineTo(186, T - 30); c.closePath(); c.fillStyle = lg(c, -200, 0, 200, 0, '#b98a58', '#e4bf8d', '#a37545'); c.fill(); for (let i = 0; i < 46; i++) { const u = ((i * 0.618) % 1) * 360 - 180, v = ((i * 0.7548) % 1) * 78; el(c, u, T - 112 + v, 5 + (i % 3) * 2, 2.5, 'rgba(110,70,35,.4)'); } c.strokeStyle = '#d9b27c'; c.lineWidth = 8; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-190, T + 20 + i * 11); c.quadraticCurveTo(0, T + 32 + i * 11, 190, T + 20 + i * 11); c.stroke(); } c.restore();
}} />;
