// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** dewan data dalam tingkap kaca warna | cahaya matahari bergerak merentas kaca | dinding | depan | kaca warna | biru, hijau, jingga | tepi */
export const U0594RosetteCampus: React.FC = () => {
  const t = useT();
  const X = 1260, Y = 540, lg = (ph) => 0.8 + 0.2 * Math.cos(TAU * (t - ph)), lg2 = (ph) => 0.82 + 0.18 * Math.cos(TAU * (t * 2 - ph)), ld = '#0b0d16', q = (r, a) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`, N = 8, pn = (d, c, o, k, w = 9) => <g key={k}><path d={d} fill="#0e1426" /><path d={d} fill={c} opacity={o} /><path d={d} fill="url(#gl)" opacity={0.3 * o} /><path d={d} fill="none" stroke={ld} strokeWidth={w} strokeLinejoin="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#10131f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.66" cy="0.5" r="0.7" c="#2c3350,#191d30,#0d101b" /><pattern id="gl" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><path d="M6 10q10 -8 20 0M26 32q8 -6 16 0M4 36q6 5 12 0" stroke="#fff" strokeWidth="3.4" fill="none" strokeLinecap="round" /></pattern><RG id="ha" c="#8fc4ff66,#8fc4ff22,#8fc4ff00" /></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={X} cy={Y} r={700} fill="url(#ha)" />
        <g transform={`translate(${X} ${Y})`}><circle r={505} fill="#3a3f52" /><circle r={496} fill={ld} />{A(32, (i) => { const a = i * TAU / 32, b = a + TAU / 32; return pn(`M${q(424, a)}L${q(484, a)}A484 484 0 0 1 ${q(484, b)}L${q(424, b)}A424 424 0 0 0 ${q(424, a)}Z`, ['#2f7fd6', '#f2902f', '#3fae6a', '#57b8e8'][i % 4], lg(i / 32), `o${i}`, 7); })}
        {A(N, (i) => { const a = i * TAU / N, o = lg(i / N), h = TAU / N / 2; return <g key={i}>{pn(`M${q(150, a - h)}L${q(418, a - h)}A418 418 0 0 1 ${q(418, a + h)}L${q(150, a + h)}A150 150 0 0 0 ${q(150, a - h)}Z`, i % 2 ? '#2a6fc9' : '#2b9478', o, 'b', 11)}<g transform={`rotate(${i * 45 + 90})`}><g>{i % 2 ? <g>{pn('M-58 -384H58V-206H-58Z', '#12315c', o, 'r')}{[0, 1, 2, 3, 4].map((j) => <g key={j}>{pn(`M-48 ${-374 + j * 33}H18V${-349 + j * 33}H-48Z`, '#57b8e8', lg2(i * 0.12 + j * 0.14), 'x', 6)}{pn(`M18 ${-374 + j * 33}H48V${-349 + j * 33}H18Z`, j % 2 ? '#ffc23a' : '#f2902f', lg2(i * 0.12 + j * 0.2 + 0.4), 'y', 6)}</g>)}</g> : <g>{pn('M0 -398C74 -350 84 -262 0 -190C-84 -262 -74 -350 0 -398Z', '#4fd07c', o, 'l')}{pn('M0 -398C74 -350 84 -262 0 -190Z', '#b6f07a', lg(i / N + 0.06), 'm')}<path d="M0 -340L44 -320M0 -300L54 -276M0 -260L40 -240M0 -340L-44 -320M0 -300L-54 -276M0 -260L-40 -240" stroke={ld} strokeWidth={6} /></g>}</g></g></g>; })}
        {pn(`M${q(150, 0)}A150 150 0 1 1 ${q(150, Math.PI)}A150 150 0 1 1 ${q(150, 0)}Z`, '#f2902f', lg2(0), 'c', 14)}{A(12, (i) => { const a = i * TAU / 12, b = a + TAU / 12; return pn(`M${q(96, a)}L${q(145, a)}A145 145 0 0 1 ${q(145, b)}L${q(96, b)}Z`, i % 2 ? '#ffc23a' : '#f2902f', lg2(i / 12), `s${i}`, 7); })}{pn(`M${q(98, 0)}A98 98 0 1 1 ${q(98, Math.PI)}A98 98 0 1 1 ${q(98, 0)}Z`, '#1d4f8f', lg(0.3), 'd', 10)}{pn('M-52 32a28 28 0 0 1 4 -56a42 42 0 0 1 78 -10a32 32 0 0 1 20 66Z', '#eaf6ff', lg2(0.3), 'e', 9)}</g>
      </svg>
    </AbsoluteFill>
  );
};
