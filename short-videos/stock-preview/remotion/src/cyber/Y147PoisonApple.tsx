import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Gaya tatu retro: epal berkilat digigit mendedahkan mata kail di dalamnya. */
const K = '#1c1712', R = '#c23a2b', T = '#2b7f7c', C = '#f1e2c1', Y = '#e0a23a', G = '#5d7f3c';
const Rose: React.FC<{x: number; y: number; s: number; t: number; p: number}> = ({x, y, s, t, p}) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.03 * wave(t, 1, p))}) rotate(${wave(t, 1, p) * 4})`} stroke={K} strokeWidth={7} strokeLinejoin="round">
    {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0C-80 -30 -90 -110 -30 -130C20 -144 80 -110 70 -50C64 -20 30 0 0 0Z" fill={R} />)}{[36, 108, 180, 252, 324].map((a) => <path key={a} transform={`rotate(${a}) scale(.66)`} d="M0 0C-80 -30 -90 -110 -30 -130C20 -144 80 -110 70 -50C64 -20 30 0 0 0Z" fill="#a52c22" />)}
    <circle r={40} fill={R} /><path d="M0 0C-8 -16 12 -24 20 -8C26 12 -4 26 -20 12C-36 -8 -12 -38 14 -32C40 -24 42 14 20 30" fill="none" /></g>
);
const Lf: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} stroke={K} strokeWidth={7} strokeLinejoin="round"><path d="M0 0C40 -60 140 -80 220 -10C150 50 50 50 0 0Z" fill={T} /><path d="M6 0C80 -10 140 -14 208 -10C150 44 50 46 6 0Z" fill="#1d5a59" /><path d="M4 0L200 -10M60 -4L84 -40M110 -6L138 -44M70 -4L96 26M120 -6L146 22" fill="none" strokeWidth={5} /></g>;

export const Y147PoisonApple: React.FC = () => {
  const t = useT();
  const X = 1200, Yc = 560, gl = wave(t, 1);
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="pg" cx=".6" cy=".5" r=".8"><stop offset="0" stopColor="#f8ecd0" /><stop offset=".7" stopColor="#ecd8ad" /><stop offset="1" stopColor="#c7a66c" /></radialGradient><pattern id="dt" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><circle cx="6.5" cy="6.5" r="3.4" fill={K} /></pattern><clipPath id="ap"><path d="M1200 370C1120 300 960 310 920 450C880 610 990 830 1110 850C1150 856 1170 836 1200 836C1230 836 1250 856 1290 850C1410 830 1520 610 1480 450C1440 310 1280 300 1200 370Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#pg)" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 337) % W} cy={(i * 211) % H} r={1.5 + (i % 4)} fill="#8a6a38" opacity={0.2} />)}
        {/* sinar */}
        <g transform={`translate(${X} ${Yc})`}>{Array.from({length: 36}, (_, i) => { const L = 520 + (i % 2) * 110 + wave(t, 2, (i % 2) / 2) * 26; return <path key={i} transform={`rotate(${i * 10 + t * 20})`} d={`M430 -9L${L} 0L430 9Z`} fill={i % 2 ? R : T} stroke={K} strokeWidth={4} strokeLinejoin="round" />; })}<circle r={412} fill="#f6d68c" stroke={K} strokeWidth={9} /><circle r={388} fill="none" stroke={K} strokeWidth={4} strokeDasharray="4 15" strokeLinecap="round" /></g>
        <Lf x={1450} y={780} r={-24 + gl * 3} s={1.1} /><Lf x={950} y={780} r={204 - gl * 3} s={1.1} /><Lf x={1480} y={850} r={18 + gl * 2} s={1.15} /><Lf x={920} y={850} r={162 - gl * 2} s={1.15} />
        {/* epal */}
        <g transform={`rotate(${gl * 1.4} ${X} ${Yc})`}>
          <path d="M1200 370C1196 310 1206 260 1250 214L1284 234C1240 280 1228 320 1228 372Z" fill="#6b4424" stroke={K} strokeWidth={9} strokeLinejoin="round" /><g transform={`rotate(${wave(t, 2) * 4} 1236 290)`}><path d="M1236 290C1280 210 1390 190 1450 240C1420 320 1310 340 1236 290Z" fill={G} stroke={K} strokeWidth={9} /><path d="M1240 288C1310 270 1380 254 1444 242M1310 268L1330 232M1360 258L1384 222M1320 266L1350 292" stroke={K} strokeWidth={6} fill="none" /></g>
          <path d="M1200 370C1120 300 960 310 920 450C880 610 990 830 1110 850C1150 856 1170 836 1200 836C1230 836 1250 856 1290 850C1410 830 1520 610 1480 450C1440 310 1280 300 1200 370Z" fill={R} />
          <g clipPath="url(#ap)"><path d="M1500 300C1440 560 1340 760 1080 900H1560V300Z" fill="#8f2218" /><path d="M1400 300C1360 560 1240 740 1000 860L1100 900C1300 800 1400 640 1500 420Z" fill="url(#dt)" opacity={0.5} /><path d={`M${700 + ((t * 2) % 1) * 1100} 260L${780 + ((t * 2) % 1) * 1100} 260L${640 + ((t * 2) % 1) * 1100} 900L${560 + ((t * 2) % 1) * 1100} 900Z`} fill="#fff" opacity={0.22} />
            {/* gigitan */}
            <path d="M880 470C950 440 1000 470 1006 520C1060 510 1100 550 1086 606C1130 640 1110 706 1056 712C1040 760 980 770 940 740L820 760V470Z" fill={C} stroke={K} strokeWidth={9} /><path d="M900 520C950 500 976 520 980 560C1030 556 1050 590 1040 626C1070 650 1050 680 1016 680C1000 714 960 716 930 700" fill="none" stroke={Y} strokeWidth={8} /></g>
          <path d="M1200 370C1120 300 960 310 920 450C880 610 990 830 1110 850C1150 856 1170 836 1200 836C1230 836 1250 856 1290 850C1410 830 1520 610 1480 450C1440 310 1280 300 1200 370Z" fill="none" stroke={K} strokeWidth={13} strokeDasharray="0" /><path d="M1120 392C1160 420 1240 420 1280 388" fill="none" stroke={K} strokeWidth={9} strokeLinecap="round" /><path d="M1010 380C980 396 964 420 960 446" stroke="#ffd9c4" strokeWidth={22} fill="none" strokeLinecap="round" />
          {/* kail di dalam gigitan */}
          <g transform={`rotate(${wave(t, 2, 0.2) * 3} 1080 560)`}><path d="M1080 566H930C850 566 850 690 930 690H952" fill="none" stroke={K} strokeWidth={37} strokeLinecap="round" /><path d="M1080 566H930C850 566 850 690 930 690H952" fill="none" stroke="#b9c8c4" strokeWidth={21} strokeLinecap="round" /><path d="M1070 560H930C894 560 876 586 872 612" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" /><path d="M940 662L1014 690L940 722Z" fill="#b9c8c4" stroke={K} strokeWidth={8} strokeLinejoin="round" /></g>
        </g>
        {/* titisan racun */}
        {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1, x = 905 + i * 26; return <path key={i} transform={`translate(${x} ${730 + u * u * 330}) scale(${Math.min(1, u * 4)})`} d="M0 -34C20 -4 24 10 0 22C-24 10 -20 -4 0 -34Z" fill={G} stroke={K} strokeWidth={6} opacity={u > 0.9 ? (1 - u) * 10 : 1} />; })}
        <Rose x={1010} y={930} s={0.92} t={t} p={0.1} /><Rose x={1400} y={930} s={0.92} t={t} p={0.6} /><Rose x={1205} y={960} s={1.12} t={t} p={0.35} />
        {/* bintang + titik hiasan */}
        {[[560, 240, 0], [380, 620, 0.4], [650, 850, 0.7], [1780, 200, 0.2], [1790, 900, 0.8]].map(([x, y, p], i) => <path key={i} transform={`translate(${x} ${y}) scale(${1 + 0.25 * wave(t, 2, p)}) rotate(${wave(t, 1, p) * 20})`} d="M0 -44L12 -14L44 -14L18 6L28 38L0 18L-28 38L-18 6L-44 -14L-12 -14Z" fill={i % 2 ? T : R} stroke={K} strokeWidth={7} strokeLinejoin="round" />)}
        {[[470, 400], [250, 330], [520, 700], [270, 860], [140, 560]].map(([x, y], i) => <g key={i} fill={K}><circle cx={x} cy={y} r={7} /><circle cx={x + 24} cy={y + 13} r={4.5} /><circle cx={x - 20} cy={y + 17} r={4.5} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
