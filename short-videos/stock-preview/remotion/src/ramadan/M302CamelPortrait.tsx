import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Potret unta berhias: mengunyah, telinga menggeleng, jumbai berayun. Ruang kosong kiri. */
const Tassel: React.FC<{x: number; y: number; s: number; t: number; ph: number; c: string; d: string}> = ({x, y, s, t, ph, c, d}) => {
  const a = wave(t, 2, ph) * 9 + wave(t, 4, ph) * 3;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0V26" stroke="#f3d9a4" strokeWidth={5} />
      <circle cy={32} r={12} fill="#f2b13c" /><circle cy={29} cx={-3} r={4} fill="#ffe6a6" />
      <path d="M-13 42H13L20 112Q0 122 -20 112Z" fill={c} />
      <path d="M-9 48L-13 114M-3 48L-4 117M4 48L5 117M10 48L14 113" stroke={d} strokeWidth={3} /><rect x={-14} y={42} width={28} height={9} rx={3} fill="#f3d9a4" />
    </g>
  );
};
export const M302CamelPortrait: React.FC = () => {
  const t = useT(), chew = wave(t, 5), jx = wave(t, 5, 0.25) * 9, jy = Math.max(0, chew) * 16, nod = wave(t, 1) * 2.2 + wave(t, 2, 0.1) * 0.8;
  const blink = Math.max(0, 1 - Math.abs(((t * 2 + 0.55) % 1) - 0.5) * 26), r = mulberry32(3);
  const ear = wave(t, 3) * 6 + Math.max(0, wave(t, 2, 0.3)) ** 6 * 22;
  const fur = Array.from({length: 150}, () => ({u: r(), v: r(), l: 14 + r() * 22}));
  return (
    <AbsoluteFill style={{background: '#e98f5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cf5f48" /><stop offset="0.55" stopColor="#f2a467" /><stop offset="1" stopColor="#fbd79b" /></linearGradient>
          <linearGradient id="nk" x1="0" y1="0" x2="1" y2="0.2"><stop offset="0" stopColor="#e9b878" /><stop offset="0.45" stopColor="#d19a5c" /><stop offset="1" stopColor="#95603a" /></linearGradient>
          <linearGradient id="hd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#edc286" /><stop offset="1" stopColor="#c68b51" /></linearGradient>
          <pattern id="wv" width="56" height="56" patternUnits="userSpaceOnUse"><rect width="56" height="56" fill="#127475" /><path d="M0 28L28 0L56 28L28 56Z" fill="#c8322f" /><path d="M14 28L28 14L42 28L28 42Z" fill="#f6dfae" /><path d="M22 28L28 22L34 28L28 34Z" fill="#127475" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        <path transform="translate(330 250)" d="M58 -104A118 118 0 1 0 104 58A94 94 0 1 1 58 -104Z" fill="#fff0cd" />
        {[0, 1, 2].map((i) => <path key={i} d={[`M-20 768Q300 640 640 740T1240 700T1940 760V1080H-20Z`, `M-20 856Q420 730 860 850T1940 820V1080H-20Z`, `M-20 964Q300 900 700 960T1500 930T1940 980V1080H-20Z`][i]} fill={['#e08650', '#c9663f', '#a94a37'][i]} transform={`translate(${wave(t, 1, i * 0.2) * 5} 0)`} />)}
        <path d="M-20 856Q420 730 860 850" stroke="#ffd08c" strokeWidth={4} fill="none" opacity={0.7} transform={`translate(${wave(t, 1, 0.2) * 5} 0)`} />
        {/* badan + bonggol */}
        <path d="M1330 1100C1360 940 1470 840 1590 800C1660 660 1780 610 1930 700V1100Z" fill="#8a5636" /><path d="M1560 830C1660 690 1770 650 1930 720V1100H1500Z" fill="url(#wv)" /><path d="M1560 830C1660 690 1770 650 1930 720" stroke="#f3d9a4" strokeWidth={16} fill="none" />
        <g transform={`rotate(${nod} 1500 1000)`}>
          {/* leher */}
          <path d="M1262 402C1330 520 1300 640 1190 760C1120 850 1090 970 1100 1130H1530C1520 980 1560 850 1580 690C1596 520 1530 330 1370 262Z" fill="url(#nk)" />
          <path d="M1240 720C1150 810 1090 960 1100 1130H1180C1180 1000 1200 860 1290 740Z" fill="#7c4b2f" opacity={0.55} />
          <g stroke="#8a5a36" strokeWidth={3.4} strokeLinecap="round" opacity={0.42}>{fur.map((f, i) => { const y = 430 + f.v * 640, x = 1330 + f.u * 220 - Math.max(0, (y - 620) * 0.32) * (1 - f.u); return <path key={i} d={`M${x} ${y}q6 ${f.l / 2} ${2 + wave(t, 2, f.u) * 3} ${f.l}`} fill="none" />; })}</g>
          {/* kolar leher */}
          <path d="M1165 792C1280 870 1430 880 1556 828L1570 748C1450 800 1320 790 1222 722Z" fill="url(#wv)" /><path d="M1222 722C1320 790 1450 800 1570 748M1165 792C1280 870 1430 880 1556 828" stroke="#f3d9a4" strokeWidth={10} fill="none" />
          {Array.from({length: 7}, (_, i) => { const u = i / 6; return <Tassel key={i} x={1180 + u * 370} y={806 + 148 * u * (1 - u) + u * 22} s={1.15} t={t} ph={u * 0.35} c={i % 2 ? '#127475' : '#c8322f'} d={i % 2 ? '#0b5152' : '#8f1f25'} />; })}
          {/* telinga jauh */}
          <g transform={`rotate(${-ear * 0.6} 1342 286)`}><path d="M1322 292C1306 236 1320 196 1346 178C1370 204 1372 254 1358 296Z" fill="#a8703f" /></g>
          {/* rahang bawah */}
          <g transform={`translate(${jx} ${jy})`}><path d="M1290 500C1200 560 1090 574 990 556C950 548 940 520 958 502L1250 430Z" fill="#b97c48" /><path d="M958 502C940 520 950 552 1000 558C1010 540 1000 512 958 502Z" fill="#8f5a3a" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${990 + i * 22} 556q-3 14 2 24`} stroke="#7c4b2f" strokeWidth={3} fill="none" />)}</g>
          {/* kepala */}
          <path d="M1392 262C1330 226 1262 236 1210 282C1150 330 1060 340 980 376C920 402 884 446 896 490C906 524 950 530 1000 522C1090 512 1200 540 1290 520C1390 500 1450 420 1440 340C1436 300 1420 276 1392 262Z" fill="url(#hd)" />
          <path d="M896 490C906 524 950 530 1000 522C1090 512 1200 540 1290 520" stroke="#7c4b2f" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M898 470C910 420 960 404 990 420C1010 450 980 500 930 512C906 506 894 490 898 470Z" fill="#c78f5a" /><path d="M930 440q20 -16 38 -2q-16 14 -38 2Z" fill="#5a3324" />
          <path d="M1210 282C1262 236 1330 226 1392 262C1340 250 1280 262 1236 306Z" fill="#f7d6a0" />
          {/* jambul */}
          {Array.from({length: 13}, (_, i) => <path key={i} d={`M${1290 + i * 11} ${246 + Math.abs(i - 5) * 1.6}q${-12 + wave(t, 2, i * 0.05) * 6} -34 ${4 + wave(t, 2, i * 0.05) * 12} ${-46 - (i % 3) * 8}q14 26 14 50Z`} fill={i % 2 ? '#9a6339' : '#b87c47'} />)}
          {/* mata */}
          <path d="M1204 352C1220 320 1270 316 1294 344C1276 376 1226 380 1204 352Z" fill="#3a1f1a" /><circle cx={1250} cy={346} r={19} fill="#1d0f0e" /><circle cx={1242} cy={338} r={6} fill="#fff" />
          <path d={`M1198 352C1216 ${312 + blink * 40} 1272 ${308 + blink * 40} 1300 344C1276 306 1216 304 1198 352Z`} fill="#b37a48" /><path d={`M1198 352C1216 ${314 + blink * 46} 1272 ${310 + blink * 50} 1300 346`} stroke="#3a1f1a" strokeWidth={8} fill="none" />
          {Array.from({length: 7}, (_, i) => <path key={i} d={`M${1206 + i * 14} ${336 - Math.sin((i / 6) * Math.PI) * 14 + blink * 26}l${-12 + i * 1.5} ${-15 + blink * 32}`} stroke="#3a1f1a" strokeWidth={4.5} strokeLinecap="round" />)}
          {/* telinga dekat */}
          <g transform={`rotate(${ear} 1404 292)`}><path d="M1380 300C1372 236 1398 190 1434 172C1458 206 1452 264 1424 308Z" fill="#dca869" /><path d="M1396 292C1394 246 1410 212 1432 194C1442 224 1436 264 1416 298Z" fill="#8f5a3a" /></g>
          {/* tali kekang */}
          <path d="M1096 332C1120 400 1130 470 1120 524" stroke="url(#wv)" strokeWidth={36} fill="none" /><path d="M1078 338C1102 404 1112 470 1102 520M1114 326C1138 398 1148 470 1138 526" stroke="#f3d9a4" strokeWidth={6} fill="none" />
          <path d="M1128 420C1230 440 1330 420 1424 330" stroke="#127475" strokeWidth={26} fill="none" /><path d="M1128 420C1230 440 1330 420 1424 330" stroke="#f3d9a4" strokeWidth={5} strokeDasharray="12 12" fill="none" />
          <path d="M1380 266C1420 340 1420 440 1370 494" stroke="#c8322f" strokeWidth={28} fill="none" /><path d="M1380 266C1420 340 1420 440 1370 494" stroke="#f3d9a4" strokeWidth={5} strokeDasharray="12 12" fill="none" />
          {[[1128, 424], [1392, 372]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 45].map((a) => <rect key={a} x={-19} y={-19} width={38} height={38} transform={`rotate(${a})`} fill="#f2b13c" />)}<circle r={11} fill="#c8322f" /></g>)}
          <Tassel x={1124} y={526} s={1} t={t} ph={0.2} c="#c8322f" d="#8f1f25" /><Tassel x={1372} y={496} s={1.2} t={t} ph={0.5} c="#127475" d="#0b5152" /><Tassel x={1240} y={432} s={0.7} t={t} ph={0.35} c="#f2b13c" d="#b9791e" /><Tassel x={1310} y={416} s={0.7} t={t} ph={0.4} c="#c8322f" d="#8f1f25" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
