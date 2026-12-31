import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const Cv: React.FC<{draw: (c: C) => void}> = ({draw}) => {
  const r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; draw(c); });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
const lin = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: [number, string][]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const rad = (c: C, x: number, y: number, r: number, ...s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(([o, k]) => g.addColorStop(o, k)); return g; };
const poly = (c: C, f: string | CanvasGradient, ...p: number[][]) => { c.fillStyle = f; c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
const fr = (x: number) => ((x % 1) + 1) % 1;

/** Papercut: rumah batu bertingkat di lereng lembah, tingkap menyala mengikut gelombang. */
const COL = ['#e9b99a', '#dd9c80', '#c97b68', '#a95d5c', '#7d4555', '#4f3049'];
type Hs = {x: number; w: number; h: number; k: number; win: number[][]};
const LAY = COL.map((_, l) => {
  const r = mulberry32(31 + l * 7), hs: Hs[] = [], s = 0.55 + l * 0.2; let x = -60;
  while (x < W + 60) { const w = (58 + r() * 74) * s, h = (70 + r() * 120) * s, cols = Math.max(2, Math.floor(w / (24 * s))), rows = Math.max(2, Math.floor(h / (34 * s))); hs.push({x, w, h, k: Math.floor(r() * 4), win: Array.from({length: cols * rows}, (_, i) => [((i % cols) + 0.5) / cols, (Math.floor(i / cols) + 0.7) / (rows + 0.6), r()])}); x += w - 3 * s; }
  return {s, hs};
});
const base = (l: number, x: number) => 500 + l * 98 + (x - 960) ** 2 * (-0.00019 + l * 0.000018) - (l < 4 ? 40 * Math.cos(x / 250 + l * 1.7) : 22 * Math.cos(x / 330 + l));
const cloud = (c: C, x: number, y: number, s: number, f: string) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, 46 * s, Math.PI, 0); c.arc(x + 74 * s, y - 14 * s, 62 * s, Math.PI, 0); c.arc(x + 160 * s, y, 44 * s, Math.PI, 0); c.lineTo(x + 220 * s, y + 16 * s); c.lineTo(x - 66 * s, y + 16 * s); c.closePath(); c.fill(); };

