import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';
import {Svg, clamp, hold, mod} from './kit0104';
/** Pelan biru: gelas koktel berlapis dilukis, diisi dan dikosongkan. */
export const N0048CocktailPlan: React.FC = () => {
  const t = useT(), f = 1 - hold(t, 0.34, 0.5, 0.56, 0.96), dr = (o: number) => 1 - hold(t, 0.4 + o, 0.48 + o, 0.5 + o, 0.62 + o), L = '#dff1ff';
  const line = (d: string, o: number, w = 6) => <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - dr(o)} stroke={L} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
  const X = 660, lay = ['#2f8fd8', '#57b3ea', '#8fd3f7', '#c9edff'];
  return (
    <AbsoluteFill style={{background: '#0e4a8a'}}>
      <Svg>
        <defs><pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#2c6cb0" strokeWidth="1.4" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#4d8cce" strokeWidth="2.6" /></pattern><clipPath id="gl"><path d={`M${X - 250} 250L${X - 8} 560H${X + 8}L${X + 250} 250Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" /><rect x={45} y={45} width={1830} height={990} fill="none" stroke={L} strokeWidth={5} /><rect x={60} y={60} width={1800} height={960} fill="none" stroke={L} strokeWidth={2} />
        <g clipPath="url(#gl)">{lay.map((c, i) => { const y1 = 560 - i * 66, y0 = y1 - 66 * clamp(f * 4 - i); return y0 < y1 && <g key={i}><path d={`M${X - 260} ${y0}${Array.from({length: 27}, (_, k) => `L${X - 260 + k * 20} ${(y0 + 4 * Math.sin(k * 0.7 + TAU * t * 2 + i)).toFixed(1)}`).join('')}V${y1 + 4}H${X - 260}Z`} fill={c} opacity={0.6} /></g>; })}{Array.from({length: 16}, (_, i) => { const q = mod(t * 2 + i * 0.17); return <circle key={i} cx={X - 120 + ((i * 67) % 240)} cy={560 - q * 250 * f} r={5 + (i % 3) * 3} fill="none" stroke={L} strokeWidth={3} opacity={f * Math.sin(q * Math.PI)} />; })}</g>
        {line(`M${X - 250} 250L${X} 572L${X + 250} 250Z`, 0, 8)}{line(`M${X} 572V880`, 0.05, 12)}{line(`M${X - 150} 900Q${X} 850 ${X + 150} 900Z`, 0.09, 8)}{line(`M${X + 60} 470L${X + 300} 130`, 0.06, 7)}
        <g transform={`translate(${X + 190} 288) rotate(${t * 360})`}><circle r={44} fill="#0e4a8a" stroke={L} strokeWidth={7} /><circle r={33} fill="none" stroke={L} strokeWidth={3} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 0V-33" stroke={L} strokeWidth={4} transform={`rotate(${i * 45})`} />)}</g>
        <g transform={`translate(${X + 120} 392)`}>{[0, 1].map((i) => <g key={i} transform={`translate(${-i * 54} ${i * 76})`}><circle r={24} fill="#0e4a8a" stroke={L} strokeWidth={6} /><circle cx={-6} cy={-5} r={6} fill={L} /></g>)}</g>
        <g stroke={L} strokeWidth={3} fill={L}>{[[X - 250, X + 250, 180]].map(([a, b, y]) => <g key={y}><path d={`M${a} ${y}H${b}M${a} ${y - 22}V${y + 54}M${b} ${y - 22}V${y + 54}`} fill="none" /><path d={`M${a} ${y}l26 -9v18ZM${b} ${y}l-26 -9v18Z`} /></g>)}<path d={`M${X - 340} 250V900M${X - 364} 250H${X - 270}M${X - 364} 900H${X - 170}`} fill="none" /><path d={`M${X - 340} 250l-9 26h18ZM${X - 340} 900l-9 -26h18Z`} /></g>
        {lay.map((_, i) => { const y = 530 - i * 66; return <g key={i} opacity={0.25 + 0.75 * clamp(f * 4 - i)}><path d={`M${X + 20 + i * 50} ${y}L${1010} ${y - 60 + i * 4}H1130`} stroke={L} strokeWidth={3} strokeDasharray="12 9" fill="none" strokeDashoffset={-t * 210} /><rect x={1146} y={y - 84 + i * 4} width={74} height={44} fill={lay[i]} stroke={L} strokeWidth={4} /><rect x={1240} y={y - 76 + i * 4} width={120 + 50 * ((i * 3) % 4)} height={10} rx={5} fill={L} /><rect x={1240} y={y - 54 + i * 4} width={90 + 30 * ((i * 5) % 3)} height={7} rx={3} fill={L} opacity={0.5} /></g>; })}
        <g transform="translate(1560 740)"><circle r={170} fill="none" stroke={L} strokeWidth={6} /><circle r={150} fill="none" stroke={L} strokeWidth={2} /><circle r={150 * f} fill="#57b3ea" opacity={0.45} /><g transform={`rotate(${-t * 360})`}><circle cx={104} r={44} fill="none" stroke={L} strokeWidth={5} /><path d="M60 0H148M104 -44V44" stroke={L} strokeWidth={3} /></g><path d="M-200 0H200M0 -200V200" stroke={L} strokeWidth={2} strokeDasharray="26 8 6 8" /></g>
      </Svg>
    </AbsoluteFill>
  );
};
