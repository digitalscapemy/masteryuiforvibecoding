import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Poster 60-an: jam perakam waktu kilang; kad pekerja keluar satu demi satu dari rak dan hilang, rak kosong, kemudian terisi semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const O = '#5f6b3a', OD = '#3a4424', J = '#e8772e', C = '#f8ecd0', B = '#26261f', M = '#e9b949';
export const W320PunchClock: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfc08e'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="r320">{Array.from({length: 6}, (_, y) => [0, 1].map((x) => <rect key={`${y}${x}`} x={740 + x * 220} y={150 + y * 130 - 110} width={190} height={190} />))}</clipPath></defs>
      <rect width={W} height={H} fill="#d9cb9b" /><path d="M0 0H1920V1080H1330C1500 760 1470 330 1230 0Z" fill="#c7b67f" /><path d="M1230 0C1470 330 1500 760 1330 1080" stroke={J} strokeWidth={26} fill="none" /><path d="M1290 0C1530 330 1560 760 1390 1080" stroke={O} strokeWidth={14} fill="none" />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={1680} cy={540} r={60 + i * 46} fill="none" stroke="#bda970" strokeWidth={10} opacity={0.55 + 0.35 * wave(t, 1, -i / 7)} />)}
      {/* jam */}
      <g transform="translate(370 0)"><rect x={-226} y={122} width={470} height={820} rx={34} fill="#a4945a" opacity={0.7} /><path d="M-240 330C-240 180 -140 90 0 90S240 180 240 330V880C240 900 224 916 204 916H-204C-224 916 -240 900 -240 880Z" fill={O} /><path d="M-240 330C-240 180 -140 90 0 90C-90 100 -190 190 -190 330V916H-204C-224 916 -240 900 -240 880Z" fill="#7d8a50" />
        <circle cy={330} r={186} fill={B} /><circle cy={330} r={170} fill={C} />{Array.from({length: 60}, (_, i) => <rect key={i} x={i % 5 ? -2 : -6} y={-160} width={i % 5 ? 4 : 12} height={i % 5 ? 12 : i % 15 ? 28 : 40} fill={i % 15 ? B : J} transform={`translate(0 330) rotate(${i * 6})`} />)}
        <g transform={`translate(0 330) rotate(${t * 360 + 150})`}><path d="M-10 24L-7 -88L0 -100L7 -88L10 24Z" fill={B} /></g><g transform={`translate(0 330) rotate(${t * 360 * 12})`}><path d="M-6 34L-4 -134L0 -146L4 -134L6 34Z" fill={J} /></g><circle cy={330} r={16} fill={B} /><circle cy={330} r={7} fill={M} />
        <rect x={-170} y={562} width={340} height={26} rx={6} fill={OD} /><rect x={-150} y={620} width={300} height={196} rx={16} fill={OD} /><rect x={-110} y={650} width={220} height={22} rx={8} fill={B} />
        {/* kad masuk slot berulang */}
        {(() => { const q = (t * 6) % 1, y = 60 * (1 - Math.sin(q * Math.PI)); return <g><path d={`M-92 ${664 + 0}H92V${716 + y}H-92Z`} fill={C} /><path d={`M-92 ${700 + y}H92V${716 + y}H-92Z`} fill={J} /><path d={`M-70 ${682 + y * 0.4}H70`} stroke="#b9a97c" strokeWidth={5} /></g>; })()}
        <circle cx={-110} cy={860} r={14} fill={(t * 6) % 1 > 0.4 && (t * 6) % 1 < 0.7 ? '#ff4e2b' : '#7a2a18'} /><path d={`M150 700H${206}V${640 + 26 * Math.sin(((t * 6) % 1) * Math.PI)}`} stroke={M} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={206} cy={636 + 26 * Math.sin(((t * 6) % 1) * Math.PI)} r={20} fill={J} /></g>
      {/* rak kad */}
      <rect x={714} y={92} width={476} height={862} rx={14} fill="#a4945a" opacity={0.7} /><rect x={700} y={76} width={476} height={862} rx={14} fill={B} /><rect x={716} y={92} width={444} height={830} fill={OD} />
      <g clipPath="url(#r320)">{Array.from({length: 12}, (_, i) => { const x = i % 2, y = Math.floor(i / 2), n = (i * 5) % 12, out = ss((t - 0.05 - n * 0.042) / 0.075), back = ss((t - 0.72 - y * 0.03 - x * 0.012) / 0.08), k = out * (1 - back); return <g key={i} transform={`translate(${740 + x * 220} ${150 + y * 130 - k * 190})`}><rect y={-56} width={190} height={170} rx={5} fill={i % 3 ? C : '#f3d9a2'} /><rect y={-56} width={190} height={16} fill={i % 4 ? J : O} />{[-22, -4, 14].map((d) => <path key={d} d={`M16 ${d}H${d === -4 ? 120 : 172}`} stroke="#b9a97c" strokeWidth={5} />)}</g>; })}</g>
      {Array.from({length: 6}, (_, y) => [0, 1].map((x) => <g key={`${y}${x}`}><path d={`M${730 + x * 220} ${176 + y * 130}H${940 + x * 220}V${232 + y * 130}H${730 + x * 220}Z`} fill={O} /><path d={`M${730 + x * 220} ${176 + y * 130}H${940 + x * 220}V${184 + y * 130}H${730 + x * 220}Z`} fill="#8c9a5d" /><rect x={800 + x * 220} y={198 + y * 130} width={70} height={18} rx={4} fill={C} /></g>))}
      <rect y={1010} width={W} height={70} fill={OD} /><rect y={1000} width={W} height={14} fill={J} />
    </svg></AbsoluteFill>
  );
};
