import React from 'react';
import {TAU, useT, wave} from '../lib';
import {arr, C, G, gear, mod, P2, rnd, S} from './kit1720';

/** Pingat gangsa berbentuk gear berpusing pada paksi reben, latar baldu merah. */
export const P0902GearMedal: React.FC = () => {
  const t = useT(), a = t * TAU * 2, k = Math.cos(a), ak = Math.max(0.05, Math.abs(k)), sw = 4 * wave(t, 1), fr = k >= 0, CX = 1200, CY = 690, glint = mod(a / TAU + 0.5);
  const face = (rot: number) => <><path d={gear(24, 232, 206, 0.5)} fill="url(#br)" stroke="#4b2710" strokeWidth={4} /><circle r={184} fill="url(#in)" stroke="#f6cf9a" strokeWidth={5} /><circle r={170} fill="none" stroke="#5e3316" strokeWidth={4} strokeDasharray="6 9" />{fr ? <g transform={`rotate(${rot})`}>{arr(16, (i) => <path key={i} d="M0 -26V-112" stroke="#f6cf9a" strokeWidth={5} transform={`rotate(${i * 22.5})`} />)}<circle r={122} fill="none" stroke="url(#br)" strokeWidth={17} /><circle r={130} fill="none" stroke="#5e3316" strokeWidth={3} /><circle r={27} fill="url(#br)" stroke="#5e3316" strokeWidth={4} /></g> : <path d={C(arr(10, (i) => { const q = (i / 10) * TAU - Math.PI / 2, r = i % 2 ? 62 : 128; return [r * Math.cos(q), r * Math.sin(q)] as P2; }), true)} fill="url(#br)" stroke="#5e3316" strokeWidth={4} />}</>;
  const rb = (x0: number, x1: number, c: string, d: string, ph: number) => { const p = (o: number): P2[] => arr(8, (i) => { const q = i / 7; return [x0 + (x1 - x0) * q + o + 9 * wave(t, 1, ph + q * 0.3) * q * (1 - q) * 4, -40 + 470 * q] as P2; }); return <g><path d={C(p(-56)) + 'L' + p(56).reverse().map((v) => v.join(' ')).join('L') + 'Z'} fill={c} /><path d={C(p(-16)) + 'L' + p(16).reverse().map((v) => v.join(' ')).join('L') + 'Z'} fill="#fff3dd" /><path d={C(p(-48))} stroke={d} strokeWidth={6} fill="none" /><path d={C(p(48))} stroke={d} strokeWidth={6} fill="none" /></g>; };
  return <S bg="#5a0f1c">
    <defs><G id="b" r s={[[0, '#96202f'], [0.6, '#5f1020'], [1, '#2b0610']]} v={[0.62, 0.5, 0.75]} /><G id="br" s={[[0, '#ffe3b5'], [0.35, '#d08a4a'], [0.65, '#7d4320'], [1, '#e0a268']]} v={[0, 0, 1, 1]} /><G id="in" s={[[0, '#b06c38'], [0.5, '#8a4f26'], [1, '#c98a52']]} v={[0, 0, 1, 1]} /><G id="sh" r s={[[0, '#16020766'], [1, '#16020700']]} /><G id="gl" r s={[[0, '#fff7e2'], [0.2, '#ffe9bd', 0.7], [1, '#ffe9bd', 0]]} /></defs>
    <rect width={1920} height={1080} fill="url(#b)" />{arr(9, (i) => <path key={i} d={C(arr(7, (j) => [i * 250 - 120 + 70 * Math.sin(j * 0.9 + i) + 16 * wave(t, 1, i * 0.13), j * 200 - 60] as P2))} stroke={i % 2 ? '#2b0610' : '#b53245'} strokeWidth={i % 2 ? 90 : 46} fill="none" opacity={0.2} />)}{rnd(4, 300, (r, i) => <path key={i} d={`M${r() * 1920} ${r() * 1080}l3 -7`} stroke="#ff9aa8" strokeWidth={1.3} opacity={0.14} />)}
    <g transform={`rotate(${sw} 1200 -200)`}><ellipse cx={CX + 60} cy={CY + 50} rx={270 * ak + 40} ry={270} fill="url(#sh)" />
      {rb(CX - 250, CX, '#a5232f', '#6d131d', 0)}{rb(CX + 250, CX, '#c8323f', '#86202b', 0.4)}<path d={`M${CX - 60} 402H${CX + 60}L${CX + 34} 452H${CX - 34}Z`} fill="#86202b" />
      <circle cx={CX} cy={442} r={26} fill="none" stroke="url(#br)" strokeWidth={11} />
      <g transform={`translate(${CX + (k > 0 ? 1 : -1) * 15 * Math.sin(a)} ${CY}) scale(${ak} 1)`}><path d={gear(24, 232, 206, 0.5)} fill="#4b2710" /></g><g transform={`translate(${CX} ${CY}) scale(${ak} 1)`}>{face(t * 360)}<path d="M-150 -110A186 186 0 0 1 30 -184" stroke="#fff3dd" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.7} /></g>
      <rect x={CX - 210 * ak + glint * 420 * ak - 70 * ak} y={CY - 230} width={70 * ak} height={460} fill="#fff3dd" opacity={0.16} /></g>
    {[[CX - 150, CY - 170, 0.1], [CX + 170, CY + 90, 0.55]].map(([x, y, p], i) => { const o = Math.max(0, wave(t, 2, p)) ** 4; return <g key={i} transform={`translate(${x} ${y}) scale(${o})`}><circle r={80} fill="url(#gl)" /><path d="M0 -90Q4 -4 90 0Q4 4 0 90Q-4 4 -90 0Q-4 -4 0 -90Z" fill="#fff" /></g>; })}
  </S>;
};
