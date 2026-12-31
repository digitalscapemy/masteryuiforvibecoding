import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Meja mesyuarat bulat dari atas: laptop ditutup satu demi satu, wap mug hilang, kemudian semuanya dibuka semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(332), TE = '#1d6b70';
const GRAIN = Array.from({length: 58}, () => ({y: -430 + r() * 860, w: 3 + r() * 9, a: r() * 16 - 8, o: 0.1 + r() * 0.2, l: r() > 0.5}));
const CX = 1230, CY = 540;
export const W332MeetingTable: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: TE}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b332" cx=".25" cy=".3" r="1"><stop offset="0" stopColor="#2f8a8c" /><stop offset=".6" stopColor="#1b6469" /><stop offset="1" stopColor="#0d3b42" /></radialGradient><radialGradient id="w332" cx=".36" cy=".3" r=".85"><stop offset="0" stopColor="#e5b47c" /><stop offset=".6" stopColor="#c78a50" /><stop offset="1" stopColor="#925a2c" /></radialGradient><clipPath id="c332"><circle r={462} /></clipPath><radialGradient id="s332"><stop offset=".8" stopColor="#04191c" stopOpacity=".65" /><stop offset="1" stopColor="#04191c" stopOpacity="0" /></radialGradient><linearGradient id="m332" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9eef0" /><stop offset="1" stopColor="#9aa8ae" /></linearGradient><linearGradient id="g332" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#bff3f2" /><stop offset="1" stopColor="#4fb9c4" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#b332)" />{Array.from({length: 14}, (_, y) => Array.from({length: 24}, (_, x) => <path key={`${y}${x}`} d="M-14 0H14M0 -14V14" stroke="#fff" strokeWidth={3} opacity={0.05} transform={`translate(${x * 82 + (y % 2) * 41} ${y * 82})`} />))}
      {/* kerusi */}
      {Array.from({length: 7}, (_, i) => { const a = (i / 7) * 360 + 90, k = ss((t - 0.12 - ((i * 3) % 7) * 0.066) / 0.1) * (1 - ss((t - 0.76 - i * 0.02) / 0.1)); return <g key={i} transform={`translate(${CX} ${CY}) rotate(${a}) translate(${520 + k * 70} 0) rotate(${k * 24})`}><rect x={-46} y={-66} width={118} height={132} rx={36} fill="#04191c" opacity={0.4} transform="translate(12 14)" /><rect x={-52} y={-66} width={112} height={132} rx={36} fill="#16333b" /><rect x={-40} y={-52} width={76} height={104} rx={24} fill="#25505a" /><path d="M44 -70C74 -50 74 50 44 70L62 76C98 50 98 -50 62 -76Z" fill="#0d232a" /></g>; })}
      <g transform={`translate(${CX} ${CY})`}><circle cx={20} cy={26} r={540} fill="url(#s332)" /><circle r={474} fill="#7a4820" /><circle r={462} fill="url(#w332)" /><g clipPath="url(#c332)">{GRAIN.map((g, i) => <path key={i} d={`M-480 ${g.y}C-200 ${g.y + g.a * 3} 160 ${g.y - g.a * 3} 480 ${g.y + g.a}`} stroke={g.l ? '#f4cd9a' : '#7f4c22'} strokeWidth={g.w} fill="none" opacity={g.o} />)}</g>
        <path d={`M${-330} -300A450 450 0 0 1 120 -432`} stroke="#fff3d8" strokeWidth={12} fill="none" opacity={0.35} strokeLinecap="round" />
        {/* tengah: pembesar suara persidangan */}
        <g><circle cx={8} cy={10} r={78} fill="#3f210c" opacity={0.4} /><circle r={76} fill="#1d2f35" /><circle r={62} fill="#2c454d" />{Array.from({length: 18}, (_, i) => <circle key={i} r={5} cx={46} transform={`rotate(${i * 20})`} fill="#0f1c20" />)}<circle r={22} fill="#1d2f35" /><circle r={9} fill={t > 0.55 && t < 0.78 ? '#e8503f' : '#5fe0a0'} opacity={0.75 + 0.25 * wave(t, 4)} /></g>
        {Array.from({length: 7}, (_, i) => { const a = (i / 7) * 360 + 90, n = (i * 3) % 7, k = ss((t - 0.08 - n * 0.066) / 0.09) * (1 - ss((t - 0.74 - i * 0.02) / 0.1)), op = 1 - k, lid = -118 * Math.cos(k * Math.PI) * (0.62 + 0.38 * k); return <g key={i} transform={`rotate(${a}) translate(318 0) rotate(-90)`}>
          <g transform="translate(-16 0)"><rect x={-96} y={-6} width={192} height={126} rx={9} fill="#3f210c" opacity={0.42} transform="translate(9 11)" /><rect x={-96} y={-6} width={192} height={124} rx={9} fill="url(#m332)" />{[0, 1, 2, 3].map((y) => <path key={y} d={`M-80 ${14 + y * 14}H80`} stroke="#35474e" strokeWidth={9} strokeDasharray="10 4" />)}<rect x={-26} y={76} width={52} height={32} rx={4} fill="#b8c4c9" />
            {lid < 0 ? <g><path d={`M-96 -4H96L${98 + op * 6} ${lid}H${-98 - op * 6}Z`} fill="#29383e" /><path d={`M-86 -10H86L${88 + op * 5} ${lid + 8}H${-88 - op * 5}Z`} fill="url(#g332)" opacity={0.25 + 0.75 * op} />{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={-62 + j * 27} y={-14 + (lid + 20) * (0.75 - j * 0.14)} width={16} height={-(lid + 20) * (0.75 - j * 0.14)} fill={j > 2 ? '#f0644e' : '#1b6469'} opacity={op} />)}</g> : <g><path d={`M-96 -4H96V${lid}H-96Z`} fill="url(#m332)" /><circle cy={lid / 2} r={11} fill="#8fa0a7" opacity={k} /></g>}</g>
          <g transform="translate(142 44)"><circle cx={8} cy={10} r={38} fill="#3f210c" opacity={0.4} /><path d="M26 18L60 40" stroke={['#f3ead8', '#e8694f', '#2b8287'][i % 3]} strokeWidth={14} strokeLinecap="round" /><circle r={37} fill={['#f3ead8', '#e8694f', '#2b8287'][i % 3]} /><circle r={29} fill="#4a2613" /><circle cx={-8} cy={-8} r={11} fill="#7d4a26" opacity={0.7} />{[0, 1, 2].map((j) => { const q = (t * 3 + j / 3 + i * 0.13) % 1; return <path key={j} d={`M${-8 + q * 30} ${-6 - q * 50}q14 -14 0 -28t0 -28`} stroke="#fff" strokeWidth={9 + q * 6} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.34 * op} />; })}</g>
          <g transform={`translate(-158 40) rotate(${-10 + (i % 3) * 9})`}><rect x={-32} y={-44} width={64} height={88} rx={4} fill="#3f210c" opacity={0.35} transform="translate(6 7)" /><rect x={-32} y={-44} width={64} height={88} rx={4} fill="#fff7e6" />{[-24, -8, 8, 24].map((y) => <path key={y} d={`M-20 ${y}H${y === 8 ? 6 : 20}`} stroke="#b9aa90" strokeWidth={4} />)}</g></g>; })}
      </g><g opacity={0}>{TAU}</g>
    </svg></AbsoluteFill>
  );
};
