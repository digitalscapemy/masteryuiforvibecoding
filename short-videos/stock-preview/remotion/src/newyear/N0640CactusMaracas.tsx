import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const Mar = ({r, c}: any) => <g transform={`rotate(${r})`}><path d="M0 0V-74" stroke="#1c6f78" strokeWidth={17} strokeLinecap="round" /><ellipse cy={-126} rx={46} ry={58} fill={c} /><path d="M-46 -132Q0 -108 46 -132M-42 -106Q0 -82 42 -106" stroke="#ffe8c8" strokeWidth={9} fill="none" /><ellipse cy={-126} rx={46} ry={58} fill="url(#k)" opacity={0.3} /></g>;
/** Kaktus bercermin mata hitam menggoncang maracas ketika fajar gurun, cetakan riso. */
export const N0640CactusMaracas: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#ffe8c8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx={8} cy={8} r={4} fill="#ff6f3c" /></pattern><pattern id="k" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-15)"><circle cx={6} cy={6} r={3.6} fill="#1c6f78" /></pattern></defs>
<rect width={W} height={H} fill="#ffe8c8" /><g transform={`rotate(${t * 30} 960 690)`}>{Array.from({length: 24}, (_, i) => <path key={i} d="M960 690L860 -700H1060Z" fill={i % 2 ? '#ffb27a' : 'none'} opacity={0.55} transform={`rotate(${i * 15} 960 690)`} />)}</g>
<circle cx={960} cy={690} r={330} fill="#ff6f3c" /><circle cx={972} cy={700} r={330} fill="url(#k)" opacity={0.18} />
<path d="M0 700L200 560H420L520 700L700 640L900 720H1180L1300 580H1560L1660 700L1920 620V900H0Z" fill="#ff6f3c" opacity={0.7} /><path d="M0 700L200 560H420L520 700L700 640L900 720H1180L1300 580H1560L1660 700L1920 620V900H0Z" fill="url(#k)" opacity={0.5} transform="translate(8 8)" />
<path d="M0 840Q500 780 1000 830T1920 810V1080H0Z" fill="#f7a04b" /><path d="M0 900Q600 850 1200 900T1920 880V1080H0Z" fill="url(#h)" opacity={0.55} /><path d="M0 980Q600 940 1200 980T1920 960V1080H0Z" fill="#1c6f78" />
{[[430, 930, 1, 0], [960, 960, 1.25, 0.25], [1490, 930, 1, 0.5]].map(([x, y, s, p], n) => { const sw = wave(t, 8, p) * 3.5, b = Math.abs(wave(t, 8, p)) * 10, sh = wave(t, 16, p) * 24, c = '#3aa08c'; return <g key={n} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cy={6} rx={170} ry={20} fill="#1c6f78" opacity={0.55} /><g transform={`translate(0 ${-b}) rotate(${sw})`}>
  <path d="M-70 -170H-150Q-176 -170 -176 -200V-290M70 -210H150Q178 -210 178 -240V-320" stroke={c} strokeWidth={64} strokeLinecap="round" strokeLinejoin="round" fill="none" /><g transform="translate(-176 -310)"><Mar r={-16 + sh} c="#ff6f3c" /></g><g transform="translate(178 -340)"><Mar r={16 - sh} c="#ffc24a" /></g>
  <path d="M-92 4V-360C-92 -480 92 -480 92 -360V4Z" fill={c} /><path d="M-92 4V-360C-92 -480 92 -480 92 -360V4Z" fill="url(#k)" opacity={0.28} transform="translate(7 6)" />{[-56, -20, 20, 56].map((q) => <path key={q} d={`M${q} -6V-${400 - Math.abs(q)}`} stroke="#1c6f78" strokeWidth={5} strokeDasharray="14 16" />)}
  <g transform="translate(0 -300)"><path d="M-84 -26H84V-10Q80 40 40 40Q6 40 2 -4H-2Q-6 40 -40 40Q-80 40 -84 -10Z" fill="#22303a" /><path d="M-66 -12L-36 22M-48 -14L-26 12M20 -12L50 22M38 -14L60 12" stroke="#ffe8c8" strokeWidth={6} opacity={0.75} /><path d={`M-34 76q34 ${30 + b * 1.5} 68 0z`} fill="#22303a" /></g>
  {[-40, 0, 40].map((q, i) => <g key={q} transform={`translate(${q} ${-452 + Math.abs(q) * 0.25}) rotate(${q * 0.8})`}>{[-36, 0, 36].map((a) => <ellipse key={a} cy={-16} rx={10} ry={23} fill={i === 1 ? '#ffc24a' : '#ff6f3c'} transform={`rotate(${a})`} />)}</g>)}</g></g>; })}
{Array.from({length: 24}, (_, i) => { const v = md(t * 8 + i * 0.21), n = i % 6, x = [254, 608, 740, 1182, 1314, 1668][n]; return <path key={i} d={`M${x + Math.cos(i * 1.7) * (60 + v * 90)} ${(n === 2 || n === 3 ? 420 : 490) + Math.sin(i * 1.7) * (60 + v * 90)}l${Math.cos(i * 1.7) * 22} ${Math.sin(i * 1.7) * 22}`} stroke="#22303a" strokeWidth={6} strokeLinecap="round" opacity={1 - v} />; })}
      </svg>
    </AbsoluteFill>
  );
};
