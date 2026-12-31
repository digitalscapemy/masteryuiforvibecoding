import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Minimal: kepingan seramik matte berwarna kulit manusia. Gelombang melanin menyapu, kepingan condong dan bertukar nada. */
const r = mulberry32(48), NX = 20, NY = 12, S = 104;
const TONE = [[255, 226, 204], [247, 207, 176], [235, 184, 146], [214, 155, 113], [184, 122, 82], [146, 90, 58], [104, 62, 42], [68, 41, 31]];
const T = Array.from({length: NX * NY}, (_, i) => ({x: (i % NX) * S - 80, y: Math.floor(i / NX) * S - 84, n: (r() - 0.5) * 0.9, k: r()}));
const mix = (v: number, l = 1) => {const x = Math.min(6.999, Math.max(0, v)), i = Math.floor(x), f = x - i; return `rgb(${[0, 1, 2].map((k) => Math.round(Math.min(255, (TONE[i][k] + (TONE[i + 1][k] - TONE[i][k]) * f) * l))).join(',')})`;};
export const D244SkinToneTiles: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#5a382a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="hl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.4" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3a1f14" stopOpacity="0.28" /></linearGradient>
          <radialGradient id="lt" cx="0.22" cy="0.12" r="1"><stop offset="0" stopColor="#fff4e2" stopOpacity="0.32" /><stop offset="0.5" stopColor="#fff4e2" stopOpacity="0" /><stop offset="1" stopColor="#1f0e08" stopOpacity="0.4" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#6b4636" />
        {T.map((q, i) => {
          const d = (q.x * 0.8 + q.y) / 2300, w = Math.sin(TAU * (d - t)), v = 3.4 + 3.1 * w + q.n, tilt = Math.cos(TAU * (d - t)), h = Math.max(0, tilt) ** 2;
          const cx = q.x + S / 2, cy = q.y + S / 2, sx = 1 - Math.abs(tilt) * 0.05, off = 5 + h * 15;
          return (
            <g key={i}>
              <rect x={cx - 47} y={cy - 47} width={94} height={94} rx={15} fill="#2f1710" opacity={0.36} transform={`translate(${off} ${off * 1.2})`} />
              <g transform={`translate(${cx - h * 6} ${cy - h * 7}) rotate(${tilt * 2.4}) scale(${(sx + h * 0.05) * 1} ${1 + h * 0.05})`}>
                <rect x={-48} y={-46} width={96} height={96} rx={16} fill={mix(v, 0.74)} /><rect x={-48} y={-49} width={96} height={95} rx={16} fill={mix(v)} /><rect x={-48} y={-49} width={96} height={95} rx={16} fill="url(#hl)" />
                {q.k > 0.62 && <g fill={mix(v + 1.3)} opacity={0.6}>{[0, 1, 2].map((m) => <circle key={m} cx={-24 + ((q.k * 997 * (m + 1)) % 48)} cy={-26 + ((q.k * 577 * (m + 2)) % 50)} r={2.4 + m} />)}</g>}
              </g>
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
