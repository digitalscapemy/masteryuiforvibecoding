import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {Cv, lerp, seq} from './P0601StartCorral';

const r = mulberry32(1009), L = seq(210, (i) => ({y: Math.pow(r(), 0.8), l: 260 + r() * 1100, p: r(), n: 1 + Math.floor(r() * 4), w: 2 + Math.pow(r(), 3) * 26, h: r(), a: 0.25 + r() * 0.6, i}));
const HUE = [[255, 138, 40], [255, 190, 90], [255, 86, 40], [40, 120, 255], [80, 190, 255], [30, 70, 200], [255, 240, 220]];
/** Jalur cahaya kelajuan mendatar, seperti dedahan panjang pelari melintas. */
export const P0762MotionStreaks: React.FC = () => <Cv draw={(c, t) => {
  const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0a1840'); g.addColorStop(0.42, '#12286a'); g.addColorStop(0.64, '#2a1a3c'); g.addColorStop(1, '#060a1c'); c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  const hz = c.createRadialGradient(1300, 430, 20, 1300, 430, 900); hz.addColorStop(0, 'rgba(255,150,60,.5)'); hz.addColorStop(0.5, 'rgba(160,70,120,.2)'); hz.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.translate(0, 430); c.scale(1, 0.55); c.translate(0, -430); c.fillStyle = hz; c.fillRect(0, -900, 1920, 2700); c.restore();
  c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  const Y = (x: number, b: number, k: number) => b + 34 * Math.sin(TAU * (x / 2400 + k * 0.13 - t)) + 12 * Math.sin(TAU * (x / 900 + k * 0.31 + 2 * t));
  L.forEach((s) => { const y = lerp(60, 790, s.y), sp = 1920 + s.l * 2, h = -s.l + ((s.p + t * s.n) % 1) * sp, c3 = HUE[Math.floor(s.h * 7)].join(','), gr = c.createLinearGradient(h - s.l, 0, h, 0); gr.addColorStop(0, `rgba(${c3},0)`); gr.addColorStop(0.75, `rgba(${c3},${s.a * 0.6})`); gr.addColorStop(1, `rgba(${c3},${s.a})`); c.strokeStyle = gr; for (const [w, a] of [[3.2, 0.13], [1, 0.8]]) { c.globalAlpha = a; c.lineWidth = s.w * w; c.beginPath(); for (let k = 0; k <= 16; k++) { const x = h - s.l + (k / 16) * s.l; if (k) c.lineTo(x, Y(x, y, s.y * 5)); else c.moveTo(x, Y(x, y, s.y * 5)); } c.stroke(); } if (s.w > 9) { c.globalAlpha = 0.9; c.fillStyle = `rgba(255,250,235,${s.a})`; c.beginPath(); c.ellipse(h, Y(h, y, s.y * 5), s.w * 1.3, s.w * 0.42, 0, 0, TAU); c.fill(); } });
  c.globalAlpha = 1;
  // lantai berkilat: pantulan lemah
  c.save(); c.translate(0, 1640); c.scale(1, -1); L.filter((s) => s.y > 0.5 && s.w > 4).forEach((s) => { const y = lerp(60, 790, s.y), sp = 1920 + s.l * 2, h = -s.l + ((s.p + t * s.n) % 1) * sp, c3 = HUE[Math.floor(s.h * 7)].join(','), gr = c.createLinearGradient(h - s.l, 0, h, 0); gr.addColorStop(0, `rgba(${c3},0)`); gr.addColorStop(1, `rgba(${c3},.2)`); c.strokeStyle = gr; c.lineWidth = s.w * 1.8; c.beginPath(); c.moveTo(h - s.l, y); c.lineTo(h, y); c.stroke(); }); c.restore();
  c.globalCompositeOperation = 'source-over'; const f = c.createLinearGradient(0, 760, 0, 1080); f.addColorStop(0, 'rgba(6,10,28,0)'); f.addColorStop(0.4, 'rgba(6,10,28,.78)'); f.addColorStop(1, 'rgba(6,10,28,.96)'); c.fillStyle = f; c.fillRect(0, 760, 1920, 320);
}} />;
