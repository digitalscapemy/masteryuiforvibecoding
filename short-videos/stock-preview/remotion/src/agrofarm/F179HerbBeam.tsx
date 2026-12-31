import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bangsal pengering herba: ikatan rosemary, thyme dan lavender berayun depan celah papan bercahaya. */
type B = {x: number; l: number; s: number; k: number; z: number; p: number; seed: number};
const BUN: B[] = [[150, 60, 0.62, 1, 0, 0.1], [430, 80, 0.58, 0, 0, 0.35], [690, 50, 0.64, 2, 0, 0.6], [980, 76, 0.6, 1, 0, 0.8], [1270, 54, 0.62, 0, 0, 0.2], [1530, 84, 0.58, 2, 0, 0.5], [1790, 58, 0.62, 1, 0, 0.7], [300, 90, 1.02, 2, 1, 0], [800, 110, 1.12, 0, 1, 0.3], [1330, 80, 1.05, 1, 1, 0.55], [1740, 120, 1.0, 0, 1, 0.85]].map(([x, l, s, k, z, p], i) => ({x, l, s, k, z, p, seed: i * 13 + 5}));
const TW = BUN.map((b) => { const r = mulberry32(b.seed); return Array.from({length: b.k === 1 ? 15 : 12}, (_, i) => ({a: (i / ((b.k === 1 ? 15 : 12) - 1) - 0.5) * 0.86 + (r() - 0.5) * 0.1, l: 250 + r() * 130, c: (r() - 0.5) * 60, p: r(), e: r()})); });
const dust = (() => { const r = mulberry32(77); return Array.from({length: 190}, () => ({x: r() * W, y: r(), r: 0.8 + r() ** 2 * 4.6, p: r(), n: 1 + Math.floor(r() * 2), a: 20 + r() * 50})); })();
const grain = (() => { const r = mulberry32(12); return Array.from({length: 130}, () => ({b: Math.floor(r() * 13), x: r(), y: r() * H, l: 60 + r() * 300, o: r()})); })();

