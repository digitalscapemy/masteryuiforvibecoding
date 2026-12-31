import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Komik garis tebal: batu runtuh dari gunung menimbun mulut terowong jalan raya, lampu amaran kuning berkelip dan debu mengepul. */
const K = '#1a1a1f', Y = '#ffcb1f', C = '#fff7e2', G1 = '#8f9bad', G2 = '#64708a', G3 = '#434d66', r = mulberry32(376);
const rock = (sd: number, s: number) => { const q = mulberry32(sd), n = 7; return Array.from({length: n}, (_, i) => { const a = (i / n) * TAU + q() * 0.4, R = s * (0.78 + q() * 0.34); return [Math.cos(a) * R, Math.sin(a) * R * 0.88]; }); };
const D = (p: number[][]) => 'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const Rock: React.FC<{sd: number; s: number}> = ({sd, s}) => { const p = rock(sd, s), h = p.map(([x, y]) => [x * 0.62 - s * 0.16, y * 0.6 - s * 0.2]); return <g strokeLinejoin="round"><path d={D(p)} fill={G2} stroke={K} strokeWidth={9} /><path d={D(h)} fill={G1} /><path d={`M${-s * 0.1} ${s * 0.1}l${s * 0.24} ${s * 0.2} ${-s * 0.06} ${s * 0.24}`} stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" /></g>; };
const HEAP = [[1010, 880, 74], [1130, 890, 92], [1265, 886, 84], [1390, 892, 70], [1480, 900, 52], [930, 902, 50], [1080, 790, 66], [1200, 776, 80], [1320, 796, 62], [1150, 700, 54], [1248, 690, 46]].map(([x, y, s], i) => ({x, y, s, sd: i + 20}));
const FALL = Array.from({length: 11}, (_, i) => ({p: i / 11, x: 1010 + r() * 400, dx: (r() - 0.5) * 520, s: 22 + r() * 34, sd: 60 + i, sp: (r() > 0.5 ? 1 : -1)}));
export const W376RockfallTunnel: React.FC = () => {
  const t = useT(), bl = wave(t, 5) > 0 ? 1 : 0.15;
  return (
    <AbsoluteFill style={{background: Y}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="h376" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="5.4" fill="#f2a200" /></pattern><pattern id="k376" width="15" height="15" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 7H15" stroke={K} strokeWidth="4" /></pattern></defs>
      <rect width={W} height={H} fill={Y} /><rect width={W} height={620} fill="url(#h376)" opacity={0.75} />
      <g opacity={0.9}>{[0, 1].map((i) => { const x = ((t + i * 0.5) % 1) * (W + 800) - 400; return <path key={i} d={`M${x} ${170 + i * 110}h300a44 44 0 0 0 -40 -64a74 74 0 0 0 -136 -18a50 50 0 0 0 -84 30a32 32 0 0 0 -40 52Z`} fill={C} stroke={K} strokeWidth={9} strokeLinejoin="round" />; })}</g>
      {/* gunung */}
      <path d="M520 910L640 640L720 560L770 400L880 330L960 170L1090 90L1200 140L1300 60L1430 150L1560 130L1700 270L1810 300L1960 480V910Z" fill={G2} stroke={K} strokeWidth={13} strokeLinejoin="round" /><path d="M1200 140L1300 60L1430 150L1560 130L1700 270L1810 300L1960 480V910H1500L1540 640L1440 480L1480 330L1330 260Z" fill={G3} /><path d="M1540 640L1440 480L1480 330L1700 270L1810 300L1960 480V910H1500Z" fill="url(#k376)" opacity={0.3} />
      <path d="M960 170L1090 90L1200 140L1160 230L1090 190L1040 270L980 230L900 330L880 330Z" fill={C} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M770 400L840 460L820 560L900 640M1090 190L1130 340L1060 450M640 640L720 690L700 800M1330 260L1300 400L1370 520M1560 130L1600 260" stroke={K} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* parut runtuhan */}<path d="M1090 330L1200 290L1330 330L1390 500L1360 560H1050L1020 480Z" fill={G1} stroke={K} strokeWidth={8} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${1100 + i * 66} ${350 + (i % 2) * 16}L${1086 + i * 76} ${520 - (i % 2) * 24}`} stroke={K} strokeWidth={5} strokeLinecap="round" />)}
      {/* mulut terowong */}<path d="M900 920V770C900 620 1040 540 1210 540S1520 620 1520 770V920Z" fill="#b9c0cc" stroke={K} strokeWidth={13} />{Array.from({length: 9}, (_, i) => { const a = Math.PI + ((i + 1) / 10) * Math.PI; return <path key={i} d={`M${1210 + Math.cos(a) * 240} ${775 + Math.sin(a) * 176}L${1210 + Math.cos(a) * 306} ${775 + Math.sin(a) * 232}`} stroke={K} strokeWidth={7} />; })}<path d="M970 920V780C970 670 1080 606 1210 606S1450 670 1450 780V920Z" fill={K} />
      {/* jalan */}
      <path d="M-20 920H1940V1100H-20Z" fill="#7a7f90" stroke={K} strokeWidth={13} /><path d="M970 920H1450L1230 1100H-20V1040Z" fill="#5a6072" /><path d="M-20 1066L780 960M140 1100L900 960" stroke={C} strokeWidth={11} strokeDasharray="70 44" />
      {/* debu belakang timbunan */}
      {Array.from({length: 12}, (_, i) => { const q = (t * 2 + i / 12) % 1; return <circle key={i} cx={1210 + ((i * 0.618) % 1 - 0.5) * 700} cy={850 - q * 200} r={(34 + q * 84) * Math.min(1, q * 6)} fill={C} stroke={K} strokeWidth={6 * (1 - q)} opacity={Math.min(1, (1 - q) * 2.4) * 0.8} />; })}
      {HEAP.map((h, i) => { const b = FALL.reduce((a, f) => { const q = (t * 2 + f.p) % 1; return a + (q > 0.55 ? Math.exp(-(q - 0.55) * 22) * Math.sin((q - 0.55) * 120) * (Math.abs(f.x - h.x) < 130 ? 7 : 0) : 0); }, 0); return <g key={i} transform={`translate(${h.x} ${h.y + b})`}><Rock sd={h.sd} s={h.s} /></g>; })}
      {/* batu jatuh */}
      {FALL.map((f, i) => { const q = (t * 2 + f.p) % 1, gx = 700; let x = f.x, y: number; if (q < 0.55) { const u = q / 0.55; y = 330 + u * u * (gx - 330 + (Math.abs(f.x - 1210) > 130 ? 60 : -20)); } else { const u = (q - 0.55) / 0.45; x = f.x + f.dx * u; y = gx - Math.sin(Math.min(1, u * 1.1) * Math.PI) * 130 + u * u * 260; } const s = Math.min(1, q * 9, (1 - q) * 9); return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 420 * f.sp}) scale(${s})`}><Rock sd={f.sd} s={f.s} /></g>; })}
      {FALL.map((f, i) => { const q = (t * 2 + f.p) % 1, u = (q - 0.55) / 0.12; return u > 0 && u < 1 ? <g key={i} transform={`translate(${f.x} 706)`} opacity={1 - u}>{Array.from({length: 8}, (_, k) => <path key={k} transform={`rotate(${k * 45 + 20})`} d={`M0 ${-46 - u * 40}V${-72 - u * 70}`} stroke={K} strokeWidth={9} strokeLinecap="round" />)}</g> : null; })}
      {/* penghadang dan lampu amaran */}
      {[430, 720].map((x, i) => <g key={x} transform={`translate(${x} ${1010 - i * 34}) scale(${1.1 - i * 0.16})`} strokeLinejoin="round"><path d="M-110 40L-86 -110M110 40L86 -110" stroke={K} strokeWidth={17} strokeLinecap="round" /><rect x={-134} y={-120} width={268} height={58} rx={7} fill={C} stroke={K} strokeWidth={10} />{[-3, -2, -1, 0, 1, 2].map((k) => <path key={k} d={`M${k * 44 + 10} -115H${k * 44 + 32}L${k * 44 + 12} -67H${k * 44 - 10}Z`} fill="#e5392f" />)}<g transform="translate(0 -150)"><circle r={96} fill="#ff8a1f" opacity={(i ? 1.15 - bl : bl) * 0.4} /><circle r={30} fill={(i ? 1.15 - bl : bl) > 0.5 ? '#ffae2e' : '#9c5a14'} stroke={K} strokeWidth={9} />{(i ? 1.15 - bl : bl) > 0.5 && Array.from({length: 7}, (_, k) => <path key={k} transform={`rotate(${-90 + k * 30})`} d="M0 -52V-76" stroke={K} strokeWidth={8} strokeLinecap="round" />)}</g></g>)}
      <g transform="translate(240 760)"><path d="M0 260V-20" stroke={K} strokeWidth={18} strokeLinecap="round" /><path d="M0 -190L112 -4H-112Z" fill={Y} stroke={K} strokeWidth={15} strokeLinejoin="round" /><path d="M-52 -26L14 -92L30 -30Z" fill={K} /><circle cx={34} cy={-104} r={10} fill={K} /><circle cx={-4} cy={-118} r={8} fill={K} /><circle cx={44} cy={-68} r={8} fill={K} /></g>
      <path d="M16 16H1904V1064H16Z" fill="none" stroke={K} strokeWidth={26} />
    </svg></AbsoluteFill>
  );
};
