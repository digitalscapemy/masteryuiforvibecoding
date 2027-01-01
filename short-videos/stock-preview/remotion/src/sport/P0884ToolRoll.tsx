import React from 'react';
import {useT, wave} from '../lib';
import {arr, C, G, lerp, mod, P2, rnd, S, sh, win} from './kit1720';

/** Gulungan alat kanvas membuka perlahan menampakkan sepana, pemutar skru dan tuil tayar. */
const CV = '#a98a5c', T: [string, number][] = [['hex', 380], ['hex', 330], ['lever', 400], ['drv', 420], ['ring', 440], ['ring', 380], ['drv', 360], ['patch', 190], ['lever', 400], ['hex', 300]];
export const P0884ToolRoll: React.FC = () => {
  const t = mod(useT() + 0.5), op = win(t, 0.04, 0.42, 0.62, 0.96), X0 = 250, X1 = 1700, x = lerp(430, X1, op), rr = lerp(108, 30, op);
  const tool = (k: string, l: number, i: number) => { const gl = Math.max(0, 1 - Math.abs(mod(t * 2 - i * 0.05) - 0.5) * 8); return <g><g fill="none" stroke="#3b2d16" strokeWidth={24} opacity={0.25} transform="translate(9 9)"><path d={`M0 0V${-l}`} strokeLinecap="round" /></g>
    {k === 'hex' && <><path d={`M0 90V${-l + 30}Q0 ${-l} 30 ${-l}H74`} stroke="#5c666f" strokeWidth={19} fill="none" strokeLinecap="round" /><path d={`M-3 90V${-l + 30}Q0 ${-l} 30 ${-l - 2}H74`} stroke="#d4dbe0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * gl} /></>}
    {k === 'lever' && <><path d={`M-20 90L-16 ${-l + 60}Q-14 ${-l} 10 ${-l}Q26 ${-l + 6} 18 ${-l + 30}L20 90Z`} fill={i % 2 ? '#d9482f' : '#2f6fa8'} /><path d={`M-10 80L-7 ${-l + 60}`} stroke="#fff" strokeWidth={5} opacity={0.4 + 0.5 * gl} strokeLinecap="round" /></>}
    {k === 'drv' && <><path d={`M-7 90V${-l + 170}H7V90Z`} fill="#b9c2c9" /><path d={`M-27 ${-l + 180}V${-l + 30}Q-27 ${-l} 0 ${-l}T27 ${-l + 30}V${-l + 180}Q0 ${-l + 196} -27 ${-l + 180}Z`} fill={i % 2 ? '#e0a52e' : '#23292f'} /><path d={`M-12 ${-l + 170}V${-l + 36}M10 ${-l + 170}V${-l + 36}`} stroke="#fff" strokeWidth={4} opacity={0.3 + 0.4 * gl} /></>}
    {k === 'ring' && <><path d={`M-14 90L-11 ${-l + 62}A38 38 0 1 1 11 ${-l + 62}L14 90Z`} fill="#8f9aa3" /><circle cy={-l + 26} r={19} fill={sh(CV, 0.12)} /><path d={`M-6 84L-4 ${-l + 74}`} stroke="#fff" strokeWidth={5} opacity={0.5 + 0.5 * gl} strokeLinecap="round" /></>}
    {k === 'patch' && <><rect x={-54} y={-l} width={108} height={l + 60} rx={14} fill="#d9482f" /><circle cy={-l + 64} r={32} fill="#f4ead2" /><path d={`M-15 ${-l + 64}h30M0 ${-l + 49}v30`} stroke="#d9482f" strokeWidth={9} /></>}</g>; };
  return <S bg="#5a4130">
    <defs><G id="w" s={[[0, '#7a5a41'], [1, '#4a3424']]} /><G id="c" s={[[0, sh(CV, 0.2)], [0.5, CV], [1, sh(CV, -0.16)]]} /><G id="p" s={[[0, sh(CV, 0.05)], [1, sh(CV, -0.25)]]} /><G id="r" s={[[0, sh(CV, -0.45)], [0.35, sh(CV, 0.28)], [0.7, CV], [1, sh(CV, -0.55)]]} v={[0, 0, 1, 0]} /><pattern id="k" width={7} height={7} patternUnits="userSpaceOnUse"><path d="M0 2H7M2 0V7" stroke="#3b2d16" strokeWidth={1} opacity={0.2} /><path d="M0 5H7M5 0V7" stroke="#fff" strokeWidth={1} opacity={0.14} /></pattern></defs>
    <rect width={1920} height={1080} fill="url(#w)" />{arr(7, (i) => <g key={i}><rect y={i * 160 - 20} width={1920} height={156} fill={i % 2 ? '#6b4c35' : '#73533b'} />{rnd(i + 2, 5, (r, j) => <path key={j} d={`M${r() * 1600 - 100} ${i * 160 + r() * 120}q${200 + r() * 200} ${-14 + r() * 28} ${500 + r() * 300} 0`} stroke="#3f2b1c" strokeWidth={2 + r() * 2} fill="none" opacity={0.4} />)}</g>)}
    <path d={`M${X0 + 16} 250H${x + 40}V900H${X0 + 16}Z`} fill="#000" opacity={0.3} />
    <path d={`M${X0} 230H${x}V880H${X0}Z`} fill="url(#c)" /><path d={`M${X0} 230H${x}V880H${X0}Z`} fill="url(#k)" /><path d={`M${X0 + 14} 246H${x}M${X0 + 14} 246V864H${x}`} stroke="#f4ead2" strokeWidth={4} strokeDasharray="14 9" fill="none" opacity={0.8} />
    {T.map(([k, l], i) => { const tx = X0 + 110 + i * 138; return tx < x - 50 ? <g key={i} transform={`translate(${tx} 700)`}>{tool(k, l, i)}</g> : null; })}
    <path d={`M${X0} 620H${x}V880H${X0}Z`} fill="url(#p)" /><path d={`M${X0} 620H${x}V880H${X0}Z`} fill="url(#k)" /><path d={`M${X0} 634H${x}`} stroke="#f4ead2" strokeWidth={4} strokeDasharray="14 9" opacity={0.8} />{arr(10, (i) => X0 + 40 + i * 138).filter((a) => a < x - 20).map((a) => <path key={a} d={`M${a} 622V878`} stroke="#f4ead2" strokeWidth={4} strokeDasharray="14 9" opacity={0.7} />)}
    {/* gulungan */}
    <rect x={x - rr + 26} y={226} width={rr * 2} height={690} rx={rr * 0.5} fill="#000" opacity={0.3} /><rect x={x - rr} y={216} width={rr * 2} height={676} rx={Math.min(30, rr * 0.5)} fill="url(#r)" /><rect x={x - rr} y={216} width={rr * 2} height={676} rx={Math.min(30, rr * 0.5)} fill="url(#k)" /><path d={`M${x - rr * 0.3} 232V876`} stroke="#f4ead2" strokeWidth={3} strokeDasharray="14 9" opacity={0.5} />
    {[400, 690].map((y, i) => <g key={y}><path d={C([[x + rr * 0.5, y], [x + rr + 40, y + 10 + 6 * wave(t, 2, i * 0.3)], [x + rr + 90, y + 60 + 10 * wave(t, 2, i * 0.3 + 0.2)], [x + rr + 130, y + 54]] as P2[])} stroke="#6b3a1e" strokeWidth={22} fill="none" strokeLinecap="round" /><rect x={x - rr} y={y - 12} width={rr * 2} height={24} fill="#6b3a1e" /></g>)}
  </S>;
};