export const F179HerbBeam: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = 'round';
    // cahaya luar + papan
    const bg = g.createRadialGradient(1240, 330, 30, 1240, 420, 1300); bg.addColorStop(0, '#fff6cf'); bg.addColorStop(0.3, '#ffd278'); bg.addColorStop(0.65, '#e88f35'); bg.addColorStop(1, '#8b3c13'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const pw = 150; for (let i = 0; i < 13; i++) { const x = i * pw - 20 + 5 * Math.sin(i * 3.1), gap = 13 + 9 * Math.abs(Math.sin(i * 2.2)); const pg = g.createLinearGradient(x, 0, x + pw, 0); pg.addColorStop(0, '#6d3314'); pg.addColorStop(0.12, '#43200f'); pg.addColorStop(0.85, '#341709'); pg.addColorStop(1, '#7a3d18'); g.fillStyle = pg; g.fillRect(x, -10, pw - gap, H + 20); }
    for (const q of grain) { const x = q.b * pw + q.x * 118 - 10; g.strokeStyle = q.o > 0.6 ? 'rgba(150,80,36,.28)' : 'rgba(18,7,3,.4)'; g.lineWidth = 1 + q.o * 2; g.beginPath(); g.moveTo(x, q.y); g.quadraticCurveTo(x + 5, q.y + q.l / 2, x, q.y + q.l); g.stroke(); }
    const vg = g.createLinearGradient(0, 0, 0, H); vg.addColorStop(0, 'rgba(20,8,3,.5)'); vg.addColorStop(0.5, 'rgba(20,8,3,0)'); vg.addColorStop(1, 'rgba(14,5,2,.86)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    const shafts = (a: number) => { g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const x = 300 + i * pw + 118, w = 16 + 14 * Math.abs(Math.sin(i * 2.7)), al = a * (0.72 + 0.28 * wave(t, 1, i * 0.21)); const s = g.createLinearGradient(x, 0, x - 560, H); s.addColorStop(0, `rgba(255,196,104,${al})`); s.addColorStop(0.75, `rgba(255,160,70,${al * 0.35})`); s.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = s; g.beginPath(); g.moveTo(x - w, -10); g.lineTo(x + w, -10); g.lineTo(x - 560 + w * 5, H + 10); g.lineTo(x - 640 - w * 3, H + 10); g.fill(); } g.restore(); };
    const beam = (y: number, h: number, c: string, l: string) => { g.fillStyle = c; g.fillRect(-10, y, W + 20, h); g.fillStyle = l; g.fillRect(-10, y, W + 20, 5); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, y + 16 + i * (h / 5)); g.bezierCurveTo(600, y + 10 + i * (h / 5) + i * 3, 1300, y + 24 + i * (h / 5), W, y + 15 + i * (h / 5)); g.stroke(); } };
    const bunch = (b: B, tw: (typeof TW)[0], y0: number) => {
      const th = wave(t, 1, b.p) * (b.z ? 0.12 : 0.08) + wave(t, 2, b.p * 2) * 0.02, col = b.z ? '#170904' : '#4b210d', rim = b.z ? 'rgba(255,186,92,.85)' : 'rgba(255,190,110,.4)';
      g.save(); g.translate(b.x, y0); g.rotate(th); g.strokeStyle = b.z ? '#2a1207' : '#5a2a12'; g.lineWidth = 5 * b.s; g.beginPath(); g.moveTo(0, -20); g.lineTo(0, b.l); g.stroke(); g.translate(0, b.l); g.scale(b.s, b.s); g.rotate(th * 0.5);
      for (const q of tw) { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.moveTo(q.a * 26, 20); g.lineTo(-q.a * 34, -44 - q.e * 22); g.stroke(); } // pangkal di atas ikatan
      for (const q of tw) {
        const fl = wave(t, 2, q.p) * 0.03, a = q.a + fl, ex = Math.sin(a) * q.l + q.c * 0.4, ey = 24 + Math.cos(a) * q.l, mx = Math.sin(a * 0.5) * q.l * 0.5, my = 24 + q.l * 0.5; g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.moveTo(q.a * 18, 16); g.quadraticCurveTo(mx, my, ex, ey); g.stroke();
        const N = b.k === 1 ? 17 : b.k === 0 ? 22 : 15; for (let i = 3; i <= N; i++) { const u = i / N, v = 1 - u, X = v * v * q.a * 18 + 2 * v * u * mx + u * u * ex, Y = v * v * 16 + 2 * v * u * my + u * u * ey, D = Math.atan2(2 * v * (my - 16) + 2 * u * (ey - my), 2 * v * (mx - q.a * 18) + 2 * u * (ex - mx));
          if (b.k === 0) { for (const d of [-1, 1]) { const A = D + d * (0.62 + 0.1 * q.e), L = 30 - u * 8; g.lineWidth = 6; g.strokeStyle = col; g.beginPath(); g.moveTo(X, Y); g.lineTo(X + Math.cos(A) * L, Y + Math.sin(A) * L); g.stroke(); if (d < 0 && i % 2) { g.lineWidth = 1.6; g.strokeStyle = rim; g.beginPath(); g.moveTo(X + 3, Y - 2); g.lineTo(X + Math.cos(A) * L + 2, Y + Math.sin(A) * L - 2); g.stroke(); } } }
          else if (b.k === 1) { for (const d of [-1, 1]) { g.fillStyle = col; g.beginPath(); g.ellipse(X + d * Math.cos(D + 1.57) * 11, Y + d * Math.sin(D + 1.57) * 11, 11, 6.5, D + d * 0.9, 0, TAU); g.fill(); if (d > 0 && i % 2) { g.fillStyle = rim; g.beginPath(); g.ellipse(X + Math.cos(D + 1.57) * 11 + 3, Y - 3, 5, 1.6, D + 0.9, 0, TAU); g.fill(); } } }
          else if (u > 0.5) { const w = 14 * (1.25 - Math.abs(u - 0.75) * 2); for (const d of [-1, 0, 1]) { g.fillStyle = d ? col : b.z ? '#3a1a22' : '#6a3420'; g.beginPath(); g.arc(X + d * w * 0.8, Y + Math.abs(d) * 4, w * 0.62, 0, TAU); g.fill(); } g.fillStyle = rim; g.beginPath(); g.arc(X + w * 0.9, Y - 3, 2.2, 0, TAU); g.fill(); }
        }
      }
      g.fillStyle = b.z ? '#5d2f14' : '#7a4320'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(0, 2 + i * 7, 25 - Math.abs(i - 2) * 2, 4.6, 0.12, 0, TAU); g.fill(); } g.strokeStyle = 'rgba(255,200,120,.6)'; g.lineWidth = 1.6; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(6, 1 + i * 7); g.lineTo(23, 3 + i * 7); g.stroke(); }
      g.restore();
    };
    shafts(0.2); beam(150, 44, '#3a1a0b', '#b4662a'); BUN.forEach((b, i) => { if (!b.z) bunch(b, TW[i], 190); }); shafts(0.17);
    g.fillStyle = 'rgba(120,52,16,.16)'; g.fillRect(0, 0, W, H);
    beam(0, 104, '#1b0b05', '#a55a22'); BUN.forEach((b, i) => { if (b.z) bunch(b, TW[i], 100); }); shafts(0.1);
    g.globalCompositeOperation = 'lighter'; for (const d of dust) { const y = (((d.y + t * d.n) % 1) + 1) % 1; g.globalAlpha = Math.sin(Math.PI * y) * (0.35 + 0.4 * Math.max(0, wave(t, 2, d.p))); g.fillStyle = '#ffd88f'; g.beginPath(); g.arc(d.x + wave(t, 1, d.p) * d.a, y * H, d.r, 0, TAU); g.fill(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  });
  return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
};
