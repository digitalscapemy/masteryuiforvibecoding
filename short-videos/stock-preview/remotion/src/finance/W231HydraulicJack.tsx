import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Bank condong ditongkat jek botol: tuil dipam, bank terangkat sedikit demi sedikit lalu tergelincir semula. Gaya komik halftone. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const K = '#17130f';
const CR = 'M60 878L200 850L260 890L380 846L470 884L640 838L760 880L900 846L1060 884L1240 850L1420 884L1560 856L1700 890L1860 862';

export const W231HydraulicJack: React.FC = () => {
  const t = useT();
  const N = 5, pump = t < 0.7 ? fr(t / 0.7 * N) : 0, step = t < 0.7 ? Math.floor(t / 0.7 * N) + ss(0.5, 0.95, pump) : N * (1 - ss(0.74, 0.86, t)), up = step / N, a = 15 * (1 - up) + (t > 0.86 ? wave(t, 20) * 1.6 * (1 - ss(0.86, 0.97, t)) : 0), hn = t < 0.7 ? Math.sin(pump * Math.PI) ** 2 : 0, jx = 1090, jy = 846 - 0, topY = 846 - Math.sin(a * Math.PI / 180) * 640, L0 = topY;
  return (
    <AbsoluteFill style={{background: '#ffd23c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={11} cy={11} r={6} fill="#ff9e1b" /></pattern><pattern id="d2" width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={7} cy={7} r={3.6} fill="#17130f" /></pattern><pattern id="d3" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={8} cy={8} r={4.6} fill="#c4281a" /></pattern>
          <radialGradient id="fd"><stop offset="0" stopColor="#ffd23c" stopOpacity="1" /><stop offset="1" stopColor="#ffd23c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#ffd23c" /><rect width={W} height={H} fill="url(#d1)" />
        <g transform={`rotate(${t * 20} 700 560)`} opacity={0.9}>{seq(18).map((i) => <path key={i} transform={`rotate(${i * 20} 700 560)`} d="M700 560L640 -1100H760Z" fill="#fff1b0" opacity={0.75} />)}</g><ellipse cx={700} cy={560} rx={620} ry={520} fill="url(#fd)" />
        <path d="M0 846H1920V1080H0Z" fill="#e8482c" stroke={K} strokeWidth={9} /><path d="M0 930H1920V1080H0Z" fill="url(#d3)" /><path d={CR} stroke={K} strokeWidth={10} fill="none" strokeLinejoin="round" />{[[380, 846, 60], [760, 880, -70], [1420, 884, 50]].map(([x, y, d]) => <path key={x} d={`M${x} ${y}l${d} 60l-20 40l${d} 70`} stroke={K} strokeWidth={8} fill="none" />)}
        <g transform={`rotate(${-a} 420 846)`}>
          <g stroke={K} strokeWidth={9} strokeLinejoin="round">
            {[0, 1, 2].map((i) => <rect key={i} x={390 + i * 20} y={816 - i * 28} width={700 - i * 40} height={30} fill={i % 2 ? '#d9e4ea' : '#fff'} />)}
            <rect x={460} y={400} width={560} height={360} fill="#4a7f9e" /><rect x={460} y={400} width={560} height={360} fill="url(#d2)" opacity={0.55} stroke="none" />
            {[448, 570, 692, 814, 964].map((x) => <g key={x}><rect x={x} y={400} width={70} height={360} fill="#fff" /><rect x={x + 44} y={404} width={22} height={352} fill="url(#d2)" stroke="none" opacity={0.75} /></g>)}
            <rect x={420} y={346} width={640} height={56} fill="#fff" /><path d="M390 346L740 168L1090 346Z" fill="#e8482c" /><path d="M520 326L740 216L960 326Z" fill="#fff" /><circle cx={740} cy={284} r={30} fill="#ffd23c" />
            <path d="M700 402l-26 74l30 34l-34 90l28 40" fill="none" />
          </g>
        </g>
        <g stroke={K} strokeWidth={9} strokeLinejoin="round">
          <rect x={jx - 26 - 40} y={topY + 6} width={52} height={Math.max(10, 700 - topY + 6)} fill="#d9e4ea" /><rect x={jx - 40 - 48} y={topY - 14} width={96} height={26} fill="#17130f" />
          <path d={`M${jx - 40 - 74} 730H${jx - 40 + 74}L${jx - 40 + 84} 836H${jx - 40 - 84}Z`} fill="#2f8fc4" transform="translate(0 6)" /><rect x={jx - 160} y={828} width={250} height={26} fill="#1f6a96" /><rect x={jx - 100} y={704} width={120} height={36} fill="#7fc4e6" />
          <g transform={`rotate(${-34 + hn * 40} ${jx + 60} 780)`}><rect x={jx + 50} y={764} width={400} height={30} rx={14} fill="#ff9e1b" /><rect x={jx + 330} y={756} width={130} height={46} rx={20} fill="#17130f" /></g><circle cx={jx + 60} cy={780} r={24} fill="#fff" />
        </g>
        {hn > 0.3 && <g stroke={K} strokeWidth={8} strokeLinecap="round" opacity={hn}>{[-60, -30, 0].map((q) => <path key={q} d={`M${jx + 500 + q * 0.3} ${640 + q * 1.6}l${40} ${-16 + q * 0.4}`} />)}</g>}
        {(() => { const u = (t - 0.85) / 0.11; return u > 0 && u < 1 ? <g transform="translate(1060 860)">{seq(9).map((i) => { const b = Math.PI + (i + 0.5) / 9 * Math.PI; return <circle key={i} cx={Math.cos(b) * 200 * Math.sqrt(u)} cy={Math.sin(b) * 90 * Math.sqrt(u)} r={46 * (1 - u)} fill="#fff" stroke={K} strokeWidth={7 * (1 - u)} />; })}</g> : null; })()}
      </svg>
    </AbsoluteFill>
  );
};
