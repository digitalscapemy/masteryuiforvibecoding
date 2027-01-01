import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(861), SN = seq(60, () => [r() * W, r(), 7 + r() * 10, 1 + Math.floor(r() * 2)]), DT = seq(80, () => [r() * W, r() * 300, r()]);
const SM = [[260, 790, 0.92, '#e0433f', 0], [660, 850, 1.12, '#2f6fc0', 1], [1090, 810, 0.98, '#3fa56b', 2], [1540, 860, 1.16, '#e0433f', 3]] as const;
/** Orang salji tanah liat bersorak dengan loceng; gerak henti 12 fps. */
export const P0737SnowmenCheer: React.FC = () => {
  const t = Math.floor(useT() * 120) / 120, w = (n: number, p = 0) => Math.sin(TAU * (n * t + p));
  const bell = (a: number) => <g transform={`rotate(${a})`}><path d="M-16 0H16L20 -22H-20Z" fill="#8a5a38" /><path d="M-26 4H26C32 40 44 66 50 92H-50C-44 66 -32 40 -26 4Z" fill="url(#b)" /><path d="M-52 88H52V104Q0 116 -52 104Z" fill="#c98a1f" /><circle cx={-a * 0.5} cy={114} r={12} fill="#8a5a1f" /></g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#3f7fd0'], [0.7, '#9fd0f2'], [1, '#e3f3fb']]} /><G id="n" r a={[0.36, 0.3, 0.8]} s={[[0, '#ffffff'], [0.55, '#eef5fb'], [1, '#b3cbe3']]} /><G id="b" a={[0, 0, 1, 0]} s={[[0, '#ffe08a'], [0.35, '#ffc53d'], [1, '#d08f1c']]} /><G id="c" r a={[0.35, 0.3, 0.9]} s={[[0, '#ffb26a'], [1, '#e06a1f']]} /><G id="h" s={[[0, '#ffffff'], [1, '#c3daee']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />{DT.map(([x, y, p], i) => <ellipse key={i} cx={x} cy={y * 1.6} rx={34} ry={9} fill="#fff" opacity={0.07 + p * 0.06} transform={`rotate(${p * 40 - 20} ${x} ${y})`} />)}
      {[[-40, 690, '#cfe3f4'], [30, 760, '#e3eff9']].map(([k, y, c], j) => <path key={j} d={sm(seq(9, (i) => [i * 250 - 60, +y - 70 * Math.sin(i * 1.3 + j * 2) * 0.8 + +k * 0])) + 'V1100H-60Z'} fill={c as string} />)}
      {[[90, 650, 1], [450, 640, 0.8], [880, 650, 1.05], [1310, 640, 0.9], [1800, 660, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-13} y={-20} width={26} height={60} rx={9} fill="#8a5a42" />{[0, 1, 2].map((k) => <g key={k}><path d={`M${-92 + k * 20} ${-10 - k * 66}Q${-86 + k * 20} ${-28 - k * 66} 0 ${-128 - k * 62}Q${86 - k * 20} ${-28 - k * 66} ${92 - k * 20} ${-10 - k * 66}Q0 ${18 - k * 66} ${-92 + k * 20} ${-10 - k * 66}Z`} fill={['#2f7f66', '#37906f', '#45a37c'][k]} /><path d={`M${-50 + k * 10} ${-60 - k * 64}Q0 ${-136 - k * 62} ${50 - k * 10} ${-60 - k * 64}Q20 ${-74 - k * 64} 0 ${-54 - k * 64}Q-20 ${-74 - k * 64} ${-50 + k * 10} ${-60 - k * 64}Z`} fill="#fff" /></g>)}</g>)}
      {/* pagar jalur + jalan salji */}
      <path d={sm([[-40, 890], [400, 870], [960, 890], [1500, 870], [1980, 892]]) + 'V1100H-40Z'} fill="url(#h)" />
      {SM.map(([x, y, s, c, k]) => { const sway = 5 * w(4, k * 0.25), up = Math.max(0, w(4, k * 0.25 + 0.1)), b = -18 * up, ar = 24 * w(8, k * 0.3); return (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={10} cy={52} rx={170} ry={24} fill="#7fa3c9" opacity={0.45} />
          <g transform={`translate(0 ${b}) rotate(${sway})`}>
            <path d={`M-96 -150Q-150 -190 -196 ${-250 + b}`} stroke="#7a4d34" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M-176 ${-228 + b}l-34 4M-182 ${-236 + b}l-2 -34`} stroke="#7a4d34" strokeWidth={10} strokeLinecap="round" /><g transform={`translate(-204 ${-262 + b})`}>{bell(ar)}</g>
            <ellipse cy={-46} rx={142} ry={112} fill="url(#n)" /><ellipse cy={-178} rx={106} ry={90} fill="url(#n)" />{[[-40, -70], [60, -20], [-70, -10], [30, -196]].map(([a, q], i) => <path key={i} d={`M${a} ${q}q14 -9 28 0`} stroke="#c3d8ea" strokeWidth={6} fill="none" strokeLinecap="round" />)}
            {[-196, -150, -74].map((q, i) => <circle key={i} cx={4} cy={q} r={13} fill={i % 2 ? '#33445c' : '#40546f'} />)}
            <circle cy={-300} r={82} fill="url(#n)" />
            <path d="M-84 -250Q0 -214 84 -250L88 -222Q0 -182 -88 -222Z" fill={c} /><path d={`M52 -232Q96 ${-200} ${92 + 12 * w(4, k * 0.25)} -128L${56 + 12 * w(4, k * 0.25)} -126Q56 -180 30 -216Z`} fill={c} />{[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 50} ${-238 + (i === 1 ? 12 : 6)}l10 26`} stroke="#fff" strokeWidth={11} strokeLinecap="round" />)}
            <circle cx={-28} cy={-318} r={11} fill="#2b3a50" /><circle cx={28} cy={-318} r={11} fill="#2b3a50" /><circle cx={-25} cy={-322} r={4} fill="#fff" /><circle cx={31} cy={-322} r={4} fill="#fff" /><path d="M-6 -304Q40 -300 70 -286Q34 -278 -4 -286Z" fill="url(#c)" />{seq(5, (i) => <circle key={i} cx={-30 + i * 15} cy={-266 + 9 * Math.sin((i / 4) * Math.PI)} r={5.5} fill="#2b3a50" />)}<ellipse cx={-50} cy={-290} rx={14} ry={9} fill="#ffb9b0" opacity={0.8} /><ellipse cx={52} cy={-262} rx={12} ry={8} fill="#ffb9b0" opacity={0.7} />
            {k % 2 ? <g><path d="M-80 -350Q-70 -430 0 -434Q70 -430 80 -350Q0 -384 -80 -350Z" fill={c} /><path d="M-90 -342Q0 -384 90 -342L86 -368Q0 -406 -86 -368Z" fill="#fff" /><circle cy={-444} r={24} fill="#fff" /></g> : <g><ellipse cy={-362} rx={98} ry={19} fill="#2b3a50" /><path d="M-56 -366L-52 -452Q0 -466 52 -452L56 -366Q0 -354 -56 -366Z" fill="#33465f" /><path d="M-56 -388Q0 -374 56 -388L55 -368Q0 -354 -56 -368Z" fill={c} /></g>}
            <path d={`M92 -156Q150 -180 190 ${-226 + b}`} stroke="#7a4d34" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M170 ${-206 + b}l36 8`} stroke="#7a4d34" strokeWidth={10} strokeLinecap="round" />{k % 2 ? <g transform={`translate(198 ${-236 + b})`}>{bell(-ar)}</g> : <g transform={`translate(194 ${-232 + b}) rotate(${12 * w(4, k * 0.3)})`}><path d="M-5 20V-130H5V20Z" fill="#8a5a38" /><path d="M5 -130Q50 -142 106 -118L96 -92L108 -62Q50 -84 5 -66Z" fill={c} /><circle cx={44} cy={-98} r={13} fill="#fff" /></g>}
          </g></g>); })}
      <path d={sm([[-40, 1000], [420, 978], [960, 1006], [1500, 980], [1980, 1004]]) + 'V1100H-40Z'} fill="#f8fcff" />{seq(10, (i) => <path key={i} d={`M${lerp(-60, 1960, fr(i / 10 + t))} ${1040 + (i % 2) * 14}q24 -13 48 0t48 0`} stroke="#b9d2e8" strokeWidth={9} fill="none" strokeLinecap="round" />)}
      {SN.map(([x, p, s, n], i) => { const u = fr(p + t * n); return <circle key={i} cx={x + 30 * Math.sin(TAU * (u * 2 + p))} cy={u * 1120 - 20} r={s} fill="url(#n)" />; })}
    </Sv>
  );
};
