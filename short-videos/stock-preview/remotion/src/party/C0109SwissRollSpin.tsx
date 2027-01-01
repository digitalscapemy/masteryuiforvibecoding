import React from 'react';
import {H, mulberry32, TAU, W} from '../lib';
import {Cv, el, fillAll, lerp, mod, put, rr, sm} from './C0001TissueSquares';

/** Kek gulung: span dengan krim dan jem bergulung, kemudian terbuka semula. */
const FY = 850, TH = 76, L = 1500, X0 = 180;
const spiral = (k: number) => { const A = Math.sqrt(26 ** 2 + (k * L * TH) / Math.PI); return A; };
export const C0109SwissRollSpin: React.FC = () => <Cv d={(c, tt) => {
  const t = mod(tt + 0.3), k = lerp(0.02, 0.96, sm(0.03, 0.44, t) * (1 - sm(0.56, 0.97, t)));
  put(c, 'b', (b) => { fillAll(b, '#f7b7a3'); b.fillStyle = '#f5a892'; for (let i = 0; i < 9; i++) el(b, 120 + i * 220, 240 + (i % 2) * 110, 62, 62, '#f9c4b2'); b.fillStyle = '#c88752'; b.fillRect(0, 870, W, 210); b.fillStyle = '#b87543'; b.fillRect(0, 870, W, 14); const q = mulberry32(3); for (let i = 0; i < 30; i++) { b.fillStyle = 'rgba(120,66,28,.25)'; b.fillRect(q() * W, 900 + q() * 170, 80 + q() * 260, 4); } rr(b, 90, 858, 1740, 40, 14, '#e8c08a'); b.fillStyle = '#d1a268'; b.fillRect(104, 888, 1712, 10); });
  const R = spiral(k), cx = X0 + k * L + 12, cy = FY - R + 4, rem = L * (1 - k), N = 520, turns = (R - 24) / TH, a0 = Math.PI / 2;
  // helaian rata
  const sx = cx, ex = Math.min(W + 200, cx + rem); const lay = (y: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(sx, y, ex - sx, h); }; lay(FY - TH + 2, TH, '#6b3a24'); lay(FY - TH + 2, 12, '#fff3e2'); lay(FY - TH + 12, 6, '#d5304a'); for (let x = Math.ceil(sx / 26) * 26; x < ex - 8; x += 26) el(c, x, FY - 14 + ((x / 26) % 2) * 7, 3.6, 2.6, 'rgba(60,24,10,.55)'); if (ex < W) { rr(c, ex - 14, FY - TH + 2, 24, TH, 11, '#6b3a24'); }
  // lingkaran: dari luar ke dalam, tiga jalur warna
  el(c, cx, cy, R + 2, R + 2, '#6b3a24'); const pt = (i: number) => { const u = i / N, th = a0 + u * turns * TAU, r = R - u * turns * TH; return [th, r]; }; for (const [off, w, f] of [[TH * 0.34, TH * 0.66, '#7a452c'], [TH * 0.82, 15, '#fff3e2'], [TH * 0.66, 7, '#d5304a']] as const) { c.lineWidth = w; c.strokeStyle = f; c.beginPath(); for (let i = 0; i <= N; i++) { const [th, r] = pt(i), q = r - off; if (q < 3) break; c.lineTo(cx + q * Math.cos(th), cy + q * Math.sin(th)); } c.stroke(); } for (let i = 4; i < N; i += 5) { const [th, r] = pt(i), q = r - TH * (0.22 + 0.24 * ((i * 0.618) % 1)); if (q < 12) break; el(c, cx + q * Math.cos(th), cy + q * Math.sin(th), 3.6, 2.8, 'rgba(60,24,10,.55)'); } c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.arc(cx, cy, R - 8, Math.PI * 1.1, Math.PI * 1.55); c.stroke();
  el(c, cx, FY + 12, R * 0.9, 9, 'rgba(90,45,15,.25)');
  // gula aising di belakang gulungan
  put(c, 'g', (b) => { const q = mulberry32(9); for (let i = 0; i < 240; i++) el(b, 110 + q() * 1700, 862 + q() * 20, 1.5 + q() * 3, 1 + q() * 2, 'rgba(255,255,255,.8)'); for (const [x, s] of [] as [number, number][]) { b.save(); b.translate(x, 836); b.scale(s, s); b.beginPath(); b.moveTo(0, 36); b.bezierCurveTo(-52, 12, -48, -42, 0, -34); b.bezierCurveTo(48, -42, 52, 12, 0, 36); b.fillStyle = '#e0304a'; b.fill(); b.beginPath(); b.moveTo(-26, -34); b.lineTo(0, -52); b.lineTo(26, -34); b.lineTo(0, -24); b.fillStyle = '#5aa04e'; b.fill(); b.restore(); } }); void H;
}} />;
