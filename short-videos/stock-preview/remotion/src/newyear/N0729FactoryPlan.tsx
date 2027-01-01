import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
const pt = (a: number[][]) => a.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join('L');
const YR = [2, 0, 2, 8];
const S = {stroke: '#e6f1ff', fill: 'none', strokeLinejoin: 'round'} as const;
const SG: Record<number, number[][]> = {2: [[40, 40], [260, 40], [260, 290], [40, 290], [40, 540], [260, 540]], 0: [[40, 40], [260, 40], [260, 540], [40, 540], [40, 40]], 8: [[40, 40], [260, 40], [260, 290], [40, 290], [40, 540], [260, 540], [260, 290], [40, 290], [40, 40]]};
const on = (P: number[][], u: number) => { const l = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), T = l.reduce((a, b) => a + b, 0); let q = u * T, i = 0; while (i < l.length - 1 && q > l[i]) q -= l[i++]; const v = q / l[i]; return [P[i][0] + (P[i + 1][0] - P[i][0]) * v, P[i][1] + (P[i + 1][1] - P[i][1]) * v, Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0])]; };
/** Pelan lantai kilang dengan dewan berbentuk 2028 dan troli bergerak di dalamnya. */
export const N0729FactoryPlan: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#123a6b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#5f93d0" strokeWidth="1.2" opacity="0.5" /></pattern><pattern id="h" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V16" stroke="#8fb8ea" strokeWidth="4" opacity="0.5" /></pattern></defs>
<rect width={W} height={H} fill="#123a6b" /><rect width={W} height={H} fill="url(#g)" /><rect x={36} y={36} width={1848} height={1008} {...S} strokeWidth={5} /><rect x={50} y={50} width={1820} height={980} {...S} strokeWidth={2} />
{YR.map((d, n) => { const P = SG[d], dd = `M${pt(P)}`; return <g key={n} transform={`translate(${170 + n * 405} ${170})`}><path d={dd} stroke="#e6f1ff" strokeWidth={104} fill="none" strokeLinejoin="miter" strokeLinecap="square" /><path d={dd} stroke="#123a6b" strokeWidth={92} fill="none" strokeLinecap="square" /><path d={dd} stroke="url(#h)" strokeWidth={92} fill="none" strokeLinecap="square" /><path d={dd} stroke="#123a6b" strokeWidth={56} fill="none" strokeLinecap="square" /><path d={dd} stroke="#ffd24a" strokeWidth={4} strokeDasharray="18 14" strokeDashoffset={-t * 32 * 12} fill="none" />
  {[0, 1, 2].map((k) => { const u = d === 2 ? 1 - Math.abs(1 - 2 * md(t + k / 3 + n * 0.1)) : md(t + k / 3 + n * 0.1), q = on(P, u); return <g key={k} transform={`translate(${q[0]} ${q[1]}) rotate(${(q[2] * 180) / Math.PI})`}><rect x={-26} y={-16} width={52} height={32} rx={6} fill="#ffd24a" /><rect x={-18} y={-9} width={26} height={18} fill="#123a6b" /></g>; })}{[[150, 165], [150, 415]].slice(0, d === 0 ? 2 : 2).map(([x, y], k) => <g key={k} transform={`translate(${x} ${y})`} {...S} strokeWidth={4}>{k ? <><rect x={-44} y={-34} width={88} height={68} /><path d="M-44 -34L44 34M44 -34L-44 34" strokeWidth={2} /></> : <g transform={`rotate(${t * 360 * (n % 2 ? 1 : -1)})`}><circle r={40} /><circle r={12} /><path d="M0 -40V-12M0 12V40M-40 0H-12M12 0H40" /></g>}</g>)}</g>; })}
<g {...S} strokeWidth={3}><path d="M166 850H1740M166 832v36M1740 832v36M571 838v24M976 838v24M1381 838v24" /><path d="M90 160V770M72 160h36M72 770h36" />{[[166, 850, 0], [1740, 850, 180], [90, 160, 90], [90, 770, -90]].map(([x, y, a], i) => <path key={i} d="M0 0L24 -9V9Z" fill="#e6f1ff" transform={`translate(${x} ${y}) rotate(${a})`} />)}</g>
<g transform="translate(180 905)">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 260} 0)`}><rect width={44} height={44} fill={['url(#h)', '#ffd24a', 'none', 'none'][i]} stroke="#e6f1ff" strokeWidth={4} />{i === 3 && <circle cx={22} cy={22} r={13} {...S} strokeWidth={4} />}<rect x={62} y={8} width={120} height={10} fill="#e6f1ff" opacity={0.7} /><rect x={62} y={28} width={80} height={9} fill="#e6f1ff" opacity={0.4} /></g>)}</g><g transform="translate(1680 940)"><circle r={54} {...S} strokeWidth={4} /><g transform={`rotate(${wave(t, 1) * 20})`}><path d="M0 -72L16 0H-16Z" fill="#ffd24a" /><path d="M0 72L16 0H-16Z" {...S} strokeWidth={4} /></g></g>
      </svg>
    </AbsoluteFill>
  );
};
