import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {Ctx, Cv, Grain, mod1, poly, smooth, starPts} from './M201CompassConstruct';

/** Petak Truchet berpusing 90 darjah (dua kali setiap loop) dan laluan lengkung bersambung semula. Gaya risograph dua plat. */
const S = 150, r = mulberry32(17);
type Cell = {x: number; y: number; s: number; ph: number; on: number};
const CELLS: Cell[] = [];
for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) {
  const edge = 5.4 + j * 0.62 + (r() - 0.5) * 1.6; // tepi bertangga, kanan atas kosong
  const x = i * S - 30, y = j * S - 30, s = r() > 0.5 ? 1 : 0;
  if (i < edge) CELLS.push({x, y, s, ph: (i * 0.055 + j * 0.035) % 1, on: 1});
}
const has = new Set(CELLS.map((c) => `${c.x},${c.y}`));
const BL = '#1c3d8f', OR = '#ff5a2b', CR = '#f7efdc';
const ang = (t: number, c: Cell) => { const p = mod1(t * 2 - c.ph * 2), half = Math.floor(((t * 2 - c.ph * 2) % 2 + 2) % 2); return (half + smooth(p / 0.36)) * (Math.PI / 2) + (c.s * Math.PI) / 2; };
const arcs = (g: Ctx, w: number, col: string, dash?: number) => {
  g.lineWidth = w; g.strokeStyle = col; if (dash) g.setLineDash([dash, dash]); else g.setLineDash([]);
  g.beginPath(); g.arc(-S / 2, -S / 2, S / 2, 0, Math.PI / 2); g.stroke(); g.beginPath(); g.arc(S / 2, S / 2, S / 2, Math.PI, Math.PI * 1.5); g.stroke(); g.setLineDash([]);
};
const plate = (g: Ctx, t: number, k: number) => {
  for (const c of CELLS) {
    const a = ang(t, c), q = Math.abs(Math.sin(a * 2)), s = 1 - 0.2 * q;
    g.save(); g.translate(c.x + S / 2, c.y + S / 2); g.scale(s, s); g.rotate(a); g.beginPath(); g.rect(-S / 2 - 0.4, -S / 2 - 0.4, S + 0.8, S + 0.8); g.clip();
    if (k === 0) { g.fillStyle = (Math.round((c.x + c.y) / S) % 2) ? '#ffd9b8' : '#ffc79c'; g.fillRect(-S, -S, 2 * S, 2 * S); arcs(g, 74, OR); arcs(g, 30, CR); }
    else { arcs(g, 88, 'rgba(28,61,143,0)'); g.lineWidth = 7; g.strokeStyle = BL; for (const R of [S / 2 - 40, S / 2 + 40]) { g.beginPath(); g.arc(-S / 2, -S / 2, R, 0, Math.PI / 2); g.stroke(); g.beginPath(); g.arc(S / 2, S / 2, R, Math.PI, Math.PI * 1.5); g.stroke(); } arcs(g, 11, BL, 14.73); }
    g.restore();
  }
  if (k === 1) for (let j = 0; j < 9; j++) for (let i = 0; i < 13; i++) { // bintang tetap di bucu petak
    const x = i * S - 30, y = j * S - 30; if (!has.has(`${x},${y}`) && !has.has(`${x - S},${y}`) && !has.has(`${x},${y - S}`) && !has.has(`${x - S},${y - S}`)) continue;
    const a = (TAU / 8) * smooth(mod1(t * 2 - (i * 0.055 + j * 0.035) * 2) / 0.5);
    poly(g, starPts(8, 21, 14.5, a, x, y), BL); g.beginPath(); g.arc(x, y, 5.5, 0, TAU); g.fillStyle = CR; g.fill();
  }
};
export const M206TruchetWeave: React.FC = () => (
  <AbsoluteFill style={{background: CR}}>
    <Cv draw={(g, t) => plate(g, t, 0)} style={{mixBlendMode: 'multiply'}} />
    <Cv draw={(g, t) => { g.translate(5, 4); plate(g, t, 1); }} style={{mixBlendMode: 'multiply'}} />
    <Grain o={0.3} size={1.6} seed={5} />
    <Grain o={0.3} size={0.9} seed={12} blend="screen" />
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, boxShadow: 'inset 0 0 160px rgba(120,80,30,0.18)'}} />
  </AbsoluteFill>
);
