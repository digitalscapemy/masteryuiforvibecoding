// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** troli membawa pelayan di lorong | roda berputar, pintu lalu | lorong | sisi | flat vektor | teal, jingga | atas */
export const U0512ServerTrolley: React.FC = () => {
  const t = useT();
  const P = 960, wx = (i, sp) => ((i - fr(t * sp)) * P), ro = -360 * 0, jig = 3 * wave(t, 12), L = P * 3;
  return (
    <AbsoluteFill style={{background: '#1f6f73'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="wl" c="#2a8287,#1b6165" /></defs><rect width={W} height={H} fill="url(#wl)" />
        <rect y={0} width={W} height={130} fill="#164f53" />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${wx(i, 3)} 0)`}><rect x={120} y={92} width={420} height={26} rx={13} fill="#d8fff4" /><path d="M120 118H540L640 860H20Z" fill="#d8fff4" opacity={0.07} />
          <rect x={130} y={330} width={270} height={530} fill="#134347" /><rect x={146} y={346} width={238} height={514} fill="#3fa3a2" /><rect x={186} y={400} width={158} height={150} rx={14} fill="#bdf0e6" /><path d="M186 530L300 400H340L200 550Z" fill="#fff" opacity={0.5} /><rect x={350} y={610} width={18} height={70} rx={9} fill="#ffb03d" /><circle cx={265} cy={298} r={11} fill={wave(t, 4, i * 0.3) > 0 ? '#7dffb0' : '#ffb03d'} />
          <rect x={520} y={250} width={330} height={610} rx={10} fill="#12383d" />{A(9, (j) => <g key={j}><rect x={540} y={274 + j * 64} width={290} height={50} rx={6} fill="#1d5056" />{[0, 1, 2, 3].map((q) => <circle key={q} cx={760 + q * 16} cy={299 + j * 64} r={5} fill={['#7dffb0', '#6fd6f2', '#ffb03d', '#7dffb0'][q]} opacity={wave(t, 5 + ((i * 0 + j + q) % 5), j * 0.23 + q * 0.4) > -0.3 ? 1 : 0.2} />)}<rect x={556} y={294 + j * 64} width={110} height={10} rx={5} fill="#2f6f74" /></g>)}</g>)}
        <rect y={860} width={W} height={220} fill="#d9e6df" /><rect y={860} width={W} height={18} fill="#b4c9c0" />{A(9, (i) => <path key={i} d={`M${(i - fr(t * 12)) * 240 + 40} 878L${(i - fr(t * 12)) * 240 - 60} 1080`} stroke="#bccfc6" strokeWidth={6} />)}
        <ellipse cx={980} cy={1000} rx={430} ry={22} fill="#8ea89d" opacity={0.6} />
        <g transform={`translate(0 ${jig})`}><path d="M1330 920V520Q1330 480 1370 476H1420" stroke="#ffb03d" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M1408 476H1440" stroke="#333f4a" strokeWidth={34} strokeLinecap="round" /><rect x={620} y={884} width={730} height={40} rx={14} fill="#ff8a2d" /><rect x={620} y={884} width={730} height={14} rx={7} fill="#ffb066" />
          {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${670 + [0, 8, -6, 4][i] + jig * (i * 0.25)} ${792 - i * 96})`}><rect width={600} height={90} rx={12} fill={['#39475a', '#45556b', '#39475a', '#45556b'][i]} /><rect width={600} height={12} rx={6} fill="#6a7c96" />{A(4, (j) => <rect key={j} x={24 + j * 78} y={26} width={66} height={44} rx={6} fill="#26313f" />)}{A(4, (j) => <rect key={j} x={34 + j * 78} y={34} width={30} height={6} rx={3} fill="#6a7c96" />)}<rect x={352} y={34} width={110} height={10} rx={5} fill="#6a7c96" /><rect x={352} y={54} width={70} height={8} rx={4} fill="#55657c" /><circle cx={560} cy={48} r={10} fill="#26313f" /></g>)}<path d={`M700 ${504 - 4}V884M1240 ${504 - 4}V884M690 500H1262`} stroke="#ffd23d" strokeWidth={15} fill="none" strokeLinejoin="round" /></g>
        {[720, 1250].map((x) => <g key={x}><path d={`M${x - 26} 922H${x + 26}L${x + 10} 960H${x - 10}Z`} fill="#26313f" /><circle cx={x} cy={958} r={42} fill="#26313f" /><circle cx={x} cy={958} r={25} fill="#aebccb" /><path d={`M${x} 937V979M${x - 21} 958H${x + 21}`} stroke="#5a697b" strokeWidth={7} transform={`rotate(${360 * 11 * t} ${x} 958)`} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
