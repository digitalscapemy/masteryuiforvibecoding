import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Airbrush: botol semburan hidung condong, picu ditekan, kabus halus mengembang kon ke kanan atas. */
const r = mulberry32(349), SM = (u: number) => { const c = Math.max(0, Math.min(1, u)); return c * c * (3 - 2 * c); };
const P = Array.from({length: 330}, () => { const a = (r() + r() + r()) / 1.5 - 1; return {a, v: 0.35 + r() * 0.65, d: r() * 0.2, s: 2 + r() * 6, p: r()}; });
const PF = Array.from({length: 26}, () => ({a: (r() - 0.5) * 1.5, v: 0.3 + r() * 0.7, d: r() * 0.18, s: 60 + r() * 120}));
const GR = Array.from({length: 520}, () => [r() * W, r() * H, 0.8 + r() * 1.3]);

export const D349NasalMist: React.FC = () => {
  const t = useT();
  const puffs = [0, 0.5].map((o) => (t - o + 1.12) % 1);
  const press = puffs.reduce((m, u) => Math.max(m, SM(u / 0.05) * (1 - SM((u - 0.12) / 0.16))), 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#ff9a86" /><stop offset="0.38" stopColor="#ffc9ae" /><stop offset="0.7" stopColor="#8fdcd8" /><stop offset="1" stopColor="#2fa6b5" /></linearGradient>
        <radialGradient id="lg"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient><radialGradient id="m"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <linearGradient id="b"><stop offset="0" stopColor="#1f7f8c" /><stop offset="0.22" stopColor="#9ff0ec" /><stop offset="0.5" stopColor="#3fb9c0" /><stop offset="0.85" stopColor="#17707d" /><stop offset="1" stopColor="#0f4f5b" /></linearGradient><linearGradient id="w"><stop offset="0" stopColor="#c9d6da" /><stop offset="0.28" stopColor="#fff" /><stop offset="0.7" stopColor="#e9f0f2" /><stop offset="1" stopColor="#93a8b0" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#8a3a3a" stopOpacity="0.45" /><stop offset="1" stopColor="#8a3a3a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" /><circle cx={1000} cy={360} r={700} fill="url(#lg)" /><ellipse cx={440} cy={1015} rx={380} ry={70} fill="url(#sh)" />
      {[0, 1, 2].map((i) => <circle key={i} cx={880} cy={300} r={250 + i * 190 + 16 * wave(t, 1, i * 0.2)} fill="none" stroke="#fff" strokeWidth={46} opacity={0.09} />)}
      {/* kabus: asal muncung */}
      <g transform="translate(866 398) rotate(-34)">
        {puffs.map((u, k) => <g key={k}>{PF.map((p, i) => { const q = (u * 1.6 - p.d) / (1 - p.d); if (q <= 0 || q >= 1) return null; const e = 1 - (1 - q) ** 2.6, d = e * 1050 * p.v; return <circle key={i} cx={d} cy={p.a * d * 0.42 + 40 * q * q} r={p.s * (0.25 + e)} fill="url(#m)" opacity={(1 - q) * 0.85} />; })}
          {P.map((p, i) => { const q = (u * 1.5 - p.d) / (1 - p.d); if (q <= 0 || q >= 1) return null; const e = 1 - (1 - q) ** 2.8, d = e * 1120 * p.v; return <circle key={i} cx={d} cy={p.a * d * 0.46 + 90 * q * q + 8 * wave(t, 2, p.p)} r={p.s * (1 - q * 0.5)} fill={i % 5 ? '#fff' : '#d8fffa'} opacity={Math.min(1, q * 20) * (1 - q)} />; })}</g>)}
      </g>
      {/* botol */}
      <g transform={`translate(560 640) rotate(52)`}>
        <path d="M-118 60Q-118 -10 -60 -20H60Q118 -10 118 60V300Q118 352 66 352H-66Q-118 352 -118 300Z" fill="url(#b)" /><path d={`M-96 ${150 + 8 * wave(t, 2)}Q0 ${150 - 14 * wave(t, 2)} 96 ${150 + 8 * wave(t, 2)}V296Q96 332 60 332H-60Q-96 332 -96 296Z`} fill="#d9fff9" opacity={0.32} />
        <rect x={-70} y={116} width={140} height={150} rx={26} fill="#fff" opacity={0.94} /><path d="M0 142v60M-30 172h60" stroke="#ff7f6b" strokeWidth={18} strokeLinecap="round" /><path d="M-40 232h80" stroke="#bfe6e6" strokeWidth={11} strokeLinecap="round" /><path d="M-88 40V290" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} />
        <g transform={`translate(0 ${press * 34})`}><rect x={-38} y={-80} width={76} height={76} fill="url(#w)" /><path d="M-124 -84Q-124 -116 -92 -118H-46Q-40 -230 -24 -352Q-20 -384 0 -384Q20 -384 24 -352Q40 -230 46 -118H92Q124 -116 124 -84Q124 -66 104 -66H-104Q-124 -66 -124 -84Z" fill="url(#w)" /><path d="M-96 -96H-50M50 -96H96" stroke="#93a8b0" strokeWidth={6} strokeLinecap="round" /><path d="M-26 -160Q-20 -270 -12 -346" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /><circle cy={-378} r={7} fill="#2f5560" /></g>
        <rect x={-66} y={-34} width={132} height={40} rx={12} fill="#ff8f7b" /><path d="M-54 -24H30" stroke="#ffd0c4" strokeWidth={8} strokeLinecap="round" />
      </g>
      {GR.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill={i % 2 ? '#fff' : '#5a3a4a'} opacity={0.13} />)}
    </svg>
  );
};
