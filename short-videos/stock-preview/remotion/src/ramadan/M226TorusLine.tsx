import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, wave} from '../lib';
import {cross, css, Ctx, Cv, dot, Grain, mixc, norm, P2, P3, poly, rgb, rotX, rotZ, sub} from './M201CompassConstruct';

/** Torus dengan keratan rentas bintang lapan yang berpintal; line art dakwat biru dengan garis tersembunyi dibuang. */
const NU = 88, NV = 16, CX = 735, CY = 540, S = 345;
const IV = rgb('#fbf7ec'), INK = rgb('#17357f'), TINT = rgb('#b9cdf2');
const draw = (g: Ctx, t: number) => {
  const pt = (i: number, j: number): P3 => {
    const a = (i / NU) * TAU, b = (j / NV) * TAU + a + (t * TAU) / 8, r = j & 1 ? 0.27 : 0.42, R = 1 + r * Math.cos(b), z = r * Math.sin(b);
    return rotX(rotZ([R * Math.cos(a), R * Math.sin(a), z], (t * TAU) / 8), 0.86 + 0.1 * wave(t, 1));
  };
  const V: P3[][] = Array.from({length: NU + 1}, (_, i) => Array.from({length: NV}, (_, j) => pt(i, j)));
  const pr = (v: P3): P2 => { const k = 6 / (6 - v[2]); return [CX + v[0] * S * k, CY + v[1] * S * k]; };
  const q: {p: P3[]; z: number; n: P3; r: number}[] = [];
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const p = [V[i][j], V[i + 1][j], V[i + 1][(j + 1) % NV], V[i][(j + 1) % NV]], n = norm(cross(sub(p[1], p[0]), sub(p[3], p[0]))); q.push({p, n, z: p[0][2] + p[1][2] + p[2][2] + p[3][2], r: j}); }
  q.sort((a, b) => a.z - b.z); const L = norm([-0.5, -0.7, 0.55]); g.lineJoin = 'round';
  for (const f of q) {
    const d = Math.abs(dot(f.n, L)), dp = Math.min(1, Math.max(0, (f.z / 4 + 1.1) / 2.2)), P = f.p.map(pr), fill = css(mixc(TINT, IV, Math.min(1, d * 1.5)));
    poly(g, P, fill, fill, 0.8); g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[3]); g.strokeStyle = css(INK, 0.4 + 0.45 * dp); g.lineWidth = 0.9 + 0.9 * dp; g.stroke();
    g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[1]); g.lineWidth = f.r % 2 ? 1 + dp : 1.8 + 2 * dp; g.strokeStyle = css(INK, 0.7 + 0.3 * dp); g.stroke(); g.beginPath(); g.moveTo(...P[3]); g.lineTo(...P[2]); g.lineWidth = f.r % 2 ? 1.8 + 2 * dp : 1 + dp; g.stroke();
  }
};
export const M226TorusLine: React.FC = () => (
  <AbsoluteFill style={{background: '#fbf7ec'}}>
    <Cv res={0.1} style={{opacity: 0.4}} draw={(g) => { g.fillStyle = '#c9cfe0'; g.beginPath(); g.ellipse(CX + 60, 985, 420, 34, 0, 0, TAU); g.fill(); }} />
    <Cv draw={draw} />
    <Grain o={0.1} />
  </AbsoluteFill>
);
