import React from 'react';
import {f1, H, Lg, mulberry32, pol, Rg, Svg, TAU, times, useT, Vig, W, wave} from './K401CounterchangeCamels';

/** Sutera medalion mutiara (gaya Asia Tengah kuno): biri-biri jantan berpita dalam bulatan mutiara yang berputar. */
const Ram: React.FC<{c: string; d: string; g: string; t: number; ph: number}> = ({c, d, g, t, ph}) => {
  const rb = 9 * wave(t, 2, ph);
  return (
    <g>
      <path d="M-104 -8C-108 -52 -66 -66 -10 -62C24 -60 44 -76 58 -104L98 -88C104 -46 96 -4 72 18C60 28 -70 30 -84 22C-96 16 -102 8 -104 -8Z" fill={c} />
      {[[-84, -4], [-60, 6], [38, -4], [62, 4]].map(([x, k]) => <path key={x} d={`M${x - 11} 10h24l${k - 4} 44l3 44h-19l-2 -44z`} fill={c} />)}
      {[[-86, 0], [-58, 0], [36, 0], [65, 0]].map(([x], i) => <rect key={i} x={x - 10} y={96} width={22} height={9} fill={d} />)}
      <path d="M-104 -14C-128 -8 -132 22 -120 44C-108 34 -98 18 -96 2Z" fill={g} />
      <path d="M56 -100C54 -128 76 -140 98 -136C118 -134 136 -120 144 -108C146 -98 136 -92 122 -92C108 -90 102 -84 98 -76Z" fill={c} />
      <path d="M84 -132C50 -158 14 -138 16 -106C18 -80 48 -74 60 -92C68 -106 54 -118 44 -108" fill="none" stroke={g} strokeWidth={15} strokeLinecap="round" />
      <path d="M84 -132C50 -158 14 -138 16 -106C18 -80 48 -74 60 -92" fill="none" stroke={d} strokeWidth={3} strokeDasharray="3 8" />
      <circle cx={104} cy={-116} r={5} fill={d} />
      {/* pita diraja */}
      <path d="M56 -84L98 -66" stroke={g} strokeWidth={11} /><path d={`M58 -78C30 -84 0 ${f1(-90 + rb)} -34 ${f1(-84 - rb)}L-30 ${f1(-72 - rb)}C0 ${f1(-78 + rb)} 30 -70 54 -68Z`} fill={g} /><path d={`M58 -84C34 -98 8 ${f1(-106 - rb)} -24 ${f1(-108 + rb)}L-22 ${f1(-98 + rb)}C8 ${f1(-94 - rb)} 34 -86 56 -76Z`} fill={d} />
      {times(6, (i) => <g key={i} transform={`translate(${-78 + i * 24} ${-24 + (i % 2) * 20})`}><path d="M0 -9L8 0L0 9L-8 0Z" fill={g} /><circle r={2.4} fill={d} /></g>)}
      <path d="M-90 -40C-60 -52 -20 -50 20 -48" stroke={d} strokeWidth={4} strokeDasharray="2 9" strokeLinecap="round" fill="none" />
    </g>
  );
};
const RD = 236;
export const K414PearlRoundelRams: React.FC = () => {
  const t = useT(), r = mulberry32(3), N = 24;
  const C: [number, number, number][] = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) C.push([i * 520 - 60, 20 + j * 520, (i + j) % 2]);
  return (
    <Svg bg="#5d1226">
      <defs>
        <Lg id="bg" x2={1} s={[[0, '#7c1b34'], [0.5, '#5d1226'], [1, '#3f0a1a']]} /><Rg id="pl" cx={0.35} cy={0.3} r={0.75} s={[[0, '#fffdf4'], [0.55, '#f0dfb9'], [1, '#b99a63']]} />
        <pattern id="sk" width={6} height={6} patternUnits="userSpaceOnUse"><path d="M0 6L6 0" stroke="#fff" strokeOpacity={0.09} strokeWidth={1.4} /><path d="M0 1.5H6" stroke="#000" strokeOpacity={0.12} /></pattern>
        <Lg id="sh" x2={1} y2={0} s={[[0, '#ffe7b8', 0], [0.5, '#ffe7b8', 0.3], [1, '#ffe7b8', 0]]} />
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* palmet antara medalion */}
      {times(4, (j) => times(6, (i) => <g key={`${i}${j}`} transform={`translate(${i * 520 - 320} ${j * 520 - 240}) rotate(${f1(4 * wave(t, 1, (i + j) * 0.2))})`}>{times(8, (k) => <path key={k} transform={`rotate(${k * 45})`} d={k % 2 ? 'M0 -14C-16 -34 -12 -62 0 -78C12 -62 16 -34 0 -14Z' : 'M0 -20C-26 -46 -22 -92 0 -122C22 -92 26 -46 0 -20Z'} fill={k % 2 ? '#d7a94e' : '#2f7a5e'} stroke="#f2dfae" strokeWidth={3.5} />)}<circle r={17} fill="#d7a94e" stroke="#5d1226" strokeWidth={5} /></g>))}
      {C.map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={RD} fill={a ? '#1d5a49' : '#c08a32'} stroke="#f2dfae" strokeWidth={5} /><circle r={RD - 32} fill="none" stroke={a ? '#0f3a30' : '#7d1a30'} strokeWidth={42} />
          <g>{times(N, (k) => { const [px, py] = pol(RD - 32, ((k + (a ? 3 : -3) * t) / N) * TAU); return <circle key={k} cx={px.toFixed(2)} cy={py.toFixed(2)} r={17} fill="url(#pl)" />; })}</g>
          <circle r={RD - 58} fill={a ? '#f0dcae' : '#6d162c'} stroke="#f2dfae" strokeWidth={5} />
          <g transform={`translate(${a ? -8 : 8} 26) scale(${a ? 1.05 : -1.05} 1.05)`}><Ram c={a ? '#7c1b34' : '#f0dcae'} d={a ? '#f0dcae' : '#1d5a49'} g={a ? '#2f7a5e' : '#d7a94e'} t={t} ph={i * 0.17} /></g>
          <path d="M-120 140H120" stroke={a ? '#7c1b34' : '#f0dcae'} strokeWidth={6} /><path d="M-100 152H100" stroke={a ? '#2f7a5e' : '#d7a94e'} strokeWidth={6} strokeDasharray="8 10" strokeDashoffset={f1(-t * 72)} />
        </g>
      ))}
      <g><rect x={1330} width={W} height={H} fill="#4d0d1f" /><rect x={1330} width={W} height={H} fill="url(#bg)" opacity={0.6} />{[1330, 1406].map((x) => <rect key={x} x={x} width={7} height={H} fill="#f2dfae" />)}<rect x={1337} width={69} height={H} fill="#1d5a49" />{times(22, (k) => <circle key={k} cx={1371} cy={(((k + t * 4) % 22) * 52 - 40).toFixed(2)} r={18} fill="url(#pl)" />)}</g>
      <rect width={W} height={H} fill="url(#sk)" />
      <g transform={`translate(${f1(-900 + ((t * 2) % 1) * 3700)} 0) skewX(-18)`}><rect width={620} height={H} fill="url(#sh)" /></g>
      <path d={times(70, () => `M${f1(r() * W)} ${f1(r() * H)}h${f1(8 + r() * 26)}`).join('')} stroke="#2c0611" strokeOpacity={0.35} strokeWidth={1.6} />
      <Vig c="#1d0209" o={0.55} />
    </Svg>
  );
};
