import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT, W, wave} from '../lib';
import {Svg, mod} from './kit0104';
/** Ukiyo-e: penyepit terapung mengangkat mi soba di kedai kayu bersalji. */
export const N0033SobaBowl: React.FC = () => {
  const t = useT(), up = 0.5 + 0.5 * wave(t, 1, -0.25), I = '#1d2a4a', cy = 250 - up * 70;
  const nd = (i: number) => { const x = 700 + i * 15, a = 7 * Math.sin(TAU * (t * 2) + i * 0.5); return `M${x - 60 + i * 8} ${cy + 20}C${x - 70 + a} ${cy + 130} ${x + 40 - a} ${cy + 230} ${x - 20 + a} ${650 + (i % 3) * 14}`; };
  return (
    <AbsoluteFill style={{background: '#e9dcc0'}}>
      <Svg>
        <defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f3763" /><stop offset="0.5" stopColor="#5b7ba3" /><stop offset="1" stopColor="#dfe3dc" /></linearGradient><linearGradient id="bw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b53a2a" /><stop offset="1" stopColor="#6f1a18" /></linearGradient><clipPath id="wn"><rect x={1120} y={90} width={700} height={560} /></clipPath></defs>
        {Array.from({length: 9}, (_, i) => <g key={i}><rect x={i * 220} width={216} height={760} fill={i % 2 ? '#d9b98a' : '#d2ae7c'} /><path d={`M${i * 220 + 60} 0Q${i * 220 + 90} 380 ${i * 220 + 50} 760M${i * 220 + 130} 0Q${i * 220 + 100} 300 ${i * 220 + 150} 760`} stroke="#b98d58" strokeWidth={4} fill="none" /></g>)}
        <g clipPath="url(#wn)"><rect x={1120} y={90} width={700} height={560} fill="url(#sk)" /><path d="M1060 560L1330 250L1460 400L1560 320L1880 600L1880 700L1060 700Z" fill="#8ea6bb" stroke={I} strokeWidth={4} /><path d="M1330 250L1250 342L1290 350L1318 330L1350 366L1380 340L1410 342Z" fill="#fff" stroke={I} strokeWidth={4} />{[1180, 1290, 1640, 1740].map((x, i) => <path key={i} d={`M${x} 480l56 78h-28l44 70h-144l44 -70h-28Z`} fill="#37584c" stroke={I} strokeWidth={4} />)}<path d="M1100 610Q1300 570 1480 604T1840 592V670H1100Z" fill="#fff" stroke={I} strokeWidth={4} />
          {Array.from({length: 60}, (_, i) => { const q = mod(t * (1 + (i % 2)) + i * 0.173); return <circle key={i} cx={1120 + ((i * 193) % 700) + 20 * Math.sin(TAU * (q + i * 0.1))} cy={70 + q * 610} r={5 + (i % 4) * 2} fill="#fff" />; })}</g>
        <path d="M1120 90H1820V650H1120ZM1353 90V650M1586 90V650M1120 370H1820" fill="none" stroke="#5a3a20" strokeWidth={18} /><path d="M1096 660H1844" stroke="#5a3a20" strokeWidth={30} />
        <rect y={760} width={W} height={320} fill="#8a5a34" /><rect y={760} width={W} height={18} fill={I} /><path d="M0 860Q600 830 1100 872T1920 850M0 960Q500 990 1000 950T1920 980" stroke="#6d4425" strokeWidth={5} fill="none" />
        <path d="M90 90Q90 60 120 60L560 60Q590 60 590 90L590 330Q480 300 340 330T90 330Z" fill="#27406f" stroke={I} strokeWidth={6} /><path d="M215 60V330M340 60V330M465 60V330" stroke={I} strokeWidth={5} /><circle cx={340} cy={190} r={72} fill="none" stroke="#e9dcc0" strokeWidth={13} /><path d="M280 205Q340 150 400 205M300 225Q340 190 380 225" stroke="#e9dcc0" strokeWidth={11} fill="none" />
        <ellipse cx={740} cy={1010} rx={430} ry={34} fill="#3c2212" opacity={0.6} />
        {[0, 1, 2].map((i) => <path key={i} d={Array.from({length: 24}, (_, j) => `${j ? 'L' : 'M'}${480 + i * 260 + Math.sin(j * 0.42 - TAU * (t * 2 + i * 0.3)) * (12 + j * 1.5)} ${600 - j * 20}`).join('')} fill="none" stroke="#fff9ea" strokeWidth={15} strokeLinecap="round" opacity={0.55} />)}
        <ellipse cx={740} cy={650} rx={420} ry={104} fill="#4a1210" stroke={I} strokeWidth={7} /><ellipse cx={740} cy={664} rx={388} ry={84} fill="#9b6a35" stroke={I} strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${410 + i * 30} ${672 + (i % 3) * 12}Q${560 + i * 20} ${620 + i * 7} ${740 + i * 16} ${674 + (i % 4) * 10}T${1070 - i * 9} ${662 + (i % 3) * 14}`} stroke={I} strokeWidth={19} fill="none" strokeLinecap="round" />)}
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M${410 + i * 30} ${672 + (i % 3) * 12}Q${560 + i * 20} ${620 + i * 7} ${740 + i * 16} ${674 + (i % 4) * 10}T${1070 - i * 9} ${662 + (i % 3) * 14}`} stroke="#c9a878" strokeWidth={12} fill="none" strokeLinecap="round" />)}
        {Array.from({length: 9}, (_, i) => <g key={i}><path d={nd(i)} stroke={I} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={nd(i)} stroke={i % 2 ? '#d8b988' : '#c9a878'} strokeWidth={10.5} fill="none" strokeLinecap="round" /></g>)}
        {[[470, 690], [1000, 672], [930, 716], [545, 726]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + 4 * wave(t, 2, i * 0.3)})`}><ellipse rx={24} ry={13} fill="#5f9a4a" stroke={I} strokeWidth={4} /><ellipse rx={10} ry={5} fill="#d9eeb0" stroke={I} strokeWidth={3} /></g>)}
        <g transform={`translate(0 ${cy - 250})`}><path d="M590 300L1260 20L1276 44L610 330Z" fill="#2c1610" stroke={I} strokeWidth={5} /><path d="M590 252L1210 -40L1226 -14L606 280Z" fill="#b53a2a" stroke={I} strokeWidth={5} /></g>
        <path d="M320 655C340 900 500 985 740 985C980 985 1140 900 1160 655C1100 740 940 768 740 768C540 768 380 740 320 655Z" fill="url(#bw)" stroke={I} strokeWidth={7} /><path d="M620 982L600 1014H880L860 982Z" fill="#6f1a18" stroke={I} strokeWidth={6} />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${480 + i * 130} ${[846, 888, 898, 888, 846][i]})`} fill="none" stroke="#e8c27a" strokeWidth={7}><path d="M-44 0A44 44 0 0 1 44 0M-26 0A26 26 0 0 1 26 0" /></g>)}
      </Svg>
    </AbsoluteFill>
  );
};