export const K108MakkahTerraces: React.FC = () => {
  const t = useT();
  return <AbsoluteFill><Cv draw={(c) => {
    c.fillStyle = lin(c, 0, 0, 0, 800, [0, '#345a86'], [0.45, '#86a7bd'], [1, '#fbe3c0']); c.fillRect(0, 0, W, H);
    const sh = (o: number, b: number, y: number) => { c.shadowColor = `rgba(46,20,40,${o})`; c.shadowBlur = b; c.shadowOffsetY = y; };
    for (let i = 5; i > 0; i--) { c.fillStyle = `rgba(255,240,208,${0.12 + (5 - i) * 0.07})`; c.beginPath(); c.arc(1390, 330, 70 + i * 58 + 8 * wave(t, 1, i * 0.12), 0, TAU); c.fill(); }
    c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(1390, 330, 76, 0, TAU); c.fill();
    for (const [x, y, s, p] of [[240, 190, 1.15, 0], [900, 120, 0.8, 0.3], [1560, 230, 0.9, 0.6]]) { sh(0.22, 14, 12); cloud(c, x + 60 * wave(t, 1, p), y, s, '#fdf4e4'); }
    // puncak gunung
    sh(0.25, 18, 10); poly(c, '#c5a7a6', [-20, 620], [120, 400], [300, 470], [470, 330], [640, 440], [820, 372], [1010, 470], [1220, 380], [1430, 480], [1630, 350], [1800, 430], [1950, 390], [1950, 700], [-20, 700]);
    LAY.forEach(({s, hs}, l) => {
      sh(0.42, 24, 14); c.fillStyle = COL[l]; c.beginPath(); c.moveTo(-20, H + 20);
      for (const h of hs) { const y = base(l, h.x + h.w / 2) - h.h; c.lineTo(h.x, y); if (h.k === 1) { const m = h.x + h.w / 2, R = h.w * 0.32; c.lineTo(m - R, y); c.arc(m, y, R, Math.PI, 0); } else if (h.k === 2) { for (let q = 0; q < 5; q++) { c.lineTo(h.x + (h.w * q) / 5, y - 7 * s); c.lineTo(h.x + (h.w * (q + 0.5)) / 5, y - 7 * s); c.lineTo(h.x + (h.w * (q + 0.5)) / 5, y); c.lineTo(h.x + (h.w * (q + 1)) / 5, y); } } c.lineTo(h.x + h.w, y); }
      c.lineTo(W + 20, H + 20); c.closePath(); c.fill(); c.shadowColor = 'transparent';
      for (const h of hs) { const by = base(l, h.x + h.w / 2), y = by - h.h; c.fillStyle = 'rgba(255,255,255,0.09)'; c.fillRect(h.x, y, h.w * 0.3, h.h); c.fillStyle = 'rgba(40,14,34,0.16)'; c.fillRect(h.x + h.w - 5 * s, y, 5 * s, h.h + 60);
        for (const [u, v, q] of h.win) { const on = Math.min(1, pulse(t, fr(h.x / W * 0.8 + l * 0.09 + q * 0.12), 0.17) * 1.5), wx = h.x + u * h.w, wy = y + v * h.h, w = 5.4 * s, hh = 9 * s;
          c.fillStyle = `rgba(52,24,46,0.62)`; c.beginPath(); c.moveTo(wx - w, wy + hh); c.lineTo(wx - w, wy - hh * 0.3); c.arc(wx, wy - hh * 0.3, w, Math.PI, 0); c.lineTo(wx + w, wy + hh); c.fill();
          if (on > 0.02) { c.fillStyle = `rgba(255,216,120,${on})`; c.fill(); } } }
      if (l === 2 || l === 4) for (let i = 0; i < 2; i++) { const x = l === 2 ? 520 + i * 900 : 180 + i * 1500, y = base(l, x) - 60, k = l === 2 ? 0.9 : 1.35; sh(0.35, 14, 8); c.fillStyle = COL[l]; c.fillRect(x - 15 * k, y - 270 * k, 30 * k, 300 * k); c.fillRect(x - 24 * k, y - 190 * k, 48 * k, 9 * k); c.fillRect(x - 22 * k, y - 270 * k, 44 * k, 9 * k); c.beginPath(); c.moveTo(x - 15 * k, y - 268 * k); c.quadraticCurveTo(x - 13 * k, y - 300 * k, x, y - 336 * k); c.quadraticCurveTo(x + 13 * k, y - 300 * k, x + 15 * k, y - 268 * k); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(x - 15 * k, y - 262 * k, 9 * k, 280 * k); }
      if (l === 1 || l === 3) { sh(0.2, 12, 8); const x = l === 1 ? 1120 : 300; cloud(c, x + 90 * wave(t, 1, l * 0.3), base(l, x) + 26, 0.8, 'rgba(253,240,224,0.92)'); }
      c.shadowColor = 'transparent';
    });
    // pokok kurma kertas di hadapan
    for (const [x, s, p] of [[120, 1.2, 0], [330, 0.9, 0.4], [1660, 1.1, 0.2], [1850, 1.35, 0.7]]) { sh(0.4, 14, 8); c.save(); c.translate(x, 1090); c.scale(s, s); c.fillStyle = '#2b1c35'; c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(-4, -120, 6, -214); c.lineTo(16, -214); c.quadraticCurveTo(10, -120, 12, 0); c.fill(); c.translate(11, -214); for (let i = 0; i < 9; i++) { c.save(); c.rotate(-2.9 + i * 0.67 + 0.05 * wave(t, 2, p + i * 0.1)); c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(58, -38, 116, 12); c.quadraticCurveTo(56, -8, 0, 6); c.fill(); c.restore(); } c.restore(); c.shadowColor = 'transparent'; }
  }} /></AbsoluteFill>;
};
