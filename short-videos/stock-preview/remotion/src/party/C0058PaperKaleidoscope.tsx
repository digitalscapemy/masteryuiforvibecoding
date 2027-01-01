import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {bit, Cv, el, fillAll, mk, rg, star, X} from './C0001TissueSquares';

/** Kaleidoskop: satu baji cebisan dicermin 12 kali, kandungannya berputar. */
const K = ['#ff3d6e', '#ffb627', '#22c6b5', '#3b7bff', '#a24bff', '#ffffff', '#ff7a2f'], SR = Math.PI / 6, R = 1130;
const A = mk(640, 581, (r) => ({d: r() ** 0.62 * 1180, a: r() * TAU, c: K[Math.floor(r() * 7)], s: 14 + r() ** 2 * 52, k: Math.floor(r() * 5), q: r(), f: 1 + Math.floor(r() * 2)}));
let cv: HTMLCanvasElement | null = null;
const wedge = (t: number) => { if (!cv) { cv = document.createElement('canvas'); cv.width = R * 2; cv.height = 620 * 2; } const k = cv.getContext('2d', {willReadFrequently: true})!; k.setTransform(2, 0, 0, 2, 0, 0); k.fillStyle = '#0b0718'; k.fillRect(0, 0, R, 620); const g = k.createLinearGradient(0, 0, R, 0); g.addColorStop(0, '#3a1470'); g.addColorStop(0.5, '#150a33'); g.addColorStop(1, '#2b0d4d'); k.fillStyle = g; k.fillRect(0, 0, R, 620);
  for (const o of A) { const a = o.a + TAU * t, x = o.d * Math.cos(a), y = o.d * Math.sin(a); const px = x + 30 * wave(t, 1, o.q), py = y; if (px < -70 || py < -70 || py > 640 || px > R + 70) continue; const fl = 0.9 * wave(t, o.f, o.q); if (o.k === 4) { k.save(); k.translate(px, py); k.rotate(a * 2 + o.q * 6); star(k as X, 5, o.s, o.s * 0.5); k.fillStyle = o.c; k.fill(); k.restore(); } else bit(k as X, px, py, o.q * 6 + a, fl, o.s, o.c, o.k, 0.94); k.globalAlpha = 1; }
  return cv; };
export const C0058PaperKaleidoscope: React.FC = () => <Cv d={(c, t) => {
  fillAll(c, '#0b0718'); const w = wedge(t); c.save(); c.translate(W / 2, H / 2); c.rotate(TAU * 0 + 0.06 * wave(t, 1));
  for (let i = 0; i < 12; i++) { c.save(); c.rotate(Math.floor((i + 1) / 2) * SR * 2); if (i % 2) c.scale(1, -1); c.beginPath(); c.moveTo(0, 0); c.lineTo(R + 40, -1.5); c.lineTo((R + 40) * Math.cos(SR + 0.002), (R + 40) * Math.sin(SR + 0.002)); c.closePath(); c.clip(); c.drawImage(w, 0, 0, R, 620); c.restore(); }
  el(c, 0, 0, 90, 90, rg(c, 0, 0, 90, 'rgba(255,240,200,.75)', 'rgba(255,220,160,0)')); c.restore(); fillAll(c, rg(c, W / 2, H / 2, 1120, 'rgba(5,0,15,0)', 'rgba(5,0,15,0)', 'rgba(5,0,15,.7)'));
}} />;
