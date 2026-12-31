import React from 'react';
import {AbsoluteFill} from 'remotion';
import {clamp, Cv, H, mix, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Lipatan Miura-ori sebenar (parameter Schenk–Guest), diunjur sendiri dan dilorek mengikut normal. */
const NI = 20, NJ = 16, a = 118, b = 118, gm = (62 * Math.PI) / 180;
export const K422MiuraFold: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f3dccd'}}>
      <Cv draw={(g) => {
        const q = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, '#fbeee4'); q.addColorStop(1, '#e9bfa9'); g.fillStyle = q; g.fillRect(0, 0, W, H);
        const th = 0.78 + 0.42 * wave(t, 1), ct = Math.cos(th), tg = Math.tan(gm), k = Math.sqrt(1 + ct * ct * tg * tg);
        const hh = a * Math.sin(th) * Math.sin(gm), S = (b * ct * tg) / k, Lh = a * Math.sqrt(1 - (Math.sin(th) * Math.sin(gm)) ** 2), Vv = b / k;
        const ay = -0.5, ax = 0.86, cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
        const P: number[][][] = [], F: {d: number; p: number[][]; s: number; e: number}[] = [];
        for (let i = 0; i <= NI; i++) { P.push([]); for (let j = 0; j <= NJ; j++) { const X = (i - NI / 2) * S, Y = (j - NJ / 2) * Lh + (i % 2 ? Vv : 0) - Vv / 2, Z = j % 2 ? hh : 0; const x1 = X * cy - Y * sy, y1 = X * sy + Y * cy, y2 = y1 * cx - Z * sx, z2 = y1 * sx + Z * cx, w = 2300 / (2300 - z2 * 0.9); P[i].push([1010 + x1 * w * 1.12, 700 + y2 * w * 1.12, z2, X, Y, Z]); } }
        for (let i = 0; i < NI; i++) for (let j = 0; j < NJ; j++) {
          const c = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]], u = [c[1][3] - c[0][3], c[1][4] - c[0][4], c[1][5] - c[0][5]], v = [c[3][3] - c[0][3], c[3][4] - c[0][4], c[3][5] - c[0][5]];
          const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]) || 1, s = (n[0] * -0.55 + n[1] * -0.5 + n[2] * 0.67) / l;
          F.push({d: (c[0][2] + c[2][2]) / 2, p: c, s, e: (i + j) % 7});
        }
        F.sort((m, n) => m.d - n.d);
        // bayang sentuh
        g.save(); g.translate(46, 86); g.beginPath(); const rim = [P[0][0], P[NI][0], P[NI][NJ], P[0][NJ]]; rim.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fillStyle = 'rgba(120,62,38,.13)'; g.fill(); g.restore();
        for (const f of F) {
          const s = clamp(0.5 + 0.62 * f.s), c = s > 0.5 ? mix('#f2b79c', '#fffaf5', (s - 0.5) * 2) : mix('#9a4f45', '#f2b79c', s * 2);
          g.beginPath(); f.p.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fillStyle = c; g.fill(); g.strokeStyle = mix(c, '#ffffff', 0.35); g.lineWidth = 1.6; g.lineJoin = 'round'; g.stroke();
        }
        const v = g.createLinearGradient(0, 0, 0, 520); v.addColorStop(0, 'rgba(251,238,228,.96)'); v.addColorStop(0.45, 'rgba(251,238,228,.6)'); v.addColorStop(1, 'rgba(251,238,228,0)'); g.fillStyle = v; g.fillRect(0, 0, W, 520);
      }} />
      <svg width={W} height={H} style={{position: 'absolute'}}><Vig c="#6e2f22" o={0.3} cy={0.4} /></svg>
    </AbsoluteFill>
  );
};
