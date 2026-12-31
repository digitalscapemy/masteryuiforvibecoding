import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Merpati pos mengepak membawa sampul bermeterai, awan art deco bergerak. */
const N = '#0e1c3a', G = '#d9ab55', G2 = '#f6dca0', IV = '#f8f0df';
const wing = (f: number, n: number, far: boolean) => {
  // f -1..1 : bawah..atas. Bulu berlapis sebagai bilah art deco
  const base = -18 - f * 62;
  return Array.from({length: n}, (_, i) => {
    const u = i / (n - 1), a = base - 74 + u * 92 + (1 - Math.abs(f)) * u * 10, l = (430 - u * 190) * (0.86 + 0.14 * f * (f > 0 ? 1 : -0.4)), w = 34 - u * 6;
    const d = `M0 ${-w * 0.5}C${l * 0.4} ${-w} ${l * 0.86} ${-w * 0.9} ${l} 0C${l * 0.86} ${w * 0.5} ${l * 0.4} ${w * 0.7} 0 ${w * 0.5}Z`;
    return <g key={i} transform={`rotate(${180 + 90 + a * -1 - 90})`}><g transform="scale(1 1)"><path d={d} fill={far ? '#8ea3c4' : i % 2 ? '#e6dcc8' : IV} stroke={N} strokeWidth={3} /><path d={`M${l * 0.12} 0H${l * 0.9}`} stroke={far ? '#5f779e' : G} strokeWidth={4} /></g></g>;
  });
};
const Cloud: React.FC<{y: number; L: number; k: number; t: number; R: number; c: string; l: string}> = ({y, L, k, t, R, c, l}) => {
  const x0 = -((k * t) % 1) * L, set = [[0, 0, 1], [0.24, 0.16, 0.74], [0.46, -0.06, 1.12], [0.7, 0.18, 0.68], [0.88, 0.06, 0.86]];
  return <g>{Array.from({length: Math.ceil(W / L) + 2}, (_, q) => set.map(([a, b, s], i) => <g key={`${q}${i}`} transform={`translate(${x0 + q * L + a * L} ${y + b * R})`}>{[1, 0.8, 0.6, 0.4, 0.2].map((z, j) => <circle key={z} r={R * s * z} fill={j % 2 ? l : c} stroke={G} strokeWidth={j ? 3 : 5} />)}</g>))}</g>;
};
export const M319PigeonPost: React.FC = () => {
  const t = useT(), f = wave(t, 8), f2 = wave(t, 8, -0.06), by = -f2 * 20 + wave(t, 1) * 18, sw = wave(t, 4, 0.1) * 9;
  return (
    <AbsoluteFill style={{background: N}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1630" /><stop offset="1" stopColor="#2a4a7c" /></linearGradient><linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe7b4" /><stop offset="0.5" stopColor="#d9ab55" /><stop offset="1" stopColor="#a87830" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#s)" />
        {/* pancaran art deco */}
        <g transform="translate(1240 470)">{Array.from({length: 48}, (_, i) => <path key={i} transform={`rotate(${i * 7.5 + 15 * t})`} d={`M${330} -${3 + (i % 2) * 7}L1500 -${12 + (i % 2) * 40}V${12 + (i % 2) * 40}L330 ${3 + (i % 2) * 7}Z`} fill={i % 2 ? '#3a5c92' : G} opacity={i % 2 ? 0.28 : 0.34} />)}
          {[330, 300, 288].map((r, i) => <circle key={r} r={r} fill={i === 2 ? '#132650' : 'none'} stroke={G} strokeWidth={i ? 3 : 9} />)}
          <path d="M70 -262A270 270 0 1 0 262 70A222 222 0 1 1 70 -262Z" fill="url(#go)" transform="rotate(8)" /></g>
        {Array.from({length: 22}, (_, i) => { const x = (i * 197) % 1000 + 20, y = 60 + ((i * 131) % 620), s = 5 + (i % 4) * 4, o = 0.6 + 0.4 * wave(t, 1 + (i % 3), i * 0.27); return <path key={i} d={`M${x} ${y - s * 2}L${x + s * 0.4} ${y - s * 0.4}L${x + s * 2} ${y}L${x + s * 0.4} ${y + s * 0.4}L${x} ${y + s * 2}L${x - s * 0.4} ${y + s * 0.4}L${x - s * 2} ${y}L${x - s * 0.4} ${y - s * 0.4}Z`} fill={G2} opacity={o} />; })}
        <Cloud y={930} L={960} k={1} t={t} R={190} c="#20396a" l="#2c4a80" />
        {/* merpati menghadap kiri */}
        <g transform={`translate(1200 ${500 + by}) rotate(${-4 + f2 * 2})`}>
          <g transform="translate(20 -50) scale(-0.86 0.86) rotate(4)">{wing(f, 8, true)}</g>
          {/* ekor */}
          {[-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`translate(210 34) rotate(${8 + i * (9 + f2 * 1.5)})`}><path d="M0 -17C80 -24 180 -30 226 -14L236 0L226 14C180 26 80 20 0 17Z" fill={i % 2 ? '#e6dcc8' : IV} stroke={N} strokeWidth={3} /><path d="M190 -20V20M205 -18V18" stroke={G} strokeWidth={6} /></g>)}
          {/* badan */}
          <path d="M-300 -72C-290 -130 -220 -142 -178 -104C-120 -96 60 -110 220 6C250 30 236 54 200 56C120 90 -30 130 -140 80C-210 46 -230 10 -248 -24C-268 -34 -290 -44 -300 -72Z" fill={IV} stroke={N} strokeWidth={4} />
          <path d="M-250 -24C-220 20 -190 60 -120 84C-20 120 100 90 190 58C80 70 -60 80 -130 34C-190 0 -200 -40 -178 -104C-220 -100 -248 -70 -250 -24Z" fill="#cdbfa6" opacity={0.7} />
          <path d="M-196 -108C-170 -60 -178 -20 -214 14M-176 -106C-146 -56 -156 -6 -190 40M-154 -102C-122 -50 -134 10 -164 60" stroke={G} strokeWidth={7} fill="none" />
          <circle cx={-250} cy={-84} r={14} fill={G} /><circle cx={-250} cy={-84} r={8} fill={N} /><path d="M-296 -84L-346 -66L-294 -54Q-286 -70 -296 -84Z" fill={G} stroke={N} strokeWidth={3} />
          {/* sampul */}
          <g transform={`translate(-338 -62) rotate(${sw})`}><path d="M0 0C-10 26 -14 40 -4 62M0 0C14 22 18 40 12 62" stroke="#b9323a" strokeWidth={6} fill="none" /><g transform="translate(4 62)"><rect x={-112} y={0} width={224} height={142} rx={6} fill="#f3dfb6" stroke={N} strokeWidth={4} /><path d="M-112 6L0 84L112 6" fill="#e4c88f" stroke="#a87830" strokeWidth={4} /><path d="M-112 140L-30 66M112 140L30 66" stroke="#a87830" strokeWidth={3} /><circle cy={80} r={27} fill="#b9323a" stroke="#7d1c28" strokeWidth={4} /><path transform="translate(0 80) scale(0.17)" d="M34 -80A88 88 0 1 0 80 36A71 71 0 1 1 34 -80Z" fill="#f6b9a6" /><rect x={-104} y={8} width={208} height={126} rx={4} fill="none" stroke={G} strokeWidth={3} strokeDasharray="12 7" /></g></g>
          <g transform="translate(-20 -54) scale(-1 1)">{wing(f, 10, false)}<path d="M-60 26C-20 -30 50 -40 90 -6C60 40 -10 60 -60 26Z" fill={IV} stroke={N} strokeWidth={3} /></g>
        </g>
        <Cloud y={1040} L={640} k={3} t={t} R={150} c={N} l="#1d3560" />
        <path d={`M34 34H${W - 34}V${H - 34}H34Z`} fill="none" stroke={G} strokeWidth={6} /><path d={`M52 52H${W - 52}V${H - 52}H52Z`} fill="none" stroke={G} strokeWidth={2.5} />
        {[[34, 34, 0], [W - 34, 34, 90], [W - 34, H - 34, 180], [34, H - 34, 270]].map(([x, y, a]) => <g key={a} transform={`translate(${x} ${y}) rotate(${a})`}>{[120, 90, 60].map((r, i) => <path key={r} d={`M0 0H${r}A${r} ${r} 0 0 1 0 ${r}Z`} fill={i % 2 ? G : N} stroke={G} strokeWidth={4} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
