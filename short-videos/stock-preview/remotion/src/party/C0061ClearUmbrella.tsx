import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bit, cl, Cv, el, fillAll, lg, mk, mod, put, rg, sm} from './C0001TissueSquares';

/** Payung lutsinar: cebisan mendarat di kanopi, menggelongsor dan jatuh di tepi. */
const CX = 960, CY = 760, RX = 540, RY = 380, K = ['#ffd23f', '#a884ec', '#ffffff', '#ff8fb8', '#6ccfd0', '#ffb35c'];
const sY = (x: number) => CY - RY * Math.sqrt(Math.max(0, 1 - ((x - CX) / RX) ** 2));
const A = mk(260, 611, (r, i) => ({x: 30 + r() * (W - 60), p: r(), c: K[i % 6], a: r() * TAU, f: 2 + Math.floor(r() * 4), s: 11 + r() * 11, k: Math.floor(r() * 4), st: 0.1 + r() * 0.14})).map((o) => ({...o, on: Math.abs(o.x - CX) < RX * 0.97}));
export const C0061ClearUmbrella: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, lg(k, 0, 0, 0, H, '#cfc2f2', '#e2d8f8', '#f6ecf7')); k.strokeStyle = 'rgba(255,255,255,.5)'; k.lineWidth = 3; for (let i = 0; i < 120; i++) { const x = (i * 197) % W, y = (i * 331) % 900; k.beginPath(); k.moveTo(x, y); k.lineTo(x - 8, y + 40); k.stroke(); } k.save(); k.translate(CX + 30, 1052); k.scale(1, 0.09); el(k, 0, 0, 620, 620, rg(k, 0, 0, 620, 'rgba(90,60,140,.4)', 'rgba(90,60,140,0)')); k.restore(); });
  const b = 5 * wave(t, 2), sw = 0.012 * wave(t, 1); c.save(); c.translate(CX, 1050); c.rotate(sw); c.translate(-CX, -1050);
  // batang + pemegang
  c.lineWidth = 15; c.strokeStyle = '#3c2f66'; c.beginPath(); c.moveTo(CX, CY - RY - 34); c.lineTo(CX, 970); c.bezierCurveTo(CX, 1050, CX + 92, 1050, CX + 92, 975); c.stroke(); c.lineWidth = 6; c.strokeStyle = '#8f7cc9'; c.beginPath(); c.moveTo(CX - 2, CY - RY); c.lineTo(CX - 2, 965); c.stroke();
  const ribs = [-1, -0.62, -0.22, 0.22, 0.62, 1], can = () => { c.beginPath(); c.moveTo(CX - RX, CY); c.ellipse(CX, CY, RX, RY + b, 0, Math.PI, 0); for (let i = 5; i > 0; i--) { const x0 = CX + ribs[i] * RX, x1 = CX + ribs[i - 1] * RX; c.quadraticCurveTo((x0 + x1) / 2, CY - 62, x1, CY); } c.closePath(); };
  can(); c.fillStyle = lg(c, CX - RX, 0, CX + RX, 0, 'rgba(255,255,255,.62)', 'rgba(230,220,255,.26)', 'rgba(255,255,255,.5)'); c.fill();
  c.lineWidth = 5; c.strokeStyle = 'rgba(70,55,120,.55)'; for (const u of ribs) { c.beginPath(); c.moveTo(CX, CY - RY - b); c.quadraticCurveTo(CX + u * RX * 0.9, CY - RY * 0.86, CX + u * RX, CY); c.stroke(); }
  can(); c.lineWidth = 8; c.strokeStyle = '#3c2f66'; c.stroke(); c.lineWidth = 15; c.strokeStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(CX, CY, RX * 0.86, (RY + b) * 0.86, 0, Math.PI * 1.12, Math.PI * 1.36); c.stroke(); el(c, CX, CY - RY - 40 - b, 13, 13, '#3c2f66'); for (const u of ribs) el(c, CX + u * RX, CY + 3, 11, 11, '#ffd23f'); c.restore();
  for (const o of A) {
    const q = mod(o.p + t); let x = o.x, y: number, rz = o.a + q * 5, fa = TAU * o.f * q, al = 1;
    if (!o.on) { y = -40 + q * (H + 100); x += 24 * wave(t, 2, o.a); } else { const y0 = sY(o.x) - 9, d = (o.x - CX) || 1, sg = Math.sign(d), q1 = 0.36; if (q < q1) y = -40 + (y0 + 40) * (q / q1); else if (q < q1 + 0.42) { const u = ((q - q1) / 0.42), e = cl((u - o.st) / (1 - o.st)) ** 1.8, a0 = Math.asin(cl(Math.abs(d) / RX)), a1 = a0 + (Math.PI / 2 - a0) * e; x = CX + sg * RX * Math.sin(a1) * 1.004; y = CY - (RY + b) * Math.cos(a1) - 9; rz = sg * a1 * 0.9 + 0.2 * Math.sin(o.a); fa = 1.05 + 0.1 * Math.sin(e * 20); } else { const u = (q - q1 - 0.42) / (1 - q1 - 0.42); x = CX + sg * (RX + 90 * u); y = CY - 9 + 380 * u * u; rz = sg * 1.4 + u * 4; fa = 1.05 + TAU * u; al = 1 - sm(0.85, 1, u); } }
    bit(c, x, y + 4, rz, fa, o.s * 1.18, '#3c2f66', o.k, al); bit(c, x, y, rz, fa, o.s, o.c, o.k, al);
  }
}} />;
