import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, wave} from '../lib';
import {Bike, Ctx, Cv, mod, P2, poly, rnd, S} from './kit1720';

/** Linocut: cerun gunung daripada cukilan pisau yang mengalir turun, basikal mendaki rabung. */
const K = '#123a2c', CR = '#f3ead2';
const rid = (x: number) => 860 - x * 0.27 + 20 * Math.sin(x / 170);
const gouge = (c: Ctx, x: number, y: number, a: number, l: number, w: number, k = CR) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = k; c.beginPath(); c.moveTo(-l / 2, 0); c.quadraticCurveTo(-l * 0.1, -w, l / 2, -w * 0.15); c.quadraticCurveTo(-l * 0.05, w * 0.9, -l / 2, 0); c.fill(); c.restore(); };
const draw = (c: Ctx, t: number) => {
  c.fillStyle = CR; c.fillRect(0, 0, 1920, 1080);
  /* matahari ukiran */ for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, r0 = 150, r1 = 236 + 120 * (i % 2) + 24 * Math.sin(TAU * (t * 2 + i / 6)); gouge(c, 420 + ((r0 + r1) / 2) * Math.cos(a), 300 + ((r0 + r1) / 2) * Math.sin(a), a, r1 - r0, 8, K); } c.fillStyle = K; c.beginPath(); c.arc(420, 300, 126, 0, TAU); c.fill(); for (let i = 0; i < 15; i++) gouge(c, 420, 196 + i * 15, 0.02, 2 * Math.sqrt(Math.max(0, 118 ** 2 - (i * 15 - 104) ** 2)) - 10, 3.6);
  rnd(4, 5, (r, i) => { const x = mod(i / 5 + t) * 2500 - 300, y = 90 + i * 36; for (let j = 0; j < 5; j++) gouge(c, x + (r() - 0.5) * 90, y + j * 13, 0, 210 + r() * 130, 5, K); });
  /* gunung jauh */ const far: P2[] = [[-20, 1100], [-20, 640], [240, 520], [420, 590], [760, 380], [980, 500], [1250, 250], [1480, 400], [1700, 210], [1940, 330], [1940, 1100]]; poly(c, far, K); c.save(); poly(c, far); c.beginPath(); far.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.clip(); rnd(6, 520, (r) => { const x = r() * 1960, y0 = 220 + r() * 760, side = (x % 480) / 480 < 0.5; gouge(c, x, y0, side ? 2.0 : 1.1, 44 + r() * 60, 5.5); }); c.restore();
  /* cerun depan dengan aliran */ const pr: P2[] = [[-20, 1100]]; for (let x = -20; x <= 1940; x += 20) pr.push([x, rid(x)]); pr.push([1940, 1100]); c.lineWidth = 15; c.strokeStyle = CR; c.beginPath(); pr.slice(1, -1).forEach((p, i) => (i ? c.lineTo(p[0], p[1] - 7) : c.moveTo(p[0], p[1] - 7))); c.stroke(); poly(c, pr, K);
  for (let j = 0; j < 17; j++) for (let i = 0; i < 27; i++) { const h = mod(i * 0.618 + j * 0.377), q = mod(i / 27 - t + j * 0.13), x = q * 2120 - 100, d = 46 + j * 34 + h * 12, y = rid(x) + d + 13 * Math.sin(x / 90 + j), e = Math.atan2(rid(x + 10) - rid(x - 10), 20) + 0.14 * Math.cos(x / 90 + j); if (y > 1110) continue; gouge(c, x, y, e, 46 + h * 44 + j * 2, 5 + j * 0.45); }
  /* batu dan pain */ for (const [x, s] of [[170, 1.1], [330, 0.8], [1560, 0.9], [1760, 1.15]]) { const y = rid(x) + 10; c.fillStyle = K; poly(c, [[x, y - 250 * s], [x + 66 * s, y], [x - 66 * s, y]], K, CR, 6); for (let k = 0; k < 8; k++) for (const e of [-1, 1]) gouge(c, x + e * (9 + k * 3.4) * s, y - (210 - k * 26) * s, e > 0 ? 0.7 : Math.PI - 0.7, (18 + k * 5) * s, 4.5 * s); }
};
export const P0955LinocutClimber: React.FC = () => { const t = useT(), X = 960, a = (Math.atan2(rid(X + 120) - rid(X - 120), 240) * 180) / Math.PI, c = {f: K, tire: K, rim: K, sp: K, seat: K, bar: K, metal: K}, h = {f: CR, tire: CR, rim: CR, sp: CR, seat: CR, bar: CR, metal: CR}; return <AbsoluteFill><Cv draw={draw} s={1.5} /><S bg="transparent"><g transform={`translate(0 ${rid(X) - 12 + 2 * wave(t, 6)}) rotate(${a} ${X} 0)`}>{[[-5, 0], [5, 0], [0, -6], [0, 5]].map(([u, v], i) => <Bike key={i} x={X + u} y={v} s={1.5} kind="mtb" a={t * 360 * 2} k={t * 360 * 3} n={10} c={h} />)}<Bike x={X} y={0} s={1.5} kind="mtb" a={t * 360 * 2} k={t * 360 * 3} n={10} c={c} /></g></S></AbsoluteFill>; };
