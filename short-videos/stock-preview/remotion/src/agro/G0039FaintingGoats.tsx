import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kartun: kambing pengsan rebah kaku bergilir seperti domino, kemudian bangun semula. */
const CO = [['#8a5a3c', '#fff3dc'], ['#3a3536', '#fff3dc'], ['#d99a5b', '#fff3dc'], ['#f4ecdf', '#5f4a42'], ['#6b7f95', '#fff3dc']];
export const G0039FaintingGoats: React.FC = () => {
  const t = useT(), L = '#2f2420';
  const goat = (i: number) => {
    const u = (((t - 0.08 - i * 0.055) % 1) + 1) % 1, fall = u < 0.07 ? (u / 0.07) ** 2 : u < 0.5 ? 1 : u < 0.58 ? 1 - ease((u - 0.5) / 0.08) : 0, bn = u >= 0.07 && u < 0.17 ? Math.abs(Math.sin(((u - 0.07) / 0.1) * Math.PI * 2)) * (1 - (u - 0.07) / 0.1) * 12 : 0, hop = u > 0.56 && u < 0.68 ? Math.sin(((u - 0.56) / 0.12) * Math.PI) * 60 : 0, st = fall > 0.5, a = fall * 90 - bn, x = 330 + i * 320, [c, d] = CO[i], alarm = u > 0.94 ? (u - 0.94) / 0.06 : u < 0.02 ? 1 : 0, sq = 1 - alarm * 0.06, tail = st ? 0 : wave(t, 10, i * 0.2) * 16;
    return <g key={i}><ellipse cx={x + fall * 130} cy={925} rx={110 + fall * 40 - hop * 0.4} ry={18} fill="#2f6b3a" opacity={0.35} /><g transform={`translate(${x + fall * 30} ${920 - hop - fall * 44}) rotate(${a} 60 0) scale(1 ${sq})`} stroke={L} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
      {[-62, -34, 40, 66].map((X, j) => <path key={j} d={`M${X - 13} -110V-4H${X + 13}V-110Z`} fill={j % 2 ? c : mix(c, '#000000', 0.2)} />)}{[-62, -34, 40, 66].map((X, j) => <path key={j} d={`M${X - 15} -18H${X + 15}V0H${X - 15}Z`} fill={L} />)}
      <path d={`M-96 -196Q${-130 + tail} -230 ${-112 + tail} -250Q-92 -232 -78 -206Z`} fill={d} /><path d={sm([-100, -200, -40, -222, 40, -218, 92, -210, 104, -150, 70, -100, -60, -96, -104, -130])} fill={c} /><path d={sm([-30, -218, 30, -218, 40, -160, 0, -130, -40, -160])} fill={d} stroke="none" />
      <g transform={`rotate(${st ? 0 : wave(t, 2, i * 0.2) * 5} 80 -190)`}><path d={tube([92, -292, 70, -330, 40, -340], [12, 10, 4])} fill="#e9d9b4" strokeWidth={5} /><path d={tube([122, -294, 116, -338, 90, -360], [12, 10, 4])} fill="#e9d9b4" strokeWidth={5} /><path d={sm([62, -200, 66, -270, 100, -304, 142, -296, 176, -250, 206, -220, 200, -184, 160, -176, 120, -184, 100, -160])} fill={c} /><path d={sm([176, -240, 208, -218, 200, -186, 164, -180, 156, -208])} fill={d} strokeWidth={5} />
        <path d={sm([84, -272, 40, -276 - alarm * 26, 14, -250 - alarm * 30, 50, -236, 86, -244])} fill={mix(c, '#000000', 0.15)} /><circle cx={190} cy={-208} r={5} fill={L} stroke="none" /><path d={st ? 'M168 -186q12 -6 24 0' : 'M166 -190q14 10 30 2'} strokeWidth={5} fill="none" />
        {st ? <path d="M120 -262l26 26M146 -262l-26 26" strokeWidth={7} /> : <><circle cx={134} cy={-248} r={21 + alarm * 7} fill="#fff" strokeWidth={5} /><circle cx={138} cy={-247} r={9} fill={L} stroke="none" /></>}<path d={`M150 -176Q150 -146 ${164} -130Q172 -150 168 -176`} fill={d} strokeWidth={5} /></g></g>
      {st && [0, 1, 2].map((j) => { const q = (t * 6 + j / 3) * TAU; return <path key={j} transform={`translate(${x + 250 + Math.cos(q) * 54} ${740 + Math.sin(q) * 16}) rotate(${t * 720}) scale(${fall})`} d="M0 -16L5 -5L16 0L5 5L0 16L-5 5L-16 0L-5 -5Z" fill="#ffd23f" stroke={L} strokeWidth={4} />; })}
      {u >= 0.065 && u < 0.18 && [0, 1, 2, 3].map((j) => { const q = (u - 0.065) / 0.115; return <circle key={j} cx={x + 70 + j * 60 + (j - 1.5) * q * 50} cy={925 - q * 30} r={26 * (1 - q)} fill="#e6d6a8" opacity={1 - q} />; })}</g>;
  };
  return (
    <AbsoluteFill style={{background: '#8fd3f0'}}><Svg>
      <defs>{lg('s', [[0, '#6cc3ec'], [1, '#d3f0f5']])}{lg('g', [[0, '#8bcf62'], [1, '#4f9c45']])}</defs><rect width={W} height={H} fill="url(#s)" />
      {[[0, 150, 1.1], [0.35, 250, 0.8], [0.7, 110, 0.9]].map(([p, y, s], i) => <path key={i} transform={`translate(${((t + p) % 1) * 2500 - 300} ${y}) scale(${s})`} d="M-160 40A56 56 0 0 1 -116 -44A84 84 0 0 1 36 -66A64 64 0 0 1 140 -14A30 30 0 0 1 160 40Z" fill="#fff" opacity={0.95} />)}
      <path d="M0 620C200 520 420 560 640 600S1100 500 1400 580S1800 540 1920 580V1080H0Z" fill="#a9dd86" />
      <g transform="translate(1560 560)"><path d="M-90 40V-70H90V40Z" fill="#d9402f" stroke={L} strokeWidth={6} /><path d="M-112 -66L-70 -130L0 -164L70 -130L112 -66" fill="#7a2a22" stroke={L} strokeWidth={6} /><path d="M-30 40V-30H30V40M-30 -30L30 40M30 -30L-30 40" fill="#fff" stroke={L} strokeWidth={5} /></g>
      <path d="M0 740C400 690 1000 720 1920 680V1080H0Z" fill="url(#g)" />{Array.from({length: 13}, (_, i) => <g key={i}><path d={`M${i * 160 + 10} 830V700l14 -14 14 14V830Z`} fill="#fffaf0" stroke={L} strokeWidth={5} /></g>)}<path d="M0 730H1920M0 786H1920" stroke={L} strokeWidth={26} /><path d="M0 730H1920M0 786H1920" stroke="#fffaf0" strokeWidth={16} />
      {[0, 1, 2, 3, 4].map(goat)}
      {R(8, 60, (r, i) => { const x = r() * W, y = 950 + r() * 110, s = wave(t, 2, x / 900) * 5; return <path key={i} d={`M${x} ${y}q${-8 + s} -18 ${-12 + s} -34M${x} ${y}q${s} -24 ${2 + s} -44M${x} ${y}q${8 + s} -18 ${14 + s} -32`} stroke={i % 2 ? '#2f7a37' : '#72bd4f'} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
