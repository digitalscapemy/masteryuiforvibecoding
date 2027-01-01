import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];
const SU = [['#f2b134', '#d98f16'], ['#1f8a8a', '#146a6c'], ['#e8604c', '#c2432f'], ['#5a6bc4', '#4050a4']];
/** Empat beg pakaian bertanda 2028 berputar di tali bagasi lapangan terbang. */
export const N0655SuitcaseBelt: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#cfe6e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<rect width={W} height={H} fill="#dcefec" /><rect width={W} height={560} fill="#bfe0ea" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={i * 400 - 14} y={0} width={28} height={600} fill="#eef8f6" />)}<rect y={90} width={W} height={16} fill="#eef8f6" />
{[0, 1].map((i) => <g key={i} transform={`translate(${md(i * 1300 + t * 2600, 2600) - 400} ${200 + i * 90}) scale(${0.7 + i * 0.3}) rotate(-8)`}><path d="M0 0C60 -24 260 -26 340 -6C360 4 350 18 330 20L60 24C20 22 4 14 0 0Z" fill="#fff" /><path d="M0 0L-26 -60H10L60 -10ZM140 10L60 96H104L220 12Z" fill="#8fb8cc" /><path d="M60 -8H300" stroke="#1f8a8a" strokeWidth={7} strokeDasharray="10 9" /></g>)}
<path d="M0 560H1920V620H0Z" fill="#f7fbfa" /><rect y={610} width={W} height={470} fill="#b9d2ce" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M960 610L${i * 260 - 990} 1080`} stroke="#a5c2bd" strokeWidth={4} />)}
<g transform="translate(960 80)"><rect x={-330} y={0} width={660} height={120} rx={14} fill="#23404a" /><path d="M-300 40h90M-300 76h150" stroke="#ffd166" strokeWidth={14} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={40 + i * 54} cy={60} r={15} fill={md(t * 5) * 5 > i && md(t * 5) * 5 < i + 1.01 ? '#ffd166' : '#3c606b'} />)}<path d="M-250 0V-90M250 0V-90" stroke="#23404a" strokeWidth={14} /></g>
<path d="M0 800H1920V960H0Z" fill="#3a4a52" /><path d="M0 800H1920V818H0Z" fill="#5b6d76" />{Array.from({length: 26}, (_, i) => { const x = md(i * 110 - t * 2860, 2860) - 200; return <path key={i} d={`M${x} 818q40 66 0 132h12q40 -66 0 -132z`} fill="#26343b" />; })}<rect y={950} width={W} height={46} fill="#f2b134" />{Array.from({length: 34}, (_, i) => <path key={i} d={`M${i * 62 - 40} 950h30l-30 46h-30z`} fill="#26343b" />)}<rect y={996} width={W} height={90} fill="#8aa6a4" />
{YR.map((d, n) => { const x = md(n * 430 + 290 - t * 2860 + 200, 2860) - 200, jig = Math.abs(wave(t, 24, n * 0.3)) * 4, [c, e] = SU[n]; return <g key={n} transform={`translate(${x} ${900 - jig}) rotate(${wave(t, 12, n * 0.3) * 0.8})`}><ellipse cy={4} rx={190} ry={14} fill="#121c20" opacity={0.55} /><path d="M-70 -420V-500H70V-420" stroke="#4a5b63" strokeWidth={20} fill="none" strokeLinejoin="round" /><rect x={-84} y={-512} width={168} height={28} rx={14} fill="#23343b" /><rect x={-172} y={-430} width={344} height={424} rx={38} fill={c} /><path d="M118 -430h16q38 0 38 38v348q0 38 -38 38h-16q30 0 30 -38v-348q0 -38 -30 -38z" fill={e} />{[-120, -78, 78, 112].map((q) => <rect key={q} x={q} y={-410} width={11} height={384} rx={5} fill={e} opacity={0.65} />)}<rect x={-96} y={-350} width={192} height={264} rx={20} fill="#fff8ea" /><g transform="translate(-60 -318) scale(1.2 1.24)"><path d={BF[d]} fillRule="evenodd" fill={c} /></g>
  {[-150, 124].map((q) => <rect key={q} x={q} y={-16} width={30} height={24} rx={8} fill="#23343b" />)}<g transform={`translate(78 -496) rotate(${14 + wave(t, 6, n * 0.25) * 14})`}><path d="M0 0V40" stroke="#23343b" strokeWidth={5} /><path d="M-24 40H24V116H-24Z" fill={SU[(n + 1) % 4][0]} /><path d="M-12 66h24M-12 84h16" stroke="#fff" strokeWidth={7} /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
