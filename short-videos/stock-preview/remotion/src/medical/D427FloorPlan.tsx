import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Blueprint: pelan lantai hospital dilukis garis demi garis dan dipadam semula, laluan bercahaya bergerak. Ruang teks kanan. */
const S = (a: number, b: number, t: number) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
const WALL = ['M140 160H1220V920H140Z', 'M140 420H420M500 420H760M840 420H1220', 'M140 640H300M380 640H620M700 640H980M1060 640H1220', 'M380 160V420M620 160V420M860 160V420M1040 160V420', 'M340 640V920M580 640V920M820 640V920M1020 640V920', 'M600 920V980H760V920'];
const DOOR = [[420, 420, 80, 0, 1], [760, 420, 80, 0, 1], [300, 640, 80, 0, -1], [620, 640, 80, 0, -1], [980, 640, 80, 0, -1]];
const BEDS = [[170, 190], [270, 190], [410, 190], [510, 190], [650, 190], [750, 190], [170, 780], [250, 780], [370, 780], [470, 780]];
export const D427FloorPlan: React.FC = () => {
  const t = (useT() + 0.45) % 1, dr = (i: number, n: number, a = 0.02, l = 0.3) => S(a + (i / n) * l * 0.7, a + (i / n) * l * 0.7 + l * 0.4, t) * (1 - S(0.86 + (i / n) * 0.05, 0.92 + (i / n) * 0.05, t)), st = {fill: 'none', stroke: '#eaf6ff', strokeLinecap: 'round' as const};
  const path = (d: string, w: number, v: number, k: React.Key, c?: string) => v > 0.02 ? <path key={k} d={d} {...st} stroke={c ?? '#eaf6ff'} strokeWidth={w} pathLength={1} strokeDasharray={`${v} 1.01`} /> : null, fu = (i: number) => dr(i, 24, 0.24, 0.3), rt = S(0.44, 0.52, t) * (1 - S(0.84, 0.89, t));
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="bg" cx="0.4" cy="0.5" r="0.85"><stop offset="0" stopColor="#1f63b8" /><stop offset="1" stopColor="#0c3576" /></radialGradient><pattern id="g1" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#9fd0ff" strokeWidth="1" opacity="0.28" /></pattern><pattern id="g2" width="200" height="200" patternUnits="userSpaceOnUse"><path d="M200 0H0V200" fill="none" stroke="#bfe0ff" strokeWidth="2.4" opacity="0.32" /></pattern><radialGradient id="gl"><stop offset="0" stopColor="#ffe27a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe27a" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
      <path d="M60 60H1860V1020H60Z" fill="none" stroke="#bfe0ff" strokeWidth={3} opacity={0.6} />{[[60, 60], [1860, 60], [60, 1020], [1860, 1020]].map(([x, y], i) => <path key={i} d={`M${x - 24} ${y}H${x + 24}M${x} ${y - 24}V${y + 24}`} stroke="#eaf6ff" strokeWidth={4} />)}
      {[[860, 160, 180, 260], [340, 640, 240, 280], [140, 160, 240, 260]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#8fd0ff" opacity={0.16 * dr(i, 3, 0.36, 0.2) * (1 + 0.4 * wave(t, 3, i / 3))} />)}
      {WALL.map((d, i) => path(d, 15, dr(i, WALL.length), i))}{WALL.map((d, i) => path(d, 7, dr(i, WALL.length) , `i${i}`, '#1b57a8'))}
      {DOOR.map(([x, y, w, , s], i) => { const v = dr(i, 5, 0.2, 0.2); return <g key={i} opacity={v}><path d={`M${x} ${y}V${y + s * w * v}`} {...st} strokeWidth={5} /><path d={`M${x} ${y + s * w}A${w} ${w} 0 0 ${s > 0 ? 0 : 1} ${x + w} ${y}`} {...st} strokeWidth={2.6} strokeDasharray="8 8" /></g>; })}
      {BEDS.map(([x, y], i) => { const v = fu(i); return v > 0.01 ? <g key={i} transform={`translate(${x + 33} ${y + 52}) scale(${v})`} {...st} strokeWidth={4}><rect x={-33} y={-52} width={66} height={106} rx={8} /><rect x={-22} y={y < 500 ? -42 : 14} width={44} height={26} rx={7} /><path d={y < 500 ? 'M-33 0H33' : 'M-33 -4H33'} /></g> : null; })}
      {/* bilik bedah, MRI, tandas, tangga */}
      <g opacity={fu(12)} {...st} strokeWidth={4}><circle cx={950} cy={290} r={66} /><circle cx={950} cy={290} r={30} /><path d="M925 340V400H975V340" /></g>
      <g opacity={fu(14)} {...st} strokeWidth={4}><rect x={1070} y={200} width={120} height={56} rx={8} /><path d="M1070 300H1190M1070 326H1190M1070 352H1190M1070 378H1190M1130 300V378" /></g>
      <g opacity={fu(16)} {...st} strokeWidth={4}><path d="M620 700H780M620 720H780" /><rect x={620} y={760} width={52} height={46} rx={10} /><rect x={728} y={760} width={52} height={46} rx={10} /><circle cx={700} cy={860} r={26} /></g>
      <g opacity={fu(18)} {...st} strokeWidth={4}><rect x={850} y={690} width={140} height={60} rx={10} /><path d="M850 800H990M850 830H990M850 860H990M870 790V880M970 790V880" /></g>
      <g opacity={fu(20)} {...st} strokeWidth={4}><path d="M1050 700H1190V880H1050ZM1120 700V880M1050 790H1190" /><circle cx={1085} cy={745} r={14} /><circle cx={1155} cy={745} r={14} /></g>
      <g opacity={fu(22)}><path d="M1096 -20H1144V20H1184V68H1144V108H1096V68H1056V20H1096Z" transform="translate(-440 482) scale(0.55)" fill="#eaf6ff" /></g>
      {/* dimensi */}
      <g opacity={dr(4, 5, 0.1, 0.3)} {...st} strokeWidth={3}><path d="M140 112H1220M140 96V128M1220 96V128M620 96V128M1270 160V920M1254 160H1286M1254 920H1286M1254 530H1286" /></g>
      {/* laluan */}
      <g opacity={rt}><path d="M680 990V530H470V300M680 530H1100V300M680 530H900V760" fill="none" stroke="#ffe27a" strokeWidth={9} strokeDasharray="22 20" strokeDashoffset={-t * 42 * 14} strokeLinecap="round" />{['470 300', '1100 300', '900 760'].map((p, i) => { const [x, y] = p.split(' ').map(Number); return <g key={i}><circle cx={x} cy={y} r={60 + 12 * wave(t, 6, i / 3)} fill="url(#gl)" /><circle cx={x} cy={y} r={13} fill="#ffe27a" /></g>; })}</g>
      {/* alat lukis: jangka */}
      <g transform={`translate(1560 780) rotate(${wave(t, 1) * 18})`} {...st} strokeWidth={6} opacity={0.75}><circle r={150} strokeWidth={2.6} strokeDasharray="10 10" /><path d="M0 -250L-20 0M0 -250L146 -36" /><circle cy={-250} r={16} fill="#1b57a8" /><path d="M0 -266V-300" /></g>
    </svg></AbsoluteFill>
  );
};
