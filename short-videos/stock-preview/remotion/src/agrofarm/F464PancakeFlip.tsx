import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Papercut: kuali melambung lempeng yang berpusing di udara, sarapan ladang dengan mentega, telur dan beri. */
const Pc: React.FC<{d: string; f: string; k?: number; e?: string}> = ({d, f, k = 10, e = '#fff'}) => <g><path d={d} fill="#3a1f3f" opacity={0.24} transform={`translate(${k} ${k * 1.5})`} /><path d={d} fill={f} /><path d={d} fill="none" stroke={e} strokeWidth={2.5} opacity={0.4} /></g>;
const sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };

export const F464PancakeFlip: React.FC = () => {
  const t = useT(), q = (t * 4 + 0.42) % 1, X = 760; // empat lambungan
  const air = q > 0.2 ? (q - 0.2) / 0.8 : 0, h = 4 * air * (1 - air) * 470, rot = q > 0.2 ? air * TAU * 1.5 : 0, c = Math.cos(rot), dip = q < 0.2 ? 34 * Math.sin(Math.PI * q / 0.2) : 20 * Math.exp(-(((q - 0.24) / 0.05) ** 2)) * -1, tilt = q < 0.3 ? -9 * sm(q / 0.14) * (1 - sm((q - 0.16) / 0.14)) : 0;
  const n = Math.floor(t * 4 + 0.42) % 2, face = (c >= 0) !== (n === 1), ry = Math.max(9, Math.abs(c) * 66), py = 690 + dip - h, th = 26;
  return (
    <AbsoluteFill style={{background: '#f7a072'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="pp" width="130" height="130" patternUnits="userSpaceOnUse">{Array.from({length: 34}, (_, i) => <path key={i} d={`M${(i * 43) % 130} ${(i * 79) % 130}l${7 + (i % 5) * 3} ${(i % 3) * 4 - 4}`} stroke={i % 2 ? '#fff' : '#3a1f3f'} strokeWidth={1.5} opacity={0.12} />)}</pattern></defs>
        <rect width={W} height={H} fill="#ffd3a8" />
        {/* tingkap ladang */}
        <Pc d="M1180 90H1780V620H1180Z" f="#fff6e6" /><path d="M1210 120H1750V590H1210Z" fill="#8fd0dc" /><clipPath id="w"><path d="M1210 120H1750V590H1210Z" /></clipPath><g clipPath="url(#w)">{[[1300, 210, 0], [1620, 180, 0.4]].map(([x, y, p], i) => <g key={i} transform={`translate(${x + 40 * wave(t, 1, p)} ${y})`}><Pc d="M-80 24C-90 -4 -50 -20 -32 -10C-20 -44 30 -42 38 -14C66 -24 94 0 82 24Z" f="#fff" k={5} /></g>)}<path d="M1180 470C1320 400 1460 420 1580 450C1680 474 1760 430 1800 420V620H1180Z" fill="#7fbf7a" /><path d="M1180 530C1340 490 1500 520 1800 500V620H1180Z" fill="#4f9f62" /><Pc d="M1360 480V430L1400 396L1440 430V480Z" f="#d9503f" k={5} /></g><path d="M1470 120V590M1210 355H1750" stroke="#fff6e6" strokeWidth={20} />
        <Pc d="M1150 616H1810V652H1150Z" f="#e8b98a" />{[1240, 1700].map((x, i) => <g key={x} transform={`translate(${x} 616) rotate(${2 * wave(t, 2, i * 0.4)})`}>{[-42, -16, 14, 40].map((a, j) => <path key={a} d="M0 -50C-22 -90 -16 -140 0 -164C16 -140 22 -90 0 -50Z" fill={j % 2 ? '#3f8f5c' : '#6fbf6a'} transform={`rotate(${a} 0 -50)`} />)}<Pc d="M-40 -64H40L30 0H-30Z" f="#f26a4b" k={5} /></g>)}
        {[120, 300, 480, 660, 840, 1020].map((x, i) => <path key={i} d={`M${x} -10V${230 + 24 * (i % 2)}`} stroke="#fff" strokeWidth={5} opacity={0} />)}
        <circle cx={X} cy={420} r={330} fill="#ffe3bf" /><circle cx={X} cy={420} r={250} fill="#ffeed6" />
        {/* dapur + api */}
        <Pc d="M-20 860C400 840 1400 850 1940 866V1100H-20Z" f="#5a8fa8" k={-8} /><path d="M-20 930C500 912 1300 920 1940 936V1100H-20Z" fill="#477a94" />
        <Pc d={`M${X - 250} 880H${X + 250}L${X + 210} 846H${X - 210}Z`} f="#3a2f4a" />{Array.from({length: 11}, (_, i) => { const x = X - 180 + i * 36, k = 36 + 11 * wave(t, 6 + (i % 4), i * 0.23); return <g key={i}><path d={`M${x - 17} 848C${x - 18} ${848 - k * 0.6} ${x - 4} ${848 - k * 0.6} ${x} ${848 - k}C${x + 6} ${848 - k * 0.6} ${x + 18} ${848 - k * 0.6} ${x + 17} 848Z`} fill="#4fb8e8" /><path d={`M${x - 8} 848C${x - 8} ${848 - k * 0.3} ${x} ${848 - k * 0.4} ${x} ${848 - k * 0.55}C${x + 3} ${848 - k * 0.4} ${x + 8} ${848 - k * 0.3} ${x + 8} 848Z`} fill="#ffe08a" /></g>; })}
        {/* kuali belakang */}
        <g transform={`translate(0 ${dip}) rotate(${tilt} ${X} 740)`}><Pc d={`M${X + 236} 712L${X + 640} 640Q${X + 690} 634 ${X + 694} 664Q${X + 696} 690 ${X + 656} 698L${X + 240} 762Z`} f="#8a4a38" /><circle cx={X + 652} cy={667} r={11} fill="#ffd3a8" /><ellipse cx={X} cy={708} rx={262} ry={72} fill="#2c2438" /><ellipse cx={X} cy={712} rx={236} ry={60} fill="#4a3f5c" /><ellipse cx={X} cy={716} rx={150 * (1 - Math.min(0.5, h / 900))} ry={34 * (1 - Math.min(0.5, h / 900))} fill="#1c1626" opacity={0.6} />{[0, 1, 2, 3].map((i) => { const s = (i / 4 + t * 12) % 1; return <circle key={i} cx={X - 150 + i * 98} cy={716 + (i % 2) * 14} r={9 * Math.sin(Math.PI * s)} fill="none" stroke="#ffe08a" strokeWidth={3} />; })}</g>
        {/* lempeng */}
        <g transform={`translate(${X} ${py}) rotate(${14 * Math.sin(rot) * 0.6})`}><path d={`M-176 0A176 ${ry} 0 0 1 176 0V${th}A176 ${ry} 0 0 1 -176 ${th}Z`} fill="#3a1f3f" opacity={0.18} transform="translate(12 18)" /><path d={`M-176 0A176 ${ry} 0 0 0 176 0V${th}A176 ${ry} 0 0 1 -176 ${th}Z`} fill="#fbe3ab" /><ellipse cy={0} rx={176} ry={ry} fill={face ? '#c9752e' : '#f7d690'} /><ellipse rx={150} ry={ry * 0.84} fill={face ? '#e09a48' : '#fbe6b4'} /><ellipse cx={-20} rx={112} ry={ry * 0.6} fill={face ? '#d2853a' : '#f5d592'} />{[[-60, -0.3], [40, 0.25], [86, -0.2], [-20, 0.4], [10, -0.4]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y * ry} rx={9} ry={9 * Math.min(1, ry / 60)} fill={face ? '#a8561e' : '#e8bd6c'} />)}</g>
        {h > 40 && [-1, 1].map((d) => <path key={d} d={`M${X + d * 226} ${py + 70}q${d * 26} -40 0 -84`} stroke="#f26a4b" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.min(0.8, h / 300)} />)}
        <g transform={`translate(0 ${dip}) rotate(${tilt} ${X} 740)`}><Pc d={`M${X - 262} 708A262 72 0 0 0 ${X + 262} 708L${X + 214} 796Q${X} 850 ${X - 214} 796Z`} f="#3a2f4a" /><path d={`M${X - 262} 708A262 72 0 0 0 ${X + 262} 708`} stroke="#7a6c94" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
        {/* susunan lempeng + bahan */}
        <g transform="translate(1500 940)"><Pc d="M-230 0Q0 74 230 0Q0 -44 -230 0Z" f="#fff6e6" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${(i % 2) * 10 - 5} ${-14 - i * 30})`}><Pc d="M-150 0A150 38 0 0 1 150 0V20A150 38 0 0 1 -150 20Z" f="#fbe3ab" k={3} /><ellipse rx={150} ry={36} fill={i % 2 ? '#d98a3c' : '#c9752e'} /></g>)}<g transform="translate(0 -128)"><path d="M-104 4C-60 -24 70 -24 108 2C124 40 96 60 90 92C80 60 60 40 30 40C14 84 -8 72 -10 40C-50 46 -70 70 -84 48C-94 34 -110 24 -104 4Z" fill="#c9661c" opacity={0.9} /><Pc d="M-40 -8L0 -26L42 -10L2 10Z" f="#ffe27a" k={4} /><path d="M-40 -8L2 10V28L-40 10Z" fill="#f2c04a" /><path d="M42 -10L2 10V28L42 8Z" fill="#e0a52e" /></g></g>
        {[[1230, 1010, '#4a5fc4', 26], [1290, 1036, '#4a5fc4', 22], [1250, 1050, '#e2485a', 24], [1770, 1022, '#e2485a', 27], [1820, 1046, '#4a5fc4', 22], [1740, 1056, '#4a5fc4', 20]].map(([x, y, f, r], i) => <g key={i} transform={`translate(${x} ${y})`}><circle cx={6} cy={9} r={r as number} fill="#3a1f3f" opacity={0.25} /><circle r={r as number} fill={f as string} /><path d="M0 -10L3 -3L10 -3L5 2L7 9L0 5L-7 9L-5 2L-10 -3L-3 -3Z" fill="#fff" opacity={0.5} /></g>)}
        <g transform={`translate(220 990) rotate(-8)`}><Pc d="M-120 10C-150 -50 -70 -96 -10 -76C60 -100 150 -50 120 14C130 74 -90 80 -120 10Z" f="#fffdf6" /><circle cx={6} cy={-12} r={42} fill="#ffb62e" /><path d="M-18 -26A28 28 0 0 1 4 -40" stroke="#ffe6a0" strokeWidth={8} strokeLinecap="round" fill="none" /></g>
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
