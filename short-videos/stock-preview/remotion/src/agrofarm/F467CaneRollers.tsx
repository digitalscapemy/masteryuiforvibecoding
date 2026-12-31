import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Line art tebal berwarna: batang tebu ditarik masuk ke penggelek, jus hijau mengalir ke dalam balang ais. */
const K = '#17352b', S = 9;
const Roller: React.FC<{x: number; y: number; r: number; a: number; n: number}> = ({x, y, r, a, n}) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#ffd23f" stroke={K} strokeWidth={S} /><g transform={`rotate(${a})`}>{Array.from({length: n}, (_, i) => <path key={i} d={`M0 ${-r + 6}V${-r + 25}`} stroke={K} strokeWidth={7} strokeLinecap="round" transform={`rotate(${(i * 360) / n})`} />)}<circle r={r * 0.62} fill="#ff8f3f" stroke={K} strokeWidth={6} />{Array.from({length: n / 4}, (_, i) => <path key={i} d={`M-9 ${-r * 0.24}L-14 ${-r * 0.5}H14L9 ${-r * 0.24}Z`} fill="#fff6dc" stroke={K} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${(i * 1440) / n})`} />)}</g><circle r={r * 0.17} fill="#fff6dc" stroke={K} strokeWidth={6} /><path d={`M${-r * 0.78} ${-r * 0.2}A${r * 0.8} ${r * 0.8} 0 0 1 ${-r * 0.3} ${-r * 0.74}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.8} /></g>
);
const NODE = 170; // jarak ruas tebu
export const F467CaneRollers: React.FC = () => {
  const t = useT(), mv = t * NODE * 6, R = 128, N = 24;
  const deg = 360 * 2 * t; // 2 pusingan
  const CY = 430, jx = 720;
  const cane = (y: number, h: number, x0: number, x1: number, c: string, d: string, sp: number, off: number) => (
    <g><path d={`M${x0} ${y - h}H${x1}V${y + h}H${x0}Z`} fill={c} /><path d={`M${x0} ${y + h * 0.35}H${x1}V${y + h}H${x0}Z`} fill={d} /><path d={`M${x0} ${y - h * 0.5}H${x1}`} stroke="#f4ffc9" strokeWidth={6} strokeDasharray="70 24 20 56" strokeDashoffset={-sp - off} strokeLinecap="round" />
      {Array.from({length: 8}, (_, i) => { const x = x0 + ((((i * NODE + sp + off) % (8 * NODE)) + 8 * NODE) % (8 * NODE)) - NODE; return x > x0 - 20 && x < x1 && <path key={i} d={`M${x} ${y - h - 5}Q${x + 12} ${y} ${x} ${y + h + 5}M${x + 13} ${y - h - 5}Q${x + 25} ${y} ${x + 13} ${y + h + 5}`} stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" />; })}
      <path d={`M${x0} ${y - h}H${x1}M${x0} ${y + h}H${x1}`} stroke={K} strokeWidth={S} /></g>
  );
  const lv = 742 + 5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#b9e769'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="jar"><path d="M560 664H880V960Q880 1000 840 1000H600Q560 1000 560 960Z" /></clipPath><pattern id="dt" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="4" fill="#97cf49" /><circle cx="25" cy="25" r="4" fill="#97cf49" /></pattern></defs>
        <rect width={W} height={H} fill="#c6ee7c" /><rect width={W} height={H} fill="url(#dt)" />
        <circle cx={740} cy={470} r={470 + 8 * wave(t, 1)} fill="#fff6cf" /><path d="M0 1000H1920V1080H0Z" fill="#ff8f3f" /><path d="M0 1000H1920" stroke={K} strokeWidth={S} />
        {/* daun tebu di belakang */}
        {[-52, -30, -8, 16, 38, 60].map((a, i) => <path key={i} transform={`translate(1790 1000) rotate(${a + 3 * wave(t, 1, i * 0.17)})`} d="M-16 0C-34 -180 -20 -360 10 -500C28 -360 34 -180 18 0Z" fill={i % 2 ? '#4fae5b' : '#7ccb57'} stroke={K} strokeWidth={7} strokeLinejoin="round" />)}
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1640 + i * 62} 1000) rotate(${-5 + i * 5})`}><rect x={-24} y={-420 + i * 30} width={48} height={420 - i * 30} fill="#c3dc4b" stroke={K} strokeWidth={8} /><path d={`M-24 -90h48M-24 -200h48M-24 -310h48`} stroke={K} strokeWidth={7} /><ellipse cy={-420 + i * 30} rx={24} ry={9} fill="#f4ffc9" stroke={K} strokeWidth={7} /></g>)}
        {/* badan mesin */}
        <path d="M420 640H1020V700H420Z" fill="#2f9e8f" stroke={K} strokeWidth={S} strokeLinejoin="round" /><path d="M450 700V1000M990 700V1000" stroke={K} strokeWidth={46} /><path d="M450 704V1000M990 704V1000" stroke="#2f9e8f" strokeWidth={28} />
        <path d="M480 170H960C1000 170 1030 200 1030 240V640H410V240C410 200 440 170 480 170Z" fill="#3fc1ad" stroke={K} strokeWidth={S} /><path d="M452 260C452 226 470 212 500 212H640" stroke="#c9fff2" strokeWidth={13} strokeLinecap="round" fill="none" />
        {[[450, 600], [990, 600], [990, 212]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={13} fill="#ffd23f" stroke={K} strokeWidth={6} /><path d={`M${x - 6} ${y - 4}l12 8`} stroke={K} strokeWidth={5} /></g>)}
        {/* ampas keluar */}
        <g>{[0, 1, 2].map((k) => <path key={k} d={`M900 ${CY + 6 + k * 9}C1040 ${CY + 10 + k * 16} 1150 ${CY + 20 + k * 40 + 12 * wave(t, 6, k * 0.3)} 1240 ${CY + 100 + k * 60}C1290 ${CY + 200 + k * 40} 1300 ${CY + 360} ${1270 + k * 44} 990`} stroke={K} strokeWidth={34} fill="none" strokeLinecap="round" />)}{[0, 1, 2].map((k) => <g key={k}><path d={`M900 ${CY + 6 + k * 9}C1040 ${CY + 10 + k * 16} 1150 ${CY + 20 + k * 40 + 12 * wave(t, 6, k * 0.3)} 1240 ${CY + 100 + k * 60}C1290 ${CY + 200 + k * 40} 1300 ${CY + 360} ${1270 + k * 44} 990`} stroke={['#f1e7a4', '#e3d27c', '#f8f2c4'][k]} strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M900 ${CY + 6 + k * 9}C1040 ${CY + 10 + k * 16} 1150 ${CY + 20 + k * 40 + 12 * wave(t, 6, k * 0.3)} 1240 ${CY + 100 + k * 60}C1290 ${CY + 200 + k * 40} 1300 ${CY + 360} ${1270 + k * 44} 990`} stroke="#a58f3e" strokeWidth={4} fill="none" strokeDasharray="34 26" strokeDashoffset={-mv} /></g>)}</g>
        <path d="M1180 1000C1190 930 1260 920 1310 940C1360 900 1450 930 1460 1000Z" fill="#f1e7a4" stroke={K} strokeWidth={S} strokeLinejoin="round" /><path d="M1240 980l30 -24M1300 984l24 -30M1360 980l34 -20M1410 984l16 -22" stroke="#a58f3e" strokeWidth={6} strokeLinecap="round" />
        {/* tebu masuk */}
        {<path d={`M610 ${CY - 40}L720 ${CY - 15}V${CY + 19}L610 ${CY + 44}Z`} fill="#c3dc4b" stroke={K} strokeWidth={S} strokeLinejoin="round" />}{cane(CY + 2, 42, -20, 622, '#a8d13c', '#7fae2a', mv, 0)}{cane(CY + 2, 17, 700, 910, '#e9e79a', '#cfcb6c', mv, 40)}
        <Roller x={620} y={CY - R - 34} r={R} a={-deg + 7.5} n={N} /><Roller x={620} y={CY + R + 38} r={R} a={deg} n={N} /><Roller x={862} y={CY - R - 12} r={R} a={-deg} n={N} /><Roller x={862} y={CY + R + 16} r={R} a={deg + 7.5} n={N} />
        {/* percikan jus */}
        {Array.from({length: 12}, (_, i) => { const q = (i / 12 + t * 6) % 1, d = i % 2 ? 1 : -1, x = 740 + d * (16 + (i * 13) % 50) * q * 1.5, y = CY + 34 - 70 * q + 190 * q * q; return <path key={i} transform={`translate(${x} ${y}) rotate(${d * 40 * (1 - q)}) scale(${Math.sin(Math.PI * q)})`} d="M0 -16C7 -4 11 2 11 8A11 11 0 0 1 -11 8C-11 2 -7 -4 0 -16Z" fill="#8fd14a" stroke={K} strokeWidth={5} />; })}
        {/* corong jus */}
        <path d="M600 616H852L770 668H682Z" fill="#fff6dc" stroke={K} strokeWidth={S} strokeLinejoin="round" />
        <path d={`M${jx - 20 - 3 * wave(t, 5)} 664C${jx - 16} 700 ${jx - 22} ${lv - 20} ${jx - 24 - 3 * wave(t, 4)} ${lv + 8}H${jx + 26 + 3 * wave(t, 4, 0.3)}C${jx + 22} ${lv - 20} ${jx + 18} 700 ${jx + 22 + 3 * wave(t, 5)} 664Z`} fill="#8fd14a" stroke={K} strokeWidth={7} /><path d={`M${jx - 6} 676V${lv - 8}`} stroke="#eaffb8" strokeWidth={7} strokeDasharray="30 18" strokeDashoffset={-t * 48 * 16} strokeLinecap="round" />
        {/* balang */}
        <path d="M560 690H880V960Q880 1000 840 1000H600Q560 1000 560 960Z" fill="#eafff6" opacity={0.55} />
        <g clipPath="url(#jar)"><path d={`M540 ${lv + 6 * wave(t, 3)}Q600 ${lv - 12 * wave(t, 3)} 660 ${lv}T780 ${lv}T900 ${lv - 6 * wave(t, 3)}V1010H540Z`} fill="#8fd14a" /><path d={`M540 ${lv + 6 * wave(t, 3)}Q600 ${lv - 12 * wave(t, 3)} 660 ${lv}T780 ${lv}T900 ${lv - 6 * wave(t, 3)}`} stroke={K} strokeWidth={7} fill="none" />
          {[[615, 796, 14], [812, 790, -18], [700, 850, 32], [830, 890, 8], [606, 902, -26]].map(([x, y, a], i) => <g key={i} transform={`translate(${x + 5 * wave(t, 1, i * 0.2)} ${y + 9 * wave(t, 2, i * 0.27)}) rotate(${a + 9 * wave(t, 1, i * 0.31)})`}><rect x={-34} y={-34} width={68} height={68} rx={13} fill="#dffcf2" opacity={0.85} stroke={K} strokeWidth={6} /><path d="M-18 -2V-18H0" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" /></g>)}
          {Array.from({length: 10}, (_, i) => { const q = (i / 10 + t * 3) % 1; return <circle key={i} cx={600 + ((i * 71) % 240)} cy={990 - q * 230} r={7 * Math.sin(Math.PI * q)} fill="#eaffb8" stroke={K} strokeWidth={3} />; })}</g>
        <path d="M560 690V960Q560 1000 600 1000H840Q880 1000 880 960V690M880 760H930Q960 760 960 790V880Q960 910 930 910H880" fill="none" stroke={K} strokeWidth={S} strokeLinejoin="round" /><path d="M590 730V930" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.85} />
        {/* limau */}
        <g transform={`translate(300 930) rotate(${6 * wave(t, 1)})`}><circle r={70} fill="#4fae5b" stroke={K} strokeWidth={S} /><circle r={55} fill="#f4ffc9" />{Array.from({length: 8}, (_, i) => <path key={i} d="M0 -8L-16 -44Q0 -54 16 -44Z" fill="#a8e05a" stroke={K} strokeWidth={4.5} strokeLinejoin="round" transform={`rotate(${i * 45})`} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
