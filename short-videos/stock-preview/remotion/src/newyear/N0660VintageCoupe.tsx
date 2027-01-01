import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Bahagian belakang kereta coupe klasik dengan plat timbul 2028 di jalan pesisir. */
export const N0660VintageCoupe: React.FC = () => {
  const t = useT();
  const b = wave(t, 10) * 2.4 + wave(t, 3) * 3, ro = (i: number, n: number, sp = 4) => md(i / n + t * sp);
  return (
    <AbsoluteFill style={{background: '#bfe0d4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c59a" /><stop offset="1" stopColor="#fdeed0" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3cf" /><stop offset="0.5" stopColor="#7fbfa4" /><stop offset="1" stopColor="#4f8f78" /></linearGradient><linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#a9b6bd" /><stop offset="0.55" stopColor="#5f6f78" /><stop offset="1" stopColor="#dfe7ea" /></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff0f2" /><stop offset="0.5" stopColor="#6f98a4" /><stop offset="1" stopColor="#3c5f70" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1400} cy={300} r={120} fill="#fff4cf" /><path d="M960 470H1920V620H960Z" fill="#4fa3b0" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${1300 - i * 14 + wave(t, 3, i * 0.17) * 24} ${484 + i * 13}h${200 + i * 26}`} stroke="#fff4cf" strokeWidth={4} opacity={0.7} />)}
<path d="M0 620V250Q160 210 300 330Q460 300 560 420Q720 420 800 470H960V620Z" fill="#c98a5f" /><path d="M0 620V340Q140 300 260 420Q420 390 540 480Q700 470 960 480V620Z" fill="#a96a48" />
<path d="M0 600H1920V1080H0Z" fill="#d9b882" /><path d="M900 470H1010L1700 1080H200Z" fill="#6a6f78" /><path d="M900 470L200 1080H150L890 470ZM1010 470L1700 1080H1750L1020 470Z" fill="#fdf3dc" />
{Array.from({length: 8}, (_, i) => { const u = ro(i, 8) ** 2.6, y = 470 + u * 610, w = 3 + u * 34, h = u * 90; return <path key={i} d={`M${955 - w / 2} ${y}h${w}l${w * 0.2} ${h}h${-w * 1.4}z`} fill="#ffd166" />; })}
{Array.from({length: 7}, (_, i) => { const u = ro(i, 7, 3) ** 2.6, y = 470 + u * 560, x = 1030 + u * 860, s = 0.06 + u * 1.5; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-14} y={-130} width={28} height={130} fill="#fdf3dc" /><rect x={-14} y={-118} width={28} height={30} fill="#e0574a" /></g>; })}
{Array.from({length: 5}, (_, i) => { const u = ro(i, 5, 2) ** 2.6, y = 470 + u * 620, x = 870 - u * 1150, s = 0.05 + u * 1.3; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-10 0Q-30 -240 20 -430" stroke="#7a4f35" strokeWidth={34} fill="none" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} transform={`translate(20 -430) rotate(${k * 60 + 10})`} d="M0 0Q110 -70 220 30Q110 -10 0 0Z" fill={k % 2 ? '#4f8f5a' : '#3c7a4c'} />)}</g>; })}
<g transform={`translate(960 ${b})`}><ellipse cy={985} rx={560} ry={36} fill="#2c3038" opacity={0.6} /><path d="M-430 900H-300V980Q-300 1000 -330 1000H-400Q-430 1000 -430 980ZM430 900H300V980Q300 1000 330 1000H400Q430 1000 430 980Z" fill="#23262c" />
  <path d="M-290 520C-260 390 -200 350 0 350C200 350 260 390 290 520Z" fill="url(#c)" /><path d="M-244 510C-220 410 -170 384 0 384C170 384 220 410 244 510Z" fill="url(#gl)" /><path d="M-150 392L-210 506M-80 386L-130 508" stroke="#fff" strokeWidth={14} opacity={0.35} />
  <path d="M-500 760C-510 600 -440 520 -290 510Q0 480 290 510C440 520 510 600 500 760L480 900Q0 930 -480 900Z" fill="url(#c)" /><path d="M-330 560Q0 520 330 560L350 700Q0 720 -350 700Z" fill="#fff" opacity={0.14} /><path d="M-340 556Q0 516 340 556" stroke="#3c7a66" strokeWidth={6} fill="none" /><path d="M-340 556L-360 720M340 556L360 720" stroke="#3c7a66" strokeWidth={5} />
  {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 425} 670)`}><ellipse rx={50} ry={66} fill="url(#m)" /><ellipse rx={36} ry={50} fill="#c92f2a" /><ellipse cx={-8} cy={-16} rx={16} ry={20} fill="#ff9a7a" opacity={0.6 + 0.3 * wave(t, 3)} /><ellipse cy={50} rx={20} ry={13} fill="#ffb13c" /></g>)}
  <rect x={-262} y={592} width={524} height={214} rx={22} fill="#3c7a66" opacity={0.5} transform="translate(6 10)" /><rect x={-262} y={592} width={524} height={214} rx={22} fill="url(#m)" /><rect x={-246} y={608} width={492} height={182} rx={14} fill="#1f4f6e" /><rect x={-234} y={620} width={468} height={158} rx={10} fill="none" stroke="#ffd166" strokeWidth={6} />{YR.map((d, n) => <g key={n} transform={`translate(${-204 + n * 109} 640) scale(0.82 0.74)`}><path d={BF[d]} fillRule="evenodd" fill="#123247" transform="translate(5 7)" /><path d={BF[d]} fillRule="evenodd" fill="#ffd166" /><path d={BF[d]} fillRule="evenodd" fill="#fff3c8" opacity={0.5} transform="translate(-2 -3) scale(0.99)" /></g>)}{[[-232, 622], [232, 622], [-232, 776], [232, 776]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#dfe7ea" />)}
  <rect x={-500} y={836} width={1000} height={58} rx={28} fill="url(#m)" />{[-300, 300].map((x) => <rect key={x} x={x - 22} y={816} width={44} height={98} rx={14} fill="url(#m)" />)}<ellipse cx={-190} cy={934} rx={30} ry={16} fill="#8f9aa0" /><ellipse cx={-190} cy={934} rx={19} ry={9} fill="#1c1e22" />{[0, 1, 2, 3].map((i) => { const u = md(t * 6 + i / 4); return <circle key={i} cx={-200 - u * 90} cy={946 + u * 24} r={10 + u * 40} fill="#fff" opacity={0.4 * (1 - u)} />; })}</g>
      </svg>
    </AbsoluteFill>
  );
};
