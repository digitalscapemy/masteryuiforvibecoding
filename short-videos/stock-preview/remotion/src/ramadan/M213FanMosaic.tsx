import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W} from '../lib';
import {css, Ctx, Cv, mixc, P2, P3, pol, poly, rgb} from './M201CompassConstruct';

/** Mozek kipas sisik dilihat serong dekat: kilau emas mengalir baris demi baris. */
const R = 200, RINGS = 6, ROW = R * 0.5;
const cam = (u: number, v: number): P2 => { const z = 1 + (v + 200) * 0.00072 + (1700 - u) * 0.00026; const k = 1.36 / z; return [W * 0.62 + (u - 1150) * k, H * 1.02 - (v + 60) * k * 0.9]; };
const PAL = ['#fff0c2', '#0c4f5e', '#127a86', '#1fa3a3', '#59c9bd', '#d79a2b'].map(rgb);
type T = {p: P2[]; c: P3; ph: number; gold: number; s: number; nz: number};
const TS: T[] = []; const FAN: P2[][] = []; const OR: number[] = [];
(() => {
  const r = mulberry32(31);
  for (let j = 21; j >= -3; j--) for (let i = -8; i < 12; i++) {
    const cx = i * 2 * R + (j & 1 ? R : 0), cy = j * ROW; const o = cam(cx, cy + R * 0.5); if (o[0] < -280 || o[0] > W + 280 || o[1] < -280 || o[1] > H + 330) continue;
    FAN.push(Array.from({length: 33}, (_, q) => { const p = pol(R, (q / 32) * TAU); return cam(cx + p[0], cy + p[1]); })); OR.push(TS.length);
    for (let q = RINGS; q >= 1; q--) {
      const r1 = (q / RINGS) * R, r0 = ((q - 1) / RINGS) * R, n = q === 1 ? 5 : Math.round((Math.PI * (r0 + r1)) / 2 / 33);
      for (let k = 0; k < n; k++) {
        const g = 1.9, a0 = (k / n) * Math.PI, a1 = ((k + 1) / n) * Math.PI, j2 = () => (r() - 0.5) * 2.4, rr0 = r0 + g, rr1 = r1 - g;
        const pt = (rad: number, a: number, da: number): P2 => { const p = pol(rad, a + da / Math.max(rad, 14)); return cam(cx + p[0] + j2(), cy + p[1] + j2()); };
        TS.push({p: [pt(rr0, a0, g), pt(rr1, a0, g), pt(rr1, a1, -g), pt(rr0, a1, -g)], c: PAL[q - 1], ph: (cx * 0.35 + cy) / 1500 + r() * 0.16, gold: q === RINGS || q === 1 ? 1 : 0, s: 0.8 + r() * 0.34, nz: r()});
      }
    }
  }
  OR.push(TS.length);
})();
const draw = (g: Ctx, t: number) => {
  g.fillStyle = '#0a2a30'; g.fillRect(0, 0, W, H);
  FAN.forEach((f, z) => {
    poly(g, f, '#e8dcc4', 'rgba(6,30,36,0.55)', 5);
    for (let i = OR[z]; i < OR[z + 1]; i++) {
      const q = TS[i], w = Math.max(0, Math.sin(TAU * (t * 2 - q.ph))) ** 5, tw = Math.max(0, Math.sin(TAU * (t * (q.nz > 0.5 ? 3 : 2) + q.nz * 7))) ** 24;
      let c: P3 = [q.c[0] * q.s, q.c[1] * q.s, q.c[2] * q.s]; c = mixc(c, q.gold ? [255, 246, 200] : [176, 246, 236], w * (q.gold ? 0.85 : 0.42)); if (q.gold) c = mixc(c, [255, 255, 245], tw * 0.8);
      const P = q.p; poly(g, P, css(c));
      g.lineWidth = 1.8; g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[1]); g.lineTo(...P[2]); g.strokeStyle = 'rgba(255,255,255,0.34)'; g.stroke(); g.beginPath(); g.moveTo(...P[2]); g.lineTo(...P[3]); g.lineTo(...P[0]); g.strokeStyle = 'rgba(0,20,30,0.42)'; g.stroke();
      if (w > 0.25) { const m: P2 = [(P[0][0] + P[2][0]) / 2, (P[0][1] + P[2][1]) / 2]; g.globalAlpha = (w - 0.25) * (q.gold ? 0.9 : 0.35); poly(g, [P[1], P[2], m], '#fffbe8'); g.globalAlpha = 1; }
    }
  });
};
export const M213FanMosaic: React.FC = () => (
  <AbsoluteFill><Cv draw={draw} />
    <AbsoluteFill style={{background: 'linear-gradient(78deg, rgba(4,26,32,0) 48%, rgba(4,26,32,0) 60%), linear-gradient(102deg, rgba(3,24,30,0.94) 0%, rgba(3,24,30,0.8) 22%, rgba(3,24,30,0) 50%), radial-gradient(circle at 74% 30%, rgba(255,232,170,0.28), rgba(0,0,0,0) 46%)'}} /></AbsoluteFill>
);
