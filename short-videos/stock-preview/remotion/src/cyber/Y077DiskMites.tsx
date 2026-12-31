import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const CX = 720, CY = 560, R = 470;
/** Hama merah menunggang piring cakera keras: piring berputar dengan kilauan pelangi, lengan pembaca menyapu, hama berpaut. */
export const Y077DiskMites: React.FC = () => {
  const t = useT(), arm = -6 + 15 * wave(t, 2) + 4 * wave(t, 6), PX = 1450, PY = 830;
  const M = [[410, 0.0, 1.15], [250, 0.16, 0.85], [370, 0.34, 0.95], [300, 0.52, 1.05], [420, 0.68, 0.8], [240, 0.8, 0.75]];
  const Mite: React.FC<{p: number}> = ({p}) => <g strokeLinecap="round">{[-1, 1].map((s) => [0, 1, 2, 3].map((k) => { const l = wave(t, 12, p + k * 0.25 + (s > 0 ? 0.5 : 0)) * 6; return <path key={`${s}${k}`} d={`M${-30 + k * 20} ${s * 22}Q${-44 + k * 28} ${s * (46 + l)} ${-54 + k * 36 + l} ${s * 62}`} stroke="#3a060c" strokeWidth={9} fill="none" />; }))}<ellipse cx={6} cy={8} rx={56} ry={40} fill="#0a0e12" opacity={0.4} /><ellipse rx={52} ry={37} fill="url(#mt)" stroke="#3a060c" strokeWidth={5} /><path d="M-34 -14Q-10 -30 22 -24" stroke="#ffd0c4" strokeWidth={7} fill="none" /><ellipse cx={-10} cy={6} rx={12} ry={8} fill="#7a0a16" opacity={0.6} /><circle cx={16} cy={12} r={6} fill="#7a0a16" opacity={0.6} /><circle cx={52} cy={0} r={19} fill="#7a0a16" stroke="#3a060c" strokeWidth={5} /><circle cx={60} cy={-7} r={5} fill="#fff" /><circle cx={60} cy={7} r={5} fill="#fff" /><path d={`M68 -5l${14 + 3 * wave(t, 10, p)} -7M68 5l${14 + 3 * wave(t, 10, p)} 7`} stroke="#3a060c" strokeWidth={5} /></g>;
  return (
    <AbsoluteFill style={{background: '#14181c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="cs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a646d" /><stop offset="0.5" stopColor="#2c3339" /><stop offset="1" stopColor="#12161a" /></linearGradient>
          <linearGradient id="am" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f6f8" /><stop offset="0.5" stopColor="#a9b5bd" /><stop offset="1" stopColor="#5f6b74" /></linearGradient>
          <radialGradient id="mt" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff9a84" /><stop offset="0.45" stopColor="#e0283a" /><stop offset="1" stopColor="#7a0a16" /></radialGradient>
          <radialGradient id="hb" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#aeb9c1" /><stop offset="1" stopColor="#4b555d" /></radialGradient>
          <radialGradient id="pd"><stop offset="0" stopColor="#c3ccd2" /><stop offset="0.7" stopColor="#8d99a2" /><stop offset="1" stopColor="#c9d2d8" /></radialGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#ff3a4a" stopOpacity="0.6" /><stop offset="1" stopColor="#ff3a4a" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#0c0f12" /><rect x={40} y={30} width={1840} height={1020} rx={60} fill="url(#cs)" /><rect x={40} y={30} width={1840} height={1020} rx={60} fill="none" stroke="#8b98a2" strokeWidth={5} opacity={0.6} />
        {[[110, 100], [1810, 100], [110, 980], [1810, 980], [960, 80]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={27} fill="#0c0f12" /><circle cx={x - 2} cy={y - 2} r={21} fill="url(#hb)" /><path d={`M${x - 12} ${y - 2}h20M${x - 2} ${y - 12}v20`} stroke="#2c3339" strokeWidth={6} /></g>)}
        <circle cx={CX} cy={CY} r={R + 34} fill="#0c0f12" opacity={0.7} /><circle cx={CX} cy={CY} r={R + 26} fill="none" stroke="#6b7780" strokeWidth={4} />
        <circle cx={CX} cy={CY} r={R} fill="url(#pd)" />
        {/* kilauan kon: pegun dengan goyangan kecil */}
        {[-0.62, 0.5, 2.5, 3.65].map((a0, i) => Array.from({length: 13}, (_, k) => { const a = a0 + (k - 6) * 0.034 + wave(t, 1, i * 0.2) * 0.03, o = Math.exp(-(((k - 6) / 3.4) ** 2)); return <path key={`${i}${k}`} d={`M${CX} ${CY}L${CX + Math.cos(a) * R} ${CY + Math.sin(a) * R}A${R} ${R} 0 0 1 ${CX + Math.cos(a + 0.036) * R} ${CY + Math.sin(a + 0.036) * R}Z`} fill={`hsl(${k * 27 + i * 20},${i % 2 ? 60 : 30}%,${88}%)`} opacity={0.7 * o} />; }))}
        {Array.from({length: 15}, (_, i) => <circle key={i} cx={CX} cy={CY} r={160 + i * 21} fill="none" stroke={i % 2 ? '#fff' : '#3c464e'} strokeWidth={1.5} opacity={0.28} />)}
        {/* sektor rosak berputar */}
        <g transform={`rotate(${t * 720} ${CX} ${CY})`}>{Array.from({length: 22}, (_, i) => { const a = (i / 22) * TAU, q = 190 + ((i * 97) % 250), s = 0.12 + ((i * 13) % 10) * 0.012; return <path key={i} d={`M${CX + Math.cos(a) * q} ${CY + Math.sin(a) * q}A${q} ${q} 0 0 1 ${CX + Math.cos(a + s) * q} ${CY + Math.sin(a + s) * q}`} stroke={i % 3 ? '#26313a' : '#e0283a'} strokeWidth={9} fill="none" opacity={0.7} strokeLinecap="round" />; })}
          {M.map(([q, p, s], i) => { const a = p * TAU, x = CX + Math.cos(a) * q, y = CY + Math.sin(a) * q; return <g key={i}><circle cx={x} cy={y} r={120 * s} fill="url(#rg)" opacity={0.6} /><g transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90 + 10 * wave(t, 4, p)}) scale(${s})`}><Mite p={p} /></g></g>; })}</g>
        <circle cx={CX} cy={CY} r={R} fill="none" stroke="#f2f6f8" strokeWidth={5} opacity={0.75} />
        <circle cx={CX + 6} cy={CY + 9} r={128} fill="#0c0f12" opacity={0.5} /><circle cx={CX} cy={CY} r={122} fill="url(#hb)" /><circle cx={CX} cy={CY} r={96} fill="#7d8992" /><circle cx={CX} cy={CY} r={96} fill="none" stroke="#2c3339" strokeWidth={4} /><g transform={`rotate(${t * 720} ${CX} ${CY})`}>{[0, 60, 120, 180, 240, 300].map((a) => <g key={a} transform={`rotate(${a} ${CX} ${CY})`}><circle cx={CX + 66} cy={CY} r={13} fill="#1c2227" /><circle cx={CX + 65} cy={CY - 1} r={9} fill="#c3ccd2" /></g>)}</g><circle cx={CX} cy={CY} r={30} fill="url(#hb)" />
        {/* lengan */}
        <path d="M1310 700H1760Q1800 700 1800 740V960Q1800 1000 1760 1000H1400Q1310 1000 1310 910Z" fill="#1c2227" stroke="#59656e" strokeWidth={5} /><path d="M1560 740H1750V960H1560Z" fill="#c98b4a" /><path d={Array.from({length: 11}, (_, i) => `M1566 ${752 + i * 20}H1744`).join('')} stroke="#7a4a1c" strokeWidth={6} />
        <g transform={`rotate(${arm} ${PX} ${PY})`}><path d={`M${PX - 44} ${PY + 30}L930 604L916 566L960 560L${PX + 24} ${PY - 56}Z`} fill="#0c0f12" opacity={0.45} transform="translate(14 20)" /><path d={`M${PX - 44} ${PY + 30}L940 600L926 570L966 562L${PX + 24} ${PY - 56}Z`} fill="url(#am)" stroke="#4b555d" strokeWidth={4} strokeLinejoin="round" /><path d={`M${PX - 90} ${PY - 26}L1130 660L1150 652L${PX - 40} ${PY - 50}Z`} fill="#2c3339" /><path d="M900 566l44 -12l18 44l-44 14Z" fill="#2c3339" stroke="#dfe7ec" strokeWidth={4} /><circle cx={926} cy={584} r={7} fill={wave(t, 12) > 0 ? '#ff5a4a' : '#6b1a1a'} /></g>
        <circle cx={PX} cy={PY} r={74} fill="#0c0f12" opacity={0.5} /><circle cx={PX - 3} cy={PY - 3} r={68} fill="url(#hb)" /><circle cx={PX - 3} cy={PY - 3} r={34} fill="#59656e" /><circle cx={PX - 3} cy={PY - 3} r={18} fill="#1c2227" />
        <path d="M1560 200Q1700 200 1700 330V560" stroke="#c98b4a" strokeWidth={42} fill="none" opacity={0.9} /><path d="M1548 188Q1712 186 1712 330V560M1572 212Q1688 212 1688 330V560" stroke="#7a4a1c" strokeWidth={4} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
