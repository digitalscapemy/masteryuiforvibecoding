import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, gear, G, L, P2, S} from './kit1720';

/** Mandala garis emas: hab, jejari bersilang, pautan rantai, gear dan kelopak berputar berlapis. */
const GD = '#f3c766', G1 = '#fff0c0', G2 = '#b98634';
export const P0974SpokeMandala: React.FC = () => {
  const t = useT(), at = (r: number, a: number): P2 => [r * Math.cos(a), r * Math.sin(a)], s = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const ro = (k: number, e: React.ReactNode, key: string) => <g key={key} transform={`rotate(${k})`}>{e}</g>, T = t * 360;
  return <S bg="#26104a">
    <defs><G id="b" r v={[0.5, 0.5, 0.62]} s={[[0, '#6b2fa0'], [0.55, '#3d1a70'], [1, '#1b0b38']]} /></defs><rect width={1920} height={1080} fill="url(#b)" />
    {/* pantulan penjuru */}{[[0, 0], [1920, 0], [0, 1080], [1920, 1080]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.55}>{ro((i % 2 ? -T : T) / 12, <>{arr(24, (k) => <path key={k} d={`M${at(90, (k * TAU) / 24)}L${at(300, (k * TAU) / 24 + 0.3)}M${at(90, (k * TAU) / 24)}L${at(300, (k * TAU) / 24 - 0.3)}`} stroke={G2} strokeWidth={3} {...s} />)}{[90, 300, 320].map((r) => <circle key={r} r={r} stroke={GD} strokeWidth={4} {...s} />)}{arr(24, (k) => <circle key={k} cx={at(345, (k * TAU) / 24)[0]} cy={at(345, (k * TAU) / 24)[1]} r={8} fill={GD} />)}</>, 'c')}</g>)}
    <g transform="translate(960 540)">
      {ro(T / 32, <>{arr(32, (i) => <path key={i} d={`M-26 -452Q-34 -494 0 ${-522 - 6 * wave(t, 2)}Q34 -494 26 -452`} stroke={GD} strokeWidth={5} {...s} transform={`rotate(${i * 11.25})`} />)}{arr(32, (i) => <circle key={'d' + i} cx={at(490, (i * TAU) / 32 - TAU / 4)[0]} cy={at(490, (i * TAU) / 32 - TAU / 4)[1]} r={7} fill={G1} />)}<circle r={450} stroke={GD} strokeWidth={6} {...s} /></>, 'p')}
      {/* rantai */}{ro(-T / 24, arr(48, (i) => { const a = (i * TAU) / 48, b = ((i + 1) * TAU) / 48, p = at(424, a), q = at(424, b); return <g key={i}>{i % 2 ? <path d={`M${p}L${q}`} stroke={GD} strokeWidth={26} {...s} /> : null}{i % 2 ? <path d={`M${p}L${q}`} stroke="#3d1a70" strokeWidth={17} {...s} /> : <path d={`M${p}L${q}`} stroke={G2} strokeWidth={10} {...s} />}<circle cx={p[0]} cy={p[1]} r={6} fill={G1} /></g>; }), 'ch')}
      {ro(T / 40, <path d={gear(40, 400, 382, 0.5)} stroke={GD} strokeWidth={4.5} {...s} />, 'g1')}<circle r={368} stroke={G2} strokeWidth={3} {...s} />
      {/* jejari bersilang */}{ro(-T / 18, arr(36, (i) => <path key={i} d={`M${at(150, (i * TAU) / 36)}L${at(364, (i * TAU) / 36 + (i % 2 ? 0.5 : -0.5))}`} stroke={i % 2 ? GD : G1} strokeWidth={3.2} {...s} />), 's1')}{ro(-T / 18, arr(36, (i) => <circle key={i} cx={at(364, (i * TAU) / 36 + (i % 2 ? 0.5 : -0.5))[0]} cy={at(364, (i * TAU) / 36 + (i % 2 ? 0.5 : -0.5))[1]} r={6} fill={GD} />), 's2')}
      {ro(T / 12, arr(12, (i) => <g key={i} transform={`rotate(${i * 30})`}><path d={`M0 -176Q-44 -222 0 ${-286 - 8 * wave(t, 2, 0.5)}Q44 -222 0 -176Z`} fill="#5a2890" stroke={GD} strokeWidth={5} /><path d="M0 -196Q-20 -224 0 -256Q20 -224 0 -196Z" stroke={G1} strokeWidth={3} {...s} /><circle cy={-304} r={9} fill={G1} /></g>), 'pt')}
      <circle r={166} fill="#2e1258" stroke={GD} strokeWidth={7} />{ro(-T / 20, <path d={gear(20, 152, 132, 0.5)} stroke={GD} strokeWidth={5} {...s} />, 'g2')}{ro(T / 5, arr(10, (i) => <path key={i} d={L([at(52, (i * TAU) / 10), at(88, (i * TAU) / 10 + 0.22), at(118, (i * TAU) / 10), at(88, (i * TAU) / 10 - 0.22)], true)} fill={i % 2 ? '#6b2fa0' : 'none'} stroke={G1} strokeWidth={4} strokeLinejoin="round" />), 'd')}
      <circle r={42} fill={GD} /><circle r={27} fill="#2e1258" />{ro(-T / 6, arr(6, (i) => <circle key={i} cx={at(17, (i * TAU) / 6)[0]} cy={at(17, (i * TAU) / 6)[1]} r={5} fill={G1} />), 'h')}
    </g>
  </S>;
};
