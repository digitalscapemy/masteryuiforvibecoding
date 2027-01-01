import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Atas tegak: tujuh anak kucing mengelilingi pinggan susu, lidah menjilat, ekor mengibas, riak susu. */
const KT = [['#f0a04a', '#c9702a'], ['#8f8f9a', '#5f5f6c'], ['#2f2b30', '#4a464c'], ['#fdf6ea', '#e0b07a'], ['#c98f5a', '#8a5a34'], ['#f6e7cf', '#8f8f9a'], ['#5f4a40', '#3a2c26']];
export const G0113MilkCanKittens: React.FC = () => {
  const t = useT(), CX = 960, CY = 540, L = '#33211a';
  const kit = (i: number) => { const a = (i / 7) * 360 + 12, [c, d] = KT[i], lk = (t * 16 + i * 0.37) % 1, tg = Math.sin(lk * Math.PI), tl = wave(t, 2 + (i % 2), i * 0.3) * 34, br = wave(t, 3, i * 0.2) * 0.015, er = gate(t * 2 + i * 0.3, 0.4, 0.44, 0.48, 0.56) * 12;
    return <g key={i} transform={`translate(${CX} ${CY}) rotate(${a}) translate(0 -196)`}><ellipse cx={10} cy={-170} rx={96} ry={170} fill="#2a1608" opacity={0.28} />
      <path d={`M0 -296C${tl * 0.5} -340 ${tl * 1.6} -370 ${tl * 2.6} -410`} stroke={L} strokeWidth={38} fill="none" strokeLinecap="round" /><path d={`M0 -296C${tl * 0.5} -340 ${tl * 1.6} -370 ${tl * 2.6} -410`} stroke={c} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${tl * 1.9} -384L${tl * 2.6} -410`} stroke={d} strokeWidth={28} strokeLinecap="round" />
      {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 62} cy={-262} rx={28} ry={42} fill={c} stroke={L} strokeWidth={6} /><ellipse cx={s * 52} cy={-64} rx={19} ry={32} fill={i % 3 ? '#fff6ea' : c} stroke={L} strokeWidth={6} /></g>)}
      <path transform={`scale(${1 + br} 1)`} d={sm([0, -306, -56, -290, -76, -220, -64, -140, -48, -90, 0, -70, 48, -90, 64, -140, 76, -220, 56, -290])} fill={c} stroke={L} strokeWidth={7} />{i % 2 === 0 || i === 1 ? [-270, -236, -202, -168].map((y, j) => <path key={y} d={`M${-50 + j * 3} ${y}Q-20 ${y + 14} -8 ${y}M${50 - j * 3} ${y}Q20 ${y + 14} 8 ${y}`} stroke={d} strokeWidth={11} fill="none" strokeLinecap="round" />) : <><path d={sm([-50, -270, 0, -280, 10, -220, -40, -200])} fill={d} /><path d={sm([10, -190, 56, -200, 50, -140, 16, -140])} fill={d} /></>}
      <g transform={`translate(0 ${tg * 5})`}><path d={`M-50 -62L${-66 - er * 0.3} -110L-16 -86Z`} fill={c} stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d={`M50 -62L${66 + er * 0.3} -110L16 -86Z`} fill={d} stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d={sm([0, -98, -44, -84, -58, -44, -42, -8, 0, 10, 42, -8, 58, -44, 44, -84])} fill={c} stroke={L} strokeWidth={7} /><path d="M-14 -90v24M0 -94v30M14 -90v24" stroke={d} strokeWidth={8} strokeLinecap="round" /><ellipse cy={-4} rx={24} ry={16} fill="#fff6ea" /><path d="M-34 -32q9 8 18 0M34 -32q-9 8 -18 0" stroke={i === 2 || i === 6 ? '#fff' : L} strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-6 0h12l-6 7z" fill="#f08a90" /><path d={`M-7 8Q-9 ${20 + tg * 20} 0 ${24 + tg * 24}Q9 ${20 + tg * 20} 7 8Z`} fill="#f58f9a" stroke="#c95a68" strokeWidth={3} /><path d="M-28 -2l-38 8M-28 4l-34 16M28 -2l38 8M28 4l34 16" stroke="#fff" strokeWidth={3} opacity={0.8} /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#b57f4a'}}><Svg>
      <defs>{rg('v', [[0, '#fff0cc', 0.35], [0.6, '#fff0cc', 0], [1, '#2a1204', 0.5]], 0.5, 0.5, 0.7)}{rg('mk', [[0, '#ffffff'], [1, '#f1ead9']])}</defs>
      {Array.from({length: 8}, (_, i) => <g key={i}><path d={`M${i * 250 - 40} 0H${i * 250 + 206}V1080H${i * 250 - 40}Z`} fill={i % 2 ? '#bd8750' : '#ae7843'} /><path d={`M${i * 250 - 42} 0V1080`} stroke="#6b4422" strokeWidth={8} />{R(i + 3, 5, (r, j) => <path key={j} d={`M${i * 250 - 20 + r() * 200} ${r() * 300 - 100}q${r() * 40 - 20} 400 ${r() * 30 - 15} ${700 + r() * 400}`} stroke="#8f5f33" strokeWidth={4} opacity={0.5} fill="none" />)}</g>)}
      {R(9, 90, (r, i) => { const x = r() * W, y = r() * H, q = r() * 3.14; return Math.hypot(x - CX, y - CY) < 560 ? null : <path key={i} d={`M${x} ${y}l${Math.cos(q) * 70} ${Math.sin(q) * 70}`} stroke={i % 2 ? '#f2cf85' : '#d9ab55'} strokeWidth={7} strokeLinecap="round" />; })}
      <circle cx={CX + 10} cy={CY + 14} r={214} fill="#2a1608" opacity={0.35} /><circle cx={CX} cy={CY} r={206} fill="#5f9fc4" stroke={L} strokeWidth={7} /><circle cx={CX} cy={CY} r={186} fill="#fff" /><circle cx={CX} cy={CY} r={170} fill="url(#mk)" stroke="#c9d9e2" strokeWidth={6} />{Array.from({length: 7}, (_, i) => { const a = ((i / 7) * 360 + 12 - 90) * (Math.PI / 180), x = CX + Math.cos(a) * 150, y = CY + Math.sin(a) * 150; return [0, 1].map((j) => { const u = (t * 8 + i * 0.37 + j * 0.5) % 1; return <circle key={i + '' + j} cx={x} cy={y} r={10 + u * 70} fill="none" stroke="#cfc3a8" strokeWidth={5 * (1 - u)} opacity={0.7 * (1 - u)} />; }); })}
      {[0, 1, 2, 3, 4, 5, 6].map(kit)}<rect width={W} height={H} fill="url(#v)" />
    </Svg></AbsoluteFill>
  );
};
