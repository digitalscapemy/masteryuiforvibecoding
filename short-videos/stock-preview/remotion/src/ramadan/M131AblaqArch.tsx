import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Op art ablaq Syria: gerbang belang hitam putih bersarang mengalir masuk ke cahaya di tengah tanpa henti. */
const Q = 0.8, RINGS = 26, VX = 960, VY = 640; // nisbah gelang, titik lenyap
const NT = 25; // bilangan voussoir (ganjil supaya simetri)
// gerbang asas (unit 1 = separuh lebar): tiang dari y=1.02 ke 0, lengkung runcing hingga -1.2
const arc = (k: number, s: number): [number, number] => { // k 0..1 kiri bawah lengkung ke kanan, lengkung ogival
  const a = k * 2 - 1, sg = Math.sign(a) || 1, u = Math.abs(a); // u 1 pangkal, 0 puncak
  const th = (1 - u) * 1.16, R = 1.62;
  return [sg * (R * Math.cos(th) - (R - 1)) * s * (u === 0 ? 0.0001 : 1), -R * Math.sin(th) * 0.86 * s];
};
const F = (p: [number, number]) => `${p[0].toFixed(4)} ${p[1].toFixed(4)}`;
const make = (odd: number) => { let d = ''; const o = 1, i = Q;
  for (let v = 0; v < NT; v++) if (v % 2 === odd) { const pts: string[] = []; for (let q = 0; q <= 4; q++) pts.push(F(arc((v + q / 4) / NT, o))); for (let q = 4; q >= 0; q--) pts.push(F(arc((v + q / 4) / NT, i))); d += 'M' + pts.join('L') + 'Z'; }
  const n = 8; for (let r = 0; r < n; r++) if ((r + odd) % 2 === 1) for (const s of [-1, 1]) { const y0 = (r / n) * 1.04, y1 = ((r + 1) / n) * 1.04; d += `M${s * o} ${y0}L${s * o} ${y1}L${s * i} ${y1 * i}L${s * i} ${y0 * i}Z`; }
  return d; };
const EVEN = make(0), ODD = make(1);
const outline = (s: number) => 'M' + [[-s, 1.04 * s] as [number, number], ...Array.from({length: 41}, (_, i) => arc(i / 40, s)), [s, 1.04 * s] as [number, number]].map(F).join('L');
const FULL = outline(1), RIM = outline(Q + 0.012);
const FLOOR = (odd: number) => { let d = ''; const n = 11; for (let c = 0; c < n; c++) if (c % 2 === odd) { const a = -1 + (2 * c) / n, b = -1 + (2 * (c + 1)) / n; d += `M${a} 1.04L${b} 1.04L${b * Q} ${1.04 * Q}L${a * Q} ${1.04 * Q}Z`; } return d; };
const FE = FLOOR(0), FO = FLOOR(1);

export const M131AblaqArch: React.FC = () => {
  const t = useT(), f = (t * 4) % 4; // empat gelang = satu ulangan warna
  const K = '#17131c', C = '#f8f0df', B = '#b8432c';
  return (
    <AbsoluteFill style={{background: K}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="ce" cx="0.5" cy="0.56" r="0.5"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.35" stopColor="#ffeec0" /><stop offset="1" stopColor="#ffd98c" stopOpacity="0" /></radialGradient>
          <radialGradient id="vg" cx="0.5" cy="0.59" r="0.75"><stop offset="0.35" stopColor="#17131c" stopOpacity="0" /><stop offset="1" stopColor="#17131c" stopOpacity="0.72" /></radialGradient>
          <linearGradient id="sd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.16" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.3" /></linearGradient>
        </defs>
        {Array.from({length: RINGS}, (_, i) => { // gelang mengecil ke dalam
          const n = i - 8 + f, s = 700 * Math.pow(Q, n), par = i % 2;
          if (s > 6000 || s < 12) return null;
          const dim = Math.max(0, Math.min(0.5, (n + 2) * -0.1 + 0.2)), glow = Math.max(0, Math.min(0.7, (n - 5) / 9));
          return (
            <g key={i} transform={`translate(${VX} ${VY}) scale(${s})`}>
              <path d={FULL + 'Z'} fill={C} /><path d={par ? ODD : EVEN} fill={i % 4 === 1 ? B : K} /><path d={par ? ODD : EVEN} fill={K} opacity={i % 4 === 1 ? 0 : 1} />
              <path d={par ? FE : FO} fill={K} /><path d={par ? FO : FE} fill="#e8d9bd" />
              <path d={FULL} fill="none" stroke={K} strokeWidth={0.012} /><path d={RIM} fill="none" stroke="#e0a63c" strokeWidth={0.013} />
              <path d={FULL + 'Z'} fill="#17131c" opacity={dim} /><path d={FULL + 'Z'} fill="#ffe2a0" opacity={glow} />
            </g>);
        })}
        <ellipse cx={VX} cy={VY - 10} rx={250 + 14 * wave(t, 2)} ry={270 + 14 * wave(t, 2)} fill="url(#ce)" />
        <rect width={W} height={H} fill="url(#sd)" /><rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
