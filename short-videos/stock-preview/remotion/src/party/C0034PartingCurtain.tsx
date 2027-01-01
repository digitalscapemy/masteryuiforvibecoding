import React from 'react';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Cv, el, fillAll, lg, mix, mod, put, rg, sm} from './C0001TissueSquares';

/** Air terjun cebisan emas terbelah di tengah pentas merah wain. */
const r = mulberry32(341), A = Array.from({length: 4200}, () => ({x: r(), y: r(), k: 2 + Math.floor(r() * 2), s: 4 + r() * 8, f: 2 + Math.floor(r() * 6), q: r() * TAU, c: r(), g: r()}));
const gap = (y: number, t: number) => { const o = 0.5 - 0.5 * Math.cos(TAU * t); return (0.12 + 0.88 * sm(0, 1, o)) * (250 + 330 * sm(0, 1, y / H)) + 14 * wave(t, 2, y / 700); };
export const C0034PartingCurtain: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.42);
  put(c, 'b', (k) => { fillAll(k, '#3b0715'); for (let i = 0; i < 24; i++) { k.fillStyle = lg(k, i * 80, 0, i * 80 + 80, 0, '#2b040e', '#7c1830', '#4d0b1c', '#2b040e'); k.fillRect(i * 80, 0, 81, 900); } fillAll(k, rg(k, W / 2, 420, 1000, 'rgba(255,190,120,.32)', 'rgba(60,5,20,.1)', 'rgba(10,0,5,.72)')); k.fillStyle = lg(k, 0, 880, 0, H, '#5d1b1d', '#22070b'); k.fillRect(0, 885, W, 200); for (let i = -12; i < 13; i++) { k.strokeStyle = 'rgba(15,0,4,.4)'; k.lineWidth = 2; k.beginPath(); k.moveTo(W / 2 + i * 100, 885); k.lineTo(W / 2 + i * 190, H); k.stroke(); } });
  c.save(); c.translate(W / 2, 985); c.scale(1, 0.17); const L = 120 + 560 * (0.5 - 0.5 * Math.cos(TAU * t)); el(c, 0, 0, L, L, rg(c, 0, 0, L, 'rgba(255,220,150,.55)', 'rgba(255,200,120,.25)', 'rgba(255,200,120,0)')); c.restore();
  for (const o of A) {
    const v = mod(o.y + o.k * t), y = v * (H + 60) - 30, g = gap(y, t), sd = o.x < 0.5 ? -1 : 1, u = Math.abs(o.x - 0.5) * 2, x = W / 2 + sd * (g + (W / 2 + 30 - g) * u ** 1.25) + 9 * Math.sin(TAU * 2 * t + o.q), fl = Math.cos(TAU * o.f * t + o.q), l = Math.abs(fl), ed = 1 - sm(0, 0.35, u);
    c.fillStyle = o.c < 0.12 ? mix('#5c0d22', '#ff8b97', l) : l < 0.55 ? mix('#5b3206', '#d59328', l / 0.55) : mix('#d59328', '#fff2bf', (l - 0.55) / 0.45 * (0.7 + 0.3 * ed)); const w = o.s, h = Math.max(1, o.s * 0.8 * l); if (o.g < 0.5) c.fillRect(x - w, y - h, w * 2, h * 2); else { c.beginPath(); c.ellipse(x, y, w, h, 0.5 * Math.sin(o.q), 0, TAU); c.fill(); }
  }
}} />;
