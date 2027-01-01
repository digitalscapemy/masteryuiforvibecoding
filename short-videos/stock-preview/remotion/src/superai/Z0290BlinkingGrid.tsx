// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';


const BGc = ['#d8342b', '#1f4fa3', '#f2b90f', '#f3ead6', '#1d1b1a', '#f08a7a'], INK = '#1d1b1a', CR = '#f3ead6', r = mulberry32(290), CE = Array.from({length: 15}, (_, i) => ({h: i % 5, e: (i * 2 + Math.floor(i / 5)) % 4, m: (i * 3 + 1) % 4, bg: (i * 2 + Math.floor(i / 5) * 3) % 6, p: r(), q: r(), k: 1 + (i % 3)}));
/** Grid muka robot geometri berkelip dan bertukar ekspresi, bauhaus. */
export const Z0290BlinkingGrid: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<rect width={W} height={H} fill={INK} />{CE.map((c, i) => { const x = (i % 5) * 384 + 192, y = Math.floor(i / 5) * 360 + 180, bg = BGc[c.bg], fg = [CR, CR, INK, '#1f4fa3', '#f2b90f', INK][c.bg], ac = ['#f2b90f', '#d8342b', '#d8342b', '#d8342b', '#d8342b', '#1f4fa3'][c.bg], ic = fg === INK || fg === '#1f4fa3' ? CR : INK, bl = Math.max(0, 1 - 1.15 * Math.max(pulse(t * 2 % 1, c.p, 0.022), pulse(t * 3 % 1, c.q, 0.03))), lx = 13 * wave(t, c.k, c.p), mo = 0.5 + 0.5 * wave(t, 2 + c.k, c.q), nd = 7 * wave(t, c.k, c.q), ty = 9 * wave(t, 2, c.p);
  const head = [<rect key="h" x={-96} y={-90} width={192} height={186} />, <circle key="h" r={104} cy={4} />, <path key="h" d="M-104 96V-4A104 104 0 0 1 104 -4V96Z" />, <path key="h" d="M0 -116L112 -40V96H-112V-40Z" />, <path key="h" d="M-112 -90H112L70 100H-70Z" />][c.h];
  return <g key={i} transform={`translate(${x} ${y})`}><rect x={-192} y={-180} width={384} height={360} fill={bg} />{i % 4 === 0 && <path d="M-192 180A180 180 0 0 1 -12 180Z" fill={ac} opacity={0.5} />}{i % 4 === 1 && <path d="M192 -180V0L12 -180Z" fill={ac} opacity={0.5} />}{i % 4 === 2 && [0, 1, 2].map((j) => <rect key={j} x={-180} y={-164 + j * 24} width={70 - j * 16} height={10} fill={ac} />)}<g transform={`translate(0 ${10 + ty * 0.5}) rotate(${nd})`}>
    {c.h < 2 ? <g>{[-1, 1].map((s) => <g key={s}><path d={`M${s * 40} -86L${s * 62} -134`} stroke={fg} strokeWidth={10} /><circle cx={s * 64} cy={-138} r={14 + 3 * mo} fill={ac} /></g>)}</g> : c.h === 2 ? <g><path d="M0 -106V-140" stroke={fg} strokeWidth={10} /><rect x={-30} y={-152} width={60} height={15} fill={ac} transform={`rotate(${t * 360 * c.k} 0 -144)`} /></g> : <g><path d="M0 -90V-142" stroke={fg} strokeWidth={10} /><path d="M0 -156L17 -130H-17Z" fill={ac} /></g>}
    <g fill={fg}>{head}</g>{[-1, 1].map((s) => <rect key={s} x={s * 118 - 14} y={-26} width={28} height={62} fill={ac} />)}
    {c.e === 3 ? <g><rect x={-76} y={-46} width={152} height={Math.max(8, 56 * bl)} fill={ic} transform={`translate(0 ${28 * (1 - bl)})`} /><circle cx={lx * 2.6} cy={-18} r={21 * bl} fill={ac} /></g> : [-1, 1].map((s) => <g key={s} transform={`translate(${s * 42} -18) scale(1 ${Math.max(0.12, bl)})`}>{c.e === 0 ? <g><circle r={29} fill={ic} /><circle cx={lx} r={13} fill={ac} /></g> : c.e === 1 ? <g><rect x={-27} y={-27} width={54} height={54} fill={ic} /><rect x={-11 + lx * 0.9} y={-11} width={22} height={22} fill={fg === CR ? '#f2b90f' : ac} /></g> : <g><path d="M-31 15A31 31 0 0 1 31 15Z" fill={ic} /><circle cx={lx * 0.7} cy={2} r={11} fill={ac} /></g>}</g>)}
    {c.m === 0 ? <path d={`M-44 42H44A44 ${14 + 30 * mo} 0 0 1 -44 42Z`} fill={ac} /> : c.m === 1 ? <g>{[0, 1, 2, 3, 4].map((j) => <rect key={j} x={-50 + j * 21} y={56 - (6 + 15 * (0.5 + 0.5 * wave(t, 6, j * 0.21 + c.p)))} width={14} height={2 * (6 + 15 * (0.5 + 0.5 * wave(t, 6, j * 0.21 + c.p)))} fill={ic} />)}</g> : c.m === 2 ? <circle cy={54} r={10 + 13 * mo} fill={ic} /> : <rect x={-46} y={46} width={92} height={10 + 16 * mo} fill={ic} />}</g></g>; })}
    </svg></AbsoluteFill>
  );
};
