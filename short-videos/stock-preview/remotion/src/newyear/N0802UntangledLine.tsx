import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** benang kusut menjadi garis lurus: simpulan terurai dari kiri ke kanan. */
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const N = 420, K = rnd(5, 9, 4);
const BASE = rep(N, (i) => { const u = i / (N - 1); let x = 0, y = 0; K.forEach((k, j) => { x += Math.sin(TAU * (u * (3 + j * 1.9) + k[0])) * 120 / (1 + j * 0.22); y += Math.cos(TAU * (u * (2.4 + j * 2.1) + k[1])) * 96 / (1 + j * 0.22); }); return [x, y]; });

export const N0802UntangledLine: React.FC = () => {
  const t = useT();
const k = env(t + 0.5, 0.02, 0.34, 0.7, 0.28);
const P = BASE.map(([x, y], i) => { const u = i / (N - 1), f = 1 - ss(u - 0.28, u + 0.02, k * 1.3 - 0.02), lx = -40 + u * 2000, cx = 1330 - 160 * k + Math.sin(TAU * t) * 10, w = f; const loop = Math.sin(u * 60) * 30 * (f > 0.02 && f < 0.98 ? Math.sin(Math.PI * f) : 0); return [lx * (1 - w) + (cx + x) * w + loop, 470 * (1 - w) + (470 + y) * w + 7 * Math.sin(TAU * (u * 3 - t * 2)) * (1 - w) + loop * 0.7]; });
const d = 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  return (
    <AbsoluteFill style={{background: '#fbf4e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect {...R(W, H)} fill="#fbf4e6" /><circle cx={1340} cy={470} r={300 + 12 * wave(t, 1)} fill="#ffd9c2" opacity={0.55} /><circle cx={420} cy={470} r={190 + 12 * wave(t, 1, 0.4)} fill="#d6e6ef" opacity={0.7} />
<path d={d} fill="none" stroke="#c98f6a" strokeOpacity={0.22} strokeWidth={15} strokeLinejoin="round" transform="translate(8 15)" /><path d={d} fill="none" stroke="#1f2f5c" strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" /><path d={d} fill="none" stroke="#fbf4e6" strokeWidth={2.4} strokeDasharray="7 15" opacity={0.7} />
<path d="M300 840H1620" stroke="#1f2f5c" strokeWidth={3} opacity={0.16} />{rep(12, (i) => <circle key={i} cx={300 + i * 120} cy={840} r={6 + 7 * (k > i / 12 ? 1 : 0)} fill={k > i / 12 ? '#f0735a' : '#1f2f5c'} opacity={k > i / 12 ? 1 : 0.3} />)}
      </svg>
    </AbsoluteFill>
  );
};
