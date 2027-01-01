import React from 'react';
import {H, TAU, W} from '../lib';
import {Cv, el, fillAll, flip, mod, put, sm} from './C0001TissueSquares';

/** Blueprint: laluan jatuh satu cebisan kertas dengan pusaran, sudut dan garis ukur. */
const WH = (a: number) => `rgba(235,245,255,${a})`;
const pos = (u: number) => { const s = Math.sin(TAU * 2.25 * u + 0.4); return {x: 620 + 330 * s, y: 110 + 820 * u - 46 * Math.cos(TAU * 4.5 * u + 0.8), a: 0.95 * Math.cos(TAU * 2.25 * u + 0.4)}; };
const S = Array.from({length: 241}, (_, i) => pos(i / 240));
export const C0038TrajectoryPlan: React.FC = () => <Cv d={(c, t) => {
  put(c, 'b', (k) => { fillAll(k, '#16479b'); for (let i = 0; i <= 64; i++) { k.fillStyle = WH(i % 5 ? 0.07 : 0.17); k.fillRect(i * 30, 0, 1.5, H); k.fillRect(0, i * 30, W, 1.5); } k.strokeStyle = WH(0.8); k.lineWidth = 3; k.strokeRect(40, 40, W - 80, H - 80); k.lineWidth = 1.5; k.strokeRect(52, 52, W - 104, H - 104); k.lineWidth = 2.5; k.beginPath(); k.moveTo(130, 110); k.lineTo(130, 930); k.stroke(); for (let i = 0; i <= 20; i++) { const y = 110 + i * 41; k.beginPath(); k.moveTo(130, y); k.lineTo(130 + (i % 5 ? 14 : 30), y); k.stroke(); } for (const [y, d] of [[110, 1], [930, -1]]) { k.beginPath(); k.moveTo(120, y + d * 22); k.lineTo(130, y); k.lineTo(140, y + d * 22); k.stroke(); } k.setLineDash([22, 10, 5, 10]); k.strokeStyle = WH(0.45); k.beginPath(); k.moveTo(620, 80); k.lineTo(620, 980); k.stroke(); k.setLineDash([]); k.beginPath(); k.moveTo(240, 960); k.lineTo(1000, 960); k.strokeStyle = WH(0.9); k.stroke(); for (let i = 0; i < 38; i++) { k.beginPath(); k.moveTo(250 + i * 20, 960); k.lineTo(238 + i * 20, 974); k.stroke(); }
    // butiran kepingan: pelan dan sisi
    k.strokeStyle = WH(0.9); k.lineWidth = 2.5; k.strokeRect(1640, 780, 150, 92); k.beginPath(); k.moveTo(1640, 904); k.quadraticCurveTo(1715, 888, 1790, 904); k.stroke(); k.strokeStyle = WH(0.5); k.lineWidth = 1.5; for (const x of [1640, 1790]) { k.beginPath(); k.moveTo(x, 760); k.lineTo(x, 735); k.stroke(); } k.beginPath(); k.moveTo(1640, 746); k.lineTo(1790, 746); k.stroke(); k.beginPath(); k.moveTo(1715, 770); k.lineTo(1715, 920); k.moveTo(1625, 826); k.lineTo(1805, 826); k.setLineDash([12, 6, 3, 6]); k.stroke(); });
  const u = mod(t * 1 + 0.55), fa = 1;
  c.strokeStyle = WH(0.35); c.lineWidth = 2; c.setLineDash([6, 12]); c.beginPath(); S.forEach((p) => c.lineTo(p.x, p.y)); c.stroke(); c.setLineDash([]);
  c.strokeStyle = WH(0.95); c.lineWidth = 3.5; c.beginPath(); for (let i = 0; i <= u * 240; i++) c.lineTo(S[i].x, S[i].y); c.stroke();
  for (let i = 1; i < 12; i++) { const v = i / 12, al = v < u ? sm(0, 0.05, u - v) * (1 - sm(0.9, 1, u)) : 0.12; const p = pos(v); flip(c, p.x, p.y, p.a * 0.75, 1.05, 0, 1, () => { c.strokeStyle = WH(al); c.lineWidth = 2.5; c.strokeRect(-58, -36, 116, 72); }); }
  // pusaran udara di titik balik
  [[0.072, 1], [0.294, -1], [0.516, 1], [0.738, -1]].forEach(([v, s]) => { const p = pos(v), on = sm(v, v + 0.06, u) * (1 - sm(v + 0.3, v + 0.55, u)); if (on <= 0) return; c.strokeStyle = WH(0.75 * on); c.lineWidth = 2.5; for (let j = 0; j < 2; j++) { c.beginPath(); for (let i = 0; i <= 40; i++) { const q = i / 40, a = s * (q * 9 - TAU * 4 * t) + j * Math.PI, R = 6 + 46 * q; c.lineTo(p.x + s * 130 + R * Math.cos(a), p.y - 20 + R * Math.sin(a)); } c.stroke(); } });
  const al = sm(0, 0.02, u) * (1 - sm(0.97, 1, u)), p = pos(u); c.globalAlpha = al * fa;
  c.strokeStyle = WH(0.7); c.lineWidth = 2; c.setLineDash([8, 7]); c.beginPath(); c.moveTo(130, p.y); c.lineTo(p.x - 80, p.y); c.moveTo(p.x, p.y + 30); c.lineTo(p.x, 960); c.stroke(); c.setLineDash([]); el(c, 130, p.y, 9, 9, '#ffd75e');
  c.strokeStyle = '#ffd75e'; c.lineWidth = 3; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + 150, p.y); c.stroke(); c.beginPath(); c.arc(p.x, p.y, 118, Math.min(0, p.a * 0.75), Math.max(0, p.a * 0.75)); c.stroke();
  flip(c, p.x, p.y, p.a * 0.75, 1.05, 0, 1, () => { c.fillStyle = 'rgba(255,215,94,.95)'; c.fillRect(-62, -40, 124, 80); c.strokeStyle = '#fff'; c.lineWidth = 3; c.strokeRect(-62, -40, 124, 80); });
  const vx = pos(u + 0.004).x - p.x, vy = pos(u + 0.004).y - p.y, m = Math.hypot(vx, vy), e = [p.x + (vx / m) * 130, p.y + (vy / m) * 130]; c.strokeStyle = '#ff9d7a'; c.lineWidth = 4; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(e[0], e[1]); const q = Math.atan2(vy, vx); c.moveTo(e[0] - 20 * Math.cos(q - 0.5), e[1] - 20 * Math.sin(q - 0.5)); c.lineTo(e[0], e[1]); c.lineTo(e[0] - 20 * Math.cos(q + 0.5), e[1] - 20 * Math.sin(q + 0.5)); c.stroke(); c.globalAlpha = 1;
}} />;
