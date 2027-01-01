import React from 'react';
import {TAU, useT} from '../lib';
import {ez, fr, LG, lerp, RG, Svg} from './N0401Kit';

/** Muka jam guilloche: roset 48 bulatan sipi (moire), jarum minit mengejar jarum jam dan bertemu di dua belas, kemudian teruskan satu pusingan; kilau berputar. */
const RO = Array.from({length: 48}, (_, i) => { const a = (i / 48) * TAU; return [300 * Math.cos(a), 300 * Math.sin(a)]; });
const WV = Array.from({length: 26}, (_, k) => { let d = ''; const R = 330 + k * 9.5; for (let i = 0; i <= 180; i++) { const a = (i / 180) * TAU, q = R + 8 * Math.sin(a * 36 + k * 0.52); d += `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`; } return d + 'Z'; });
export const N0463GuillocheDial: React.FC = () => {
  const t = fr(useT() + 0.45), m = lerp(-132, 0, ez(t, 0, 0.42)) + lerp(0, 228, ez(t, 0.6, 1)), hr = lerp(-11, 0, ez(t, 0, 0.42)) + lerp(0, -11, ez(t, 0.6, 1)), hit = Math.exp(-(((t - 0.45) / 0.05) ** 2)), CX = 960, CY = 800;
  const lance = (l: number, w: number, a: number, c: string, d: string) => <g transform={`rotate(${a})`}><path d={`M${-w * 0.35} 90L${-w} ${-l * 0.3}L0 ${-l}L0 90Z`} fill={c} /><path d={`M${w * 0.35} 90L${w} ${-l * 0.3}L0 ${-l}L0 90Z`} fill={d} /></g>;
  return (
    <Svg bg="#10204a">
      <defs><RG i="bg" s={['#2f5bd0', '#173a94@0.45', '#0a1a4a@0.85', '#060f2e']} c={[960, 800, 1150]} u /><LG i="sv" s={['#ffffff', '#b9c6da@0.5', '#7386a6']} v={[0, 0, 1, 1]} /><RG i="sh" s={['#ffffff/0.9', '#bcd2ff/0.35@0.4', '#bcd2ff/0']} /><LG i="sw" s={['#ffffff/0', '#dfe9ff/0.38@0.5', '#ffffff/0']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />
      <g transform={`translate(${CX} ${CY})`}>
        {RO.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={300} fill="none" stroke="#9fbcff" strokeWidth={1.8} opacity={0.5} />)}<circle r={606} fill="none" stroke="url(#sv)" strokeWidth={9} /><circle r={616} fill="#0c1d52" opacity={0.001} />
        <g transform="translate(0 0)">{WV.map((d, i) => <path key={i} d={d} transform="scale(1.9)" fill="none" stroke="#b9ceff" strokeWidth={0.9} opacity={0.5} />)}</g>
        {[0, 90, 180, 270].map((a) => <path key={a} d="M0 0L-120 -1200H120Z" fill="url(#sw)" transform={`rotate(${a + 90 * t})`} />)}
        <circle r={740} fill="none" stroke="#0c1d52" strokeWidth={130} opacity={0.92} /><circle r={806} fill="none" stroke="url(#sv)" strokeWidth={6} /><circle r={674} fill="none" stroke="url(#sv)" strokeWidth={6} />
        {Array.from({length: 60}, (_, i) => i % 5 ? <circle key={i} cy={-740} r={5} fill="#dbe6ff" transform={`rotate(${i * 6})`} /> : <g key={i} transform={`rotate(${i * 6})`}><path d={i ? 'M-13 -790L0 -800L13 -790V-690L0 -680L-13 -690Z' : 'M-44 -796L0 -806L44 -796L0 -672Z'} fill="url(#sv)" /><path d={i ? 'M0 -800L13 -790V-690L0 -680Z' : 'M0 -806L44 -796L0 -672Z'} fill="#5f7396" opacity={0.7} /></g>)}
        <g transform="translate(14 20)" opacity={0.35}>{lance(420, 26, hr, '#020824', '#020824')}{lance(640, 19, m, '#020824', '#020824')}</g>
        {lance(420, 26, hr, '#ffffff', '#8fa3c4')}{lance(640, 19, m, '#ffffff', '#9fb2d0')}
        <circle r={36} fill="url(#sv)" /><circle r={17} fill="#1c3f94" />
        <g transform="translate(0 -740)"><circle r={300} fill="url(#sh)" opacity={hit} /><path d="M0 -190L12 -12L190 0L12 12L0 190L-12 12L-190 0L-12 -12Z" fill="#fff" opacity={hit} transform={`scale(${0.6 + 0.6 * hit})`} /></g></g>
    </Svg>
  );
};
