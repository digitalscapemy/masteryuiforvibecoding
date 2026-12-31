import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Origami: kertas lipat akordion hiperbola (pelana) merah-putih melentur dan memulas perlahan. */
const N = 13, M = 4;
export const W488PleatedSaddle: React.FC = () => {
  const t = useT(), bend = 0.62 + 0.42 * wave(t, 1), tw = 0.5 * wave(t, 1, 0.25), yaw = 0.62 + 0.28 * wave(t, 1, 0.1), pit = 0.78, cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit), S = 372;
  // titik pada gelang segi empat sepusat k, sudut u(0..4), pelana z = b (x^2 - y^2), lipatan gunung/lembah
  const pt = (k: number, u: number) => { const s = k / N, q = Math.floor(u) % 4, f = u - Math.floor(u), C = [[-1, -1], [1, -1], [1, 1], [-1, 1]], a = C[q], b = C[(q + 1) % 4]; let x = (a[0] + (b[0] - a[0]) * f) * s, y = (a[1] + (b[1] - a[1]) * f) * s; const r = Math.hypot(x, y), z0 = (x * y) * 0.62 * bend + (k % 2 ? 0.024 : -0.024) * (0.5 + s); const an = tw * r * 0.55, ca = Math.cos(an), sa = Math.sin(an), sh = 1 - 0.16 * Math.abs(bend) * r * 0.6; const X = (x * ca - y * sa) * sh, Y = (x * sa + y * ca) * sh; x = X; y = Y; return [x, y, z0]; };
  const pj = (p: number[]) => { const x = p[0] * cy - p[1] * sy, y = p[0] * sy + p[1] * cy, z = p[2], y1 = y * cp - z * sp, z1 = y * sp + z * cp, k = 4.4 / (4.4 - z1); return [1200 + x * S * 1.02 * k, 545 + y1 * S * 1.02 * k, z1, x, y1]; };
  const F: {d: number; el: React.ReactNode}[] = [];
  for (let k = 1; k <= N; k++) for (let e = 0; e < 4; e++) for (let m = 0; m < M; m++) { const u0 = e + m / M, u1 = e + (m + 1) / M - 1e-6; if (k === 1 && false) continue; const A = [pt(k - 1, u0), pt(k, u0), pt(k, u1), pt(k - 1, u1)], P = A.map(pj), q3 = P.map((q) => [q[3], q[4], q[2]]), v = [0, 1, 2].map((i) => q3[1][i] - q3[0][i]), w0 = [0, 1, 2].map((i) => q3[2][i] - q3[1][i]); let n = [v[1] * w0[2] - v[2] * w0[1], v[2] * w0[0] - v[0] * w0[2], v[0] * w0[1] - v[1] * w0[0]]; const L = Math.hypot(...n) || 1; n = n.map((q) => q / L); if (n[2] < 0) n = n.map((q) => -q); const lt = 0.5 + 0.62 * Math.max(0, n[0] * -0.5 + n[1] * -0.62 + n[2] * 0.6), red = k % 2 === 1, c = red ? [232, 58, 48] : [255, 250, 242], col = `rgb(${c.map((q) => Math.min(255, Math.round(q * lt * 1.06))).join(',')})`; F.push({d: P.reduce((q, z) => q + z[2], 0) / 4, el: <path key={`${k}${e}${m}`} d={'M' + P.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + 'Z'} fill={col} stroke={col} strokeWidth={1.1} strokeLinejoin="round" />}); }
  F.sort((p, q) => p.d - q.d);
  const cor = [0, 1, 2, 3].map((u) => pj(pt(N, u)));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1ece4" /><stop offset="1" stopColor="#c6b8a6" /></linearGradient><radialGradient id="s"><stop offset="0" stopColor="#4a2f20" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2f20" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-200 + i * 560} -20L${-620 + i * 560} 1100H${-440 + i * 560}L${-20 + i * 560} -20Z`} fill="#fff" opacity={0.2 + 0.04 * wave(t, 1, i * 0.25)} />)}
      <ellipse cx={1230} cy={850} rx={560} ry={120} fill="url(#s)" /><ellipse cx={(cor[0][0] + cor[1][0]) / 2} cy={880} rx={240} ry={44} fill="url(#s)" opacity={0.6} />
      {F.map((f) => f.el)}
      <path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
