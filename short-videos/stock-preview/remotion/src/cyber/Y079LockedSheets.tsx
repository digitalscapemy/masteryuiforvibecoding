import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const r = mulberry32(179), A = 92, N = 15;
const T = Array.from({length: N * N}, (_, n) => ({i: n % N, j: Math.floor(n / N), k: Math.floor(r() * 3), e: r()})).filter((c) => { const x = (c.i - c.j) * A * 0.866, y = (c.i + c.j - N + 1) * A * 0.5; return Math.abs(x) < 1100 && Math.abs(y) < 640; }).sort((a, b) => a.i + a.j - b.i - b.j);
const P = (x: number, y: number, z: number) => `${(960 + (x - y) * 0.866).toFixed(1)} ${(560 + (x + y) * 0.5 - z).toFixed(1)}`;
const C = (N - 1) / 2;
/** Lantai isometrik helaian dokumen: gelombang serangan menerbalikkan setiap helai jadi jubin merah bermangga, kemudian pulih. */
export const Y079LockedSheets: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#232a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#4a55b0" /><stop offset="1" stopColor="#1a1f4a" /></radialGradient><radialGradient id="v" cx="0.5" cy="0.52" r="0.72"><stop offset="0.5" stopColor="#141838" stopOpacity="0" /><stop offset="1" stopColor="#141838" stopOpacity="0.8" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {T.map((c, n) => {
          const d = Math.hypot(c.i - 4, c.j - 9) / 14, u = (((t - d * 0.36 + 0.12) % 1) + 1) % 1, f1 = Math.min(1, u / 0.07), f2 = Math.min(1, Math.max(0, (u - 0.5) / 0.07)), k = u < 0.5 ? f1 : f2, e = k * k * (3 - 2 * k), locked = u < 0.5 ? e > 0.5 : e < 0.5, an = Math.PI * e, cs = Math.cos(an), h = Math.sin(an) * 64 + 5 * wave(t, 2, d);
          const x = (c.i - C) * A, y = (c.j - C) * A, s = A * 0.45, w = s * Math.abs(cs), tilt = Math.sin(an) * s * (cs > 0 ? 1 : -1), Q = (a: number, b: number, z = 0) => P(x + a * w, y + b * s, h + a * tilt + z);
          const face = locked ? '#f0445a' : '#fbfaff', side = locked ? '#a81f3c' : '#b9bfe8';
          return (
            <g key={n} strokeLinejoin="round">
              <path d={`M${P(x - s, y - s, -6)}L${P(x + s, y - s, -6)}L${P(x + s, y + s, -6)}L${P(x - s, y + s, -6)}Z`} fill="#141838" opacity={0.4 - 0.2 * Math.sin(an)} />
              <path d={`M${Q(-1, 1)}L${Q(1, 1)}L${Q(1, 1, -11)}L${Q(-1, 1, -11)}Z`} fill={side} /><path d={`M${Q(1, -1)}L${Q(1, 1)}L${Q(1, 1, -11)}L${Q(1, -1, -11)}Z`} fill={side} opacity={0.8} />
              {locked ? <path d={`M${Q(-1, -1)}L${Q(1, -1)}L${Q(1, 1)}L${Q(-1, 1)}Z`} fill={face} /> : <><path d={`M${Q(-1, -1)}L${Q(0.45, -1)}L${Q(1, -0.45)}L${Q(1, 1)}L${Q(-1, 1)}Z`} fill={face} /><path d={`M${Q(0.45, -1)}L${Q(1, -0.45)}L${Q(0.45, -0.45)}Z`} fill="#c3c9f2" /></>}
              {w > 12 && (locked ? <><path d={`M${Q(-0.28, -0.1)}L${Q(-0.28, -0.42)}Q${Q(-0.28, -0.72)} ${Q(0, -0.72)}Q${Q(0.28, -0.72)} ${Q(0.28, -0.42)}L${Q(0.28, -0.1)}`} fill="none" stroke="#fff" strokeWidth={6} /><path d={`M${Q(-0.46, -0.12)}L${Q(0.46, -0.12)}L${Q(0.46, 0.6)}L${Q(-0.46, 0.6)}Z`} fill="#fff" stroke="#fff" strokeWidth={4} /><path d={`M${Q(0, 0.08)}L${Q(0, 0.38)}`} stroke="#c42a48" strokeWidth={8} strokeLinecap="round" /></>
                : <g stroke={['#6f7be0', '#4fc0d0', '#8a93e8'][c.k]} strokeWidth={5} strokeLinecap="round">{[-0.55, -0.2, 0.15, 0.5].map((b, i) => <path key={b} d={`M${Q(-0.68, b)}L${Q(i === 0 ? 0.1 : 0.68 - ((c.e * 10 + i * 3) % 5) * 0.12, b)}`} opacity={i ? 0.55 : 1} />)}</g>)}
              {(k > 0 && k < 1) && <path d={`M${Q(-1, -1)}L${Q(1, -1)}L${Q(1, 1)}L${Q(-1, 1)}Z`} fill="#fff" opacity={0.3 * Math.sin(an)} />}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#v)" />
      </svg>
    </AbsoluteFill>
  );
};
