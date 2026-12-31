import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Butik retro pertengahan abad: rel baju tinggal penyangkut kosong yang berayun berantai seperti dilanda angin. */
const T = '#1f7f7b', PE = '#f7c9a6', M = '#e7a52f', R = '#d9512f', C = '#fff3dd', D = '#1d3b45';
const star = (x: number, y: number, s: number, c: string, a: number) => <g key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 -60L7 -9L60 0L7 9L0 60L-7 9L-60 0L-7 -9Z" fill={c} /><path d="M0 -34L4 -4L34 0L4 4L0 34L-4 4L-34 0L-4 -4Z" fill={c} transform="rotate(45)" /></g>;
const Hanger: React.FC<{k: number; sq: number}> = ({k, sq}) => <g transform={`scale(${sq} 1)`}><path d="M0 -6C24 -8 26 34 0 40V74" fill="none" stroke="#c9ced0" strokeWidth={9} strokeLinecap="round" /><path d={k % 3 === 0 ? 'M0 70C30 74 120 118 176 158C190 172 178 186 160 180C70 150 -70 150 -160 180C-178 186 -190 172 -176 158C-120 118 -30 74 0 70Z' : 'M0 66L178 160C190 178 178 190 164 190H-164C-178 190 -190 178 -178 160ZM0 94L-132 168H132Z'} fill={[M, C, R, '#8fc7bd'][k % 4]} fillRule="evenodd" stroke={D} strokeWidth={4} strokeLinejoin="round" /></g>;
export const W315EmptyHangers: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: PE}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <rect width={W} height={H} fill={PE} />{Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160} width={80} height={820} fill="#fbd9bd" />)}
      <path d="M1290 -10H1930V620C1780 700 1420 700 1290 560Z" fill={T} /><path d="M-10 -10H470V300C330 420 90 400 -10 330Z" fill={M} opacity={0.9} />
      {star(250, 150, 1.15, C, 8 * wave(t, 1))}{star(1620, 560, 0.9, M, -10 * wave(t, 1))}{star(1810, 190, 0.7, C, 14 * wave(t, 1, 0.3))}{star(840, 120, 0.55, R, 20 * wave(t, 1, 0.6))}
      {/* cermin & pasu */}
      <g><ellipse cx={1670} cy={420} rx={0} ry={0} /><path d="M1500 860C1500 700 1840 700 1840 860Z" fill={D} opacity={0} /></g>
      <rect y={820} width={W} height={260} fill="#b8703f" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${960 + (i - 6) * 170} 820L${960 + (i - 6) * 330} 1080`} stroke="#94552c" strokeWidth={6} />)}<rect y={808} width={W} height={18} fill={C} />
      <ellipse cx={960} cy={972} rx={780} ry={38} fill="#7c4522" opacity={0.6} />
      {/* rangka rel */}
      <g stroke={D} strokeLinecap="round"><path d="M250 250V950M1670 250V950" strokeWidth={22} /><path d="M160 962H340M1580 962H1760" strokeWidth={22} /><path d="M250 860H1670" strokeWidth={14} /></g>{[176, 324, 1596, 1744].map((x) => <circle key={x} cx={x} cy={980} r={16} fill={M} stroke={D} strokeWidth={6} />)}
      <path d="M200 262H1720" stroke="#6e7d83" strokeWidth={26} strokeLinecap="round" /><path d="M206 255H1714" stroke="#e8eef0" strokeWidth={7} strokeLinecap="round" /><circle cx={196} cy={262} r={24} fill={M} stroke={D} strokeWidth={6} /><circle cx={1724} cy={262} r={24} fill={M} stroke={D} strokeWidth={6} />
      {/* penyangkut kosong berayun berantai */}
      {Array.from({length: 11}, (_, i) => { const x = 380 + i * 116 + 26 * wave(t, 1, -i * 0.07), a = 17 * wave(t, 2, -i * 0.085) * (0.62 + 0.38 * wave(t, 1, i * 0.03)), s = 0.62 + 0.3 * Math.sin(TAU * (t + i * 0.23)); return <g key={i} transform={`translate(${x} 252) rotate(${a})`}><Hanger k={i} sq={s} /></g>; })}
      {/* satu tag kosong pada penyangkut tengah */}
      {(() => { const i = 5, x = 380 + i * 116 + 26 * wave(t, 1, -i * 0.07), a = 17 * wave(t, 2, -i * 0.085) * (0.62 + 0.38 * wave(t, 1, i * 0.03)); return <g transform={`translate(${x} 252) rotate(${a}) translate(0 188) rotate(${-a * 0.4 + 8 * wave(t, 2, 0.2)})`}><path d="M0 -4V54" stroke={D} strokeWidth={4} /><path d="M-34 78L0 46L34 78V176H-34Z" fill={R} stroke={D} strokeWidth={4} strokeLinejoin="round" /><circle cy={72} r={7} fill={C} /><path d="M-16 112H16M-16 134H8" stroke={C} strokeWidth={8} strokeLinecap="round" /></g>; })()}
      {/* tumbuhan dan kotak kasut kosong */}
      <g transform="translate(1830 960)"><path d="M-54 -130H54L38 20H-38Z" fill={C} stroke={D} strokeWidth={5} /><path d="M-50 -96H50" stroke={R} strokeWidth={12} />{[-58, -32, -6, 22, 50].map((a, i) => <path key={a} transform={`translate(0 -126) rotate(${a + 4 * wave(t, 2, i * 0.15)})`} d="M0 0C-34 -70 -26 -180 0 -230C26 -180 34 -70 0 0Z" fill={i % 2 ? T : '#2c9a90'} stroke={D} strokeWidth={4} />)}</g>
      <g transform="translate(560 930)" stroke={D} strokeWidth={5} strokeLinejoin="round"><path d="M-110 -70H110V20H-110Z" fill={T} /><path d="M-122 -96H122V-66H-122Z" fill={C} transform="rotate(-7 -122 -66)" /></g>
    </svg></AbsoluteFill>
  );
};
