import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Panel elektrik lama: suis pisau gergasi terbuka (henti dagangan), arka api dan lampu amaran merah, kemudian ditutup semula. */
const r = mulberry32(150), CX = 690, HY = 770;
const SCR = Array.from({length: 60}, () => ({x: r() * W, y: r() * H, l: 20 + r() * 120, a: r() * 60 - 30, o: 0.05 + r() * 0.12}));
const SPK = Array.from({length: 46}, () => ({a: -Math.PI * (0.05 + r() * 0.9), v: 260 + r() * 620, d: r() * 0.05, s: 3 + r() * 6, x: r() > 0.5 ? 1 : -1}));
const ez = (u: number) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
const bolt = (x0: number, y0: number, x1: number, y1: number, s: number) => { const q = mulberry32(s), n = 9; return 'M' + Array.from({length: n + 1}, (_, i) => { const u = i / n, k = Math.sin(u * Math.PI) * 46; return `${(x0 + (x1 - x0) * u + (q() - 0.5) * k * 2).toFixed(1)} ${(y0 + (y1 - y0) * u + (q() - 0.5) * k).toFixed(1)}`; }).join('L'); };
export const W050CircuitBreaker: React.FC = () => {
  const t = useT(), T0 = 0.16, open = ez((t - T0) / 0.05) - ez((t - 0.72) / 0.12), sh = t > T0 && t < T0 + 0.12 ? wave(t, 60) * 7 * (1 - (t - T0) / 0.12) : 0, off = open > 0.5;
  const L = 470, ph = open * 1.25, len = L * Math.cos(ph) , lift = Math.sin(ph); // bilah dilihat dari hadapan: memendek ke arah penonton
  const arc = t > T0 && t < T0 + 0.1 ? 1 - (t - T0) / 0.1 : t > 0.8 && t < 0.86 ? (0.86 - t) / 0.06 : 0, fr = Math.floor(t * 300 + 1e-6), blink = off ? 0.5 + 0.5 * Math.sign(wave(t, 8)) : 0, topY = HY - len;
  const Lamp: React.FC<{x: number; c: string; d: string; on: number}> = ({x, c, d, on}) => <g transform={`translate(${x} 190)`}><circle r={150} fill={c} opacity={0.16 * on} /><circle r={62} fill="#22302b" /><circle r={52} fill={d} /><circle r={52} fill={c} opacity={on} /><path d="M-28 -18A36 36 0 0 1 4 -36" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.75} /><circle r={57} fill="none" stroke="#b08a4a" strokeWidth={9} /></g>;
  return (
    <AbsoluteFill style={{background: '#4c6b5f'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w50p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#6d8f80" /><stop offset=".6" stopColor="#4c6b5f" /><stop offset="1" stopColor="#304840" /></linearGradient>
          <linearGradient id="w50c" x1="0" x2="1"><stop offset="0" stopColor="#7a3d1c" /><stop offset=".3" stopColor="#f0a468" /><stop offset=".5" stopColor="#ffd9ae" /><stop offset=".7" stopColor="#c9743a" /><stop offset="1" stopColor="#6b3315" /></linearGradient>
          <linearGradient id="w50s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9e4d6" /><stop offset="1" stopColor="#a9a290" /></linearGradient>
          <linearGradient id="w50h" x1="0" x2="1"><stop offset="0" stopColor="#5c0f12" /><stop offset=".35" stopColor="#e2483c" /><stop offset="1" stopColor="#7a1417" /></linearGradient>
          <radialGradient id="w50g"><stop offset="0" stopColor="#dff4ff" stopOpacity=".95" /><stop offset=".3" stopColor="#8fd3ff" stopOpacity=".5" /><stop offset="1" stopColor="#5ab0ff" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#w50p)" />{SCR.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`} d={`M0 0h${s.l}`} stroke={i % 2 ? '#c9dccf' : '#1f302a'} strokeWidth={3} opacity={s.o} />)}
        <rect x={34} y={34} width={W - 68} height={H - 68} rx={26} fill="none" stroke="#2c423a" strokeWidth={12} />{[[80, 80], [W - 80, 80], [80, H - 80], [W - 80, H - 80]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 37})`}><circle r={22} fill="#b9b39f" /><path d="M-14 0H14" stroke="#59564a" strokeWidth={6} /></g>)}
        <g transform={`translate(${sh} 0)`}>
          <rect x={CX - 330} y={110} width={660} height={860} rx={30} fill="#16211d" opacity={0.45} transform="translate(16 22)" /><rect x={CX - 330} y={110} width={660} height={860} rx={30} fill="url(#w50s)" /><rect x={CX - 306} y={134} width={612} height={812} rx={18} fill="none" stroke="#7d7766" strokeWidth={5} />
          {[-140, 140].map((x) => <g key={x}>
            <path d={`M${CX + x} 110V40M${CX + x} 960V1080`} stroke="#22302b" strokeWidth={36} /><path d={`M${CX + x - 8} 110V40M${CX + x - 8} 960V1080`} stroke="#4f665c" strokeWidth={8} />
            <rect x={CX + x - 62} y={210} width={124} height={130} rx={12} fill="#3a4640" /><rect x={CX + x - 50} y={222} width={40} height={150} rx={6} fill="url(#w50c)" /><rect x={CX + x + 10} y={222} width={40} height={150} rx={6} fill="url(#w50c)" /><circle cx={CX + x} cy={250} r={17} fill="#d9d2be" stroke="#59564a" strokeWidth={5} />
            <rect x={CX + x - 66} y={HY - 44} width={132} height={150} rx={14} fill="#3a4640" /><circle cx={CX + x} cy={HY + 66} r={19} fill="#d9d2be" stroke="#59564a" strokeWidth={5} />
          </g>)}
          {[-140, 140].map((x) => <g key={'b' + x}><path d={`M${CX + x - 21} ${HY}L${CX + x * (1 + 0.16 * lift) - 21 - 12 * lift} ${topY}H${CX + x * (1 + 0.16 * lift) + 21 + 12 * lift}L${CX + x + 21} ${HY}Z`} fill="url(#w50c)" stroke="#5a2a10" strokeWidth={4} /><rect x={CX + x - 40} y={HY - 26} width={80} height={52} rx={10} fill="url(#w50c)" /><circle cx={CX + x} cy={HY} r={14} fill="#5a2a10" /></g>)}
          {(() => { const y = HY - len * 0.78, s = 1 + 0.2 * lift; return <g transform={`translate(${CX} ${y}) scale(${s})`}><ellipse cx={14} cy={50 + 90 * lift} rx={190} ry={30} fill="#16211d" opacity={0.3} /><rect x={-176} y={-24} width={352} height={48} rx={12} fill="#2b2622" /><rect x={-176} y={-24} width={352} height={12} rx={6} fill="#5a524a" /><rect x={-30} y={-20} width={60} height={70} rx={12} fill="#2b2622" /><path d={`M-36 40H36L46 ${150 + 40 * lift}a46 40 0 0 1 -92 0Z`} fill="url(#w50h)" /><path d={`M-18 56L-24 ${140 + 40 * lift}`} stroke="#ffb3a2" strokeWidth={9} strokeLinecap="round" opacity={0.75} /></g>; })()}
          {arc > 0 && [-140, 140].map((x, k) => <g key={'a' + x}><circle cx={CX + x} cy={360} r={270 * (0.6 + 0.4 * arc)} fill="url(#w50g)" opacity={arc} />{[0, 1, 2].map((q) => <path key={q} d={bolt(CX + x + (q - 1) * 16, 350, CX + x * (1 + 0.16 * lift), Math.max(400, topY), fr * 7 + q * 31 + k * 101)} fill="none" stroke={q ? '#a9dfff' : '#fff'} strokeWidth={q ? 5 : 9} strokeLinejoin="round" opacity={arc ** 0.5} />)}</g>)}
        </g>
        {t > T0 && t < T0 + 0.3 && SPK.map((s, i) => { const u = (t - T0 - s.d) / 0.24; if (u < 0 || u > 1) return null; const x = CX + s.x * 140 + Math.cos(s.a) * s.v * u, y = 370 + Math.sin(s.a) * s.v * u * 0.8 + 900 * u * u; return <path key={i} d={`M${x} ${y}l${-Math.cos(s.a) * 34 * (1 - u)} ${-(Math.sin(s.a) * 0.8 * s.v + 1800 * u) * 0.05}`} stroke={i % 3 ? '#ffd27a' : '#fff'} strokeWidth={s.s * (1 - u) + 1} strokeLinecap="round" />; })}
        <Lamp x={1290} c="#ff4433" d="#5a1512" on={blink} /><Lamp x={1500} c="#4be08a" d="#123f28" on={off ? 0 : 0.95} />
        <g transform="translate(1290 330)"><rect x={-70} width={350} height={16} rx={8} fill="#2c423a" opacity={0.6} /></g>
        <rect width={W} height={H} fill="#ff2a1a" opacity={0.07 * blink} />
      </svg>
    </AbsoluteFill>
  );
};
