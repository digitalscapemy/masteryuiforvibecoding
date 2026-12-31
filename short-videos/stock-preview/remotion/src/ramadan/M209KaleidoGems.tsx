import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {css, Ctx, Cv, mixc, P2, P3, pol, rgb} from './M201CompassConstruct';

/** Dalam kaleidoskop: serpihan permata berpusing, dicermin 12 baji. */
const C: P2 = [1250, 540], RR = 492, WED = Math.PI / 6;
const GEM = ['#e0115f', '#0fa36b', '#1f4fd8', '#ffb300', '#8e2bd1', '#12b5cb', '#ff5a36'].map(rgb);
const ITEMS = (() => { const r = mulberry32(44); return Array.from({length: 30}, (_, i) => { const n = 3 + Math.floor(r() * 4); return {d: 40 + (i / 30) * 480, a: r() * TAU, orb: 26 + r() * 70, k: r() > 0.5 ? 1 : -1, s: 46 + r() * 66, sp: r() > 0.5 ? 1 : -1, c: GEM[Math.floor(r() * GEM.length)], ph: r(), sh: Array.from({length: n}, (_, j) => pol(0.72 + r() * 0.4, ((j + r() * 0.4) * TAU) / n))}; }); })();
const wedge = (g: Ctx, t: number) => {
  g.fillStyle = '#1a0830'; g.fillRect(-20, -20, RR + 60, RR);
  for (const q of ITEMS) {
    const cx = q.d + Math.cos(q.a + t * TAU * q.k) * q.orb, cy = q.d * 0.27 + Math.sin(q.a + t * TAU * q.k) * q.orb, ro = q.ph * TAU + t * TAU * q.sp, tw = 0.72 + 0.28 * Math.cos(ro * 2 + q.ph * 5);
    const p = q.sh.map(([x, y]) => [cx + (x * Math.cos(ro) - y * Math.sin(ro)) * q.s, cy + (x * Math.sin(ro) + y * Math.cos(ro)) * q.s * tw] as P2);
    p.forEach((v, i) => {
      const w = p[(i + 1) % p.length], l = 0.5 + 0.5 * Math.cos(Math.atan2((v[1] + w[1]) / 2 - cy, (v[0] + w[0]) / 2 - cx) + 2.2), c: P3 = l > 0.5 ? mixc(q.c, [255, 255, 255], (l - 0.5) * 1.3) : mixc(q.c, [16, 4, 40], (0.5 - l) * 1.3);
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(...v); g.lineTo(...w); g.closePath(); g.fillStyle = css(c, 0.86); g.fill();
    });
    g.beginPath(); p.forEach((v, i) => (i ? g.lineTo(...v) : g.moveTo(...v))); g.closePath(); g.strokeStyle = 'rgba(255,255,255,0.5)'; g.lineWidth = 1.6; g.stroke();
    g.beginPath(); p.forEach((v, i) => { const X = cx + (v[0] - cx) * 0.45, Y = cy + (v[1] - cy) * 0.45; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fillStyle = css(mixc(q.c, [255, 255, 255], 0.42), 0.55); g.fill();
  }
};
const draw = (g: Ctx, t: number) => {
  const off = document.createElement('canvas'); off.width = (RR + 20) * 2; off.height = RR * 1.2; const o = off.getContext('2d')!; o.setTransform(2, 0, 0, 2, 0, 0); wedge(o, t);
  g.save(); g.beginPath(); g.arc(...C, RR, 0, TAU); g.clip(); g.translate(...C); g.rotate(-Math.PI / 2 + (t * TAU) / 6);
  for (let i = 0; i < 12; i++) { g.save(); g.rotate(Math.floor((i + 1) / 2) * 2 * WED); if (i % 2) g.scale(1, -1); g.beginPath(); g.moveTo(-1, 0); g.lineTo(RR + 10, -0.7); g.lineTo((RR + 40) * Math.cos(WED), (RR + 40) * Math.sin(WED) + 0.7); g.closePath(); g.clip(); g.drawImage(off, 0, 0, RR + 20, RR * 0.6); g.restore(); }
  for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); const l = g.createLinearGradient(0, 0, RR, 0); l.addColorStop(0, 'rgba(255,255,255,0.4)'); l.addColorStop(1, 'rgba(255,255,255,0.05)'); g.strokeStyle = l; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, 0); g.lineTo(RR, 0); g.stroke(); }
  g.restore();
  const v = g.createRadialGradient(...C, RR * 0.1, ...C, RR); v.addColorStop(0, `rgba(255,240,220,${0.26 + 0.08 * wave(t, 2)})`); v.addColorStop(0.3, 'rgba(255,240,220,0)'); v.addColorStop(0.74, 'rgba(8,2,20,0)'); v.addColorStop(1, 'rgba(8,2,20,0.85)'); g.fillStyle = v; g.beginPath(); g.arc(...C, RR + 1, 0, TAU); g.fill();
  // bibir tiub loyang
  for (let i = 0; i < 5; i++) { const lg = g.createLinearGradient(C[0] - RR, C[1] - RR, C[0] + RR, C[1] + RR), z = i % 2; lg.addColorStop(0, z ? '#6b430f' : '#ffe9a8'); lg.addColorStop(0.4, z ? '#e8b651' : '#a8741f'); lg.addColorStop(0.7, z ? '#fff0b8' : '#5a370b'); lg.addColorStop(1, z ? '#3d2406' : '#c98f33'); g.strokeStyle = lg; g.lineWidth = 7; g.beginPath(); g.arc(...C, RR + 3 + i * 6.6, 0, TAU); g.stroke(); }
  // pantulan samar pada dinding kiri
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) { const c = GEM[i % 7], x = 300 + 200 * Math.cos(i * 2.4 + t * TAU), y = 540 + 330 * Math.sin(i * 1.7 + t * TAU), R = 150 + (i % 3) * 60, l = g.createRadialGradient(x, y, 0, x, y, R); l.addColorStop(0, css(c, 0.13)); l.addColorStop(1, css(c, 0)); g.fillStyle = l; g.fillRect(x - R, y - R, 2 * R, 2 * R); }
};
export const M209KaleidoGems: React.FC = () => (
  <AbsoluteFill style={{background: `linear-gradient(100deg, #14081f 0%, #1d0b2c 45%, #0a0312 100%)`, width: W, height: H}}><Cv draw={draw} /></AbsoluteFill>
);
