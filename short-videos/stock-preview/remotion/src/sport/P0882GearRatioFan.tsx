import React from 'react';
import {TAU, useT} from '../lib';
import {arr, G, gear, lerp, mod, S, sm} from './kit1720';

/** Infografik: empat nisbah gear menunjukkan jarak roda bergolek bagi satu kayuh penuh. */
const RW: [number, number, string, number][] = [[96, 62, '#ef6f5e', 1], [104, 46, '#f2b04a', 1.55], [112, 34, '#3f8f8a', 2.2], [120, 24, '#1f3a5f', 3]];
export const P0882GearRatioFan: React.FC = () => {
  const t = useT(), q = mod(t + 0.5), go = q < 0.7 ? sm(0.03, 0.68, q) : 1 - sm(0.74, 0.97, q);
  return <S bg="#f7f0e1">
    <defs><G id="b" s={[[0, '#fbf6ea'], [1, '#efe4cc']]} /></defs><rect width={1920} height={1080} fill="url(#b)" />
    {arr(24, (i) => <path key={i} d={`M${560 + i * 56} 90V990`} stroke={i % 5 ? '#e0d3b6' : '#c9b88f'} strokeWidth={i % 5 ? 2 : 4} />)}
    {RW.map(([, rb, c, k], i) => { const y = 200 + i * 225, d = 365 * k, x = 590 + d * go, a = go * 360; return <g key={i}>
      <rect x={60} y={y - 96} width={440} height={192} rx={28} fill="#fffaf0" stroke="#e0d3b6" strokeWidth={4} />
      {/* sepasang gear dengan rantai */}
      <path d={`M${170} ${y - 74}L${400} ${y - rb * 0.72 - 3}M${170} ${y + 74}L${400} ${y + rb * 0.72 + 3}`} stroke="#4b4b52" strokeWidth={7} strokeDasharray="10 6" strokeDashoffset={-go * 16 * 29} /><g transform={`translate(170 ${y}) rotate(${a})`}><path d={gear(28, 78, 68)} fill={c} /><circle r={48} fill="#fffaf0" />{arr(4, (j) => <path key={j} d="M-8 0V-54H8V0Z" fill={c} transform={`rotate(${j * 90})`} />)}<circle r={15} fill={c} /><path d="M-8 0H8L6 84H-6Z" fill="#4b4b52" /></g><g transform={`translate(400 ${y}) rotate(${a * k})`}><path d={gear(Math.round(28 / k), rb * 0.72 + 5, rb * 0.72 - 6)} fill="#4b4b52" /><circle r={rb * 0.3} fill="#fffaf0" /></g>
      {/* jejak jarak */}
      <rect x={590} y={y + 62} width={Math.max(0, d * go)} height={30} rx={15} fill={c} /><rect x={590} y={y + 62} width={d} height={30} rx={15} fill={c} opacity={0.16} />{arr(Math.floor(k * 6), (j) => { const xx = 590 + (j + 1) * 60; return xx < 590 + d * go - 10 ? <circle key={j} cx={xx} cy={y + 77} r={5} fill="#fffaf0" /> : null; })}
      <g transform={`translate(${x} ${y - 22}) rotate(${(d * go) / 78 * (360 / TAU)})`}><circle r={82} fill="#fffaf0" opacity={0.6} /><circle r={78} fill="none" stroke="#2b2d36" strokeWidth={11} /><circle r={66} fill="none" stroke={c} strokeWidth={7} />{arr(12, (j) => <path key={j} d="M0 -12V-62" stroke="#8b8674" strokeWidth={3} transform={`rotate(${j * 30})`} />)}<path d="M0 -62V-74" stroke="#fffaf0" strokeWidth={8} /><circle r={11} fill={c} /></g>
      <path d={`M${590 + d} ${y - 96}V${y + 50}`} stroke={c} strokeWidth={5} strokeDasharray="10 10" opacity={0.7} /><path d={`M${590 + d} ${y - 98}h54l-15 19l15 19h-54z`} fill={c} opacity={lerp(0.35, 1, sm(0.9, 1, go))} /></g>; })}
  </S>;
};
