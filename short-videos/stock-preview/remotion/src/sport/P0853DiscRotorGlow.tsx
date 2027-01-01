import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {al, arr, Ctx, Cv, lg, mix, mod, P2, poly, rg, sm, win} from './kit1720';

/** Rotor cakera membara ketika brek; caliper mengapit, haba surut dan percik berterbangan. */
const CX = 1180, CY = 560, R = 430, SQ = 0.9;
const draw = (c: Ctx, t: number) => {
  const heat = win(t, 0.05, 0.45, 0.55, 0.97), br = win(t, 0.04, 0.1, 0.48, 0.56), a = TAU * (t * 9 + 0.35 * Math.sin(TAU * t));
  c.fillStyle = lg(c, 0, 0, W, H, [[0, '#0a0d14'], [1, '#15111a']]); c.fillRect(0, 0, W, H); poly(c, [[0, 760], [260, 520], [470, 660], [760, 430], [980, 620], [1300, 470], [1600, 640], [1920, 500], [1920, 1080], [0, 1080]], '#11151f'); poly(c, [[0, 880], [300, 720], [640, 860], [900, 760], [1920, 840], [1920, 1080], [0, 1080]], '#0c0f17');
  c.fillStyle = rg(c, CX, CY, 900, [[0, al('#ff5a1a', 0.5 * heat)], [1, '#ff3a0000']]); c.fillRect(0, 0, W, H);
  c.save(); c.translate(CX, CY); c.transform(SQ, 0.05, 0, 1, 0, 0);
  // jejari di belakang
  c.save(); c.rotate(a); for (let i = 0; i < 24; i++) { c.rotate(TAU / 24); c.fillStyle = '#4a515d'; c.fillRect(-3, 90, 6, 900); } c.restore();
  // rotor beralun
  const edge = arr(145, (i) => { const q = (i / 144) * TAU, r = R + 12 * Math.cos(q * 12); return [r * Math.cos(q + a), r * Math.sin(q + a)] as P2; }), hot = (k: number) => mix(mix('#8b95a3', '#b3260a', sm(0, 0.35, k)), mix('#ff7a1a', '#ffe9a8', sm(0.65, 1, k)), sm(0.25, 0.8, k));
  c.fillStyle = '#05060a'; c.save(); c.translate(16, 14); c.beginPath(); edge.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.fill(); c.restore();
  const gr = c.createRadialGradient(0, 0, R * 0.68, 0, 0, R); gr.addColorStop(0, hot(heat * 0.45)); gr.addColorStop(0.35, hot(heat * 0.95)); gr.addColorStop(0.75, hot(heat)); gr.addColorStop(1, hot(heat * 0.7)); c.beginPath(); edge.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.moveTo(R * 0.7, 0); c.arc(0, 0, R * 0.7, 0, TAU, true); c.fillStyle = gr; c.fill();
  c.save(); c.rotate(a); for (let i = 0; i < 24; i++) { c.save(); c.rotate((i / 24) * TAU); for (let j = 0; j < 3; j++) { c.fillStyle = mix('#0b0d12', '#571004', heat); c.beginPath(); c.ellipse(Math.sin(j * 0.9) * 22 - 18 + j * 9, R * (0.76 + j * 0.085), 9, 15, 0.5, 0, TAU); c.fill(); } c.restore(); }
  for (let i = 0; i < 6; i++) { c.save(); c.rotate((i / 6) * TAU); c.strokeStyle = '#1a1e26'; c.lineWidth = 46; c.lineCap = 'round'; c.beginPath(); c.moveTo(20, 110); c.quadraticCurveTo(110, 200, 44, R * 0.72); c.stroke(); c.strokeStyle = mix('#3c4452', '#8a2a10', heat * 0.6); c.lineWidth = 36; c.stroke(); c.strokeStyle = '#ffffff22'; c.lineWidth = 7; c.beginPath(); c.moveTo(10, 120); c.quadraticCurveTo(98, 200, 34, R * 0.7); c.stroke(); c.fillStyle = '#c3cad4'; c.beginPath(); c.arc(0, 108, 13, 0, TAU); c.fill(); c.restore(); }
  c.fillStyle = lg(c, -130, -130, 130, 130, [[0, '#5a6372'], [1, '#14171d']]); c.beginPath(); c.arc(0, 0, 124, 0, TAU); c.fill(); for (let i = 0; i < 24; i++) { c.rotate(TAU / 24); c.fillStyle = '#0d0f14'; c.fillRect(-5, 96, 10, 24); } c.fillStyle = '#9aa4b2'; c.beginPath(); c.arc(0, 0, 62, 0, TAU); c.fill(); c.fillStyle = '#15181e'; c.beginPath(); c.arc(0, 0, 34, 0, TAU); c.fill(); c.restore(); c.restore();
  // caliper di kiri atas
  c.save(); c.translate(CX - 340, CY - 300); c.rotate(-0.72); const sq = 10 * br; c.fillStyle = '#05060a99'; c.beginPath(); c.roundRect(-176, -92, 380, 224, 46); c.fill(); c.fillStyle = lg(c, 0, -110, 0, 110, [[0, '#646d7b'], [0.4, '#2c323c'], [1, '#12151b']]); c.beginPath(); c.roundRect(-190, -112, 380, 218, 46); c.fill(); c.strokeStyle = '#8a94a3'; c.lineWidth = 4; c.stroke(); c.fillStyle = '#0c0e13'; c.beginPath(); c.roundRect(-96, -60, 192, 166, 16); c.fill(); c.fillStyle = mix('#8d5b32', '#ff7a2a', heat * 0.7); c.beginPath(); c.roundRect(-82 + sq * 0.4, -44 + sq, 164 - sq * 0.8, 130, 12); c.fill(); c.fillStyle = '#c3cad4'; for (const x of [-148, 148]) { c.beginPath(); c.arc(x, -2, 21, 0, TAU); c.fill(); c.fillStyle = '#12151b'; c.beginPath(); c.arc(x, -2, 9, 0, TAU); c.fill(); c.fillStyle = '#c3cad4'; } c.fillStyle = '#ff5a1a'; c.fillRect(-100, -94, 200, 9); c.strokeStyle = '#1b1f27'; c.lineWidth = 24; c.beginPath(); c.moveTo(0, -112); c.bezierCurveTo(20, -260, -160, -300, -220, -520); c.stroke(); c.strokeStyle = '#3d4552'; c.lineWidth = 7; c.stroke(); c.restore();
  // percikan dan haba
  const r = mulberry32(8); for (let i = 0; i < 110; i++) { const p = r(), v = 260 + r() * 620, an = -2.5 + (r() - 0.5) * 0.9, q = mod(t * (7 + Math.floor(r() * 5)) + p), x = CX - 300 + Math.cos(an) * v * q * -0.2 - v * q * 0.9, y = CY - 260 + Math.sin(an) * v * q * 0.7 + 560 * q * q, o = br * (1 - q); if (o < 0.02) continue; c.strokeStyle = al(i % 3 ? '#ffb347' : '#fff1c9', o); c.lineWidth = 1.5 + 2.5 * (1 - q); c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 26 * (1 - q), y - 10 + 22 * q); c.stroke(); }
  for (let i = 0; i < 9; i++) { const q = mod(t * 3 + i / 9), x = CX - 200 + i * 50 + 40 * wave(t, 2, i * 0.2), y = 260 - q * 300, rr = 80 + 130 * q; c.fillStyle = rg(c, x, y, rr, [[0, al('#ffcfae', 0.16 * heat * Math.sin(Math.PI * q))], [1, '#ffcfae00']]); c.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
};
export const P0853DiscRotorGlow: React.FC = () => <Cv draw={draw} />;
