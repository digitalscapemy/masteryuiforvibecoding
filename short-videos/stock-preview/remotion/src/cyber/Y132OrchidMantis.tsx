import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Papercut: cengkadak orkid menyamar sebagai kelopak sambil rama-rama surat menghampiri. */
const PET = 'M0 0C-120 -60 -190 -210 -120 -330C-80 -396 80 -396 120 -330C190 -210 120 -60 0 0Z';
const Paper: React.FC<{d: string; f: string; dx?: number; dy?: number}> = ({d, f, dx = 9, dy = 13}) => <g><path d={d} fill="#4a1436" opacity={0.22} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /></g>;

export const Y132OrchidMantis: React.FC = () => {
  const t = useT();
  const br = wave(t, 1), arm = 6 * wave(t, 2) + 8 * Math.max(0, wave(t, 1, 0.2)), hd = wave(t, 2, 0.15) * 5;
  const cx = 660, cy = 560;
  return (
    <AbsoluteFill style={{background: '#e9f3e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#eef6e6" />
        {/* lapisan dedaun */}
        {[['#cfe5c4', 1.25, 0], ['#a9d0a0', 1.05, 1], ['#74b07c', 0.9, 2]].map(([c, s, k]) => <g key={+k}>{Array.from({length: 11}, (_, i) => { const L = i % 2, a = (L ? 1 : -1) * (24 + ((i * 29 + +k * 17) % 60)) + (L ? -90 + 0 : 90) * 0; const x = i * 190 - 20 + +k * 50, y = i % 3 === 0 ? -40 : H + 50; return <g key={i} transform={`translate(${x} ${y}) rotate(${(y < 0 ? 180 : 0) + a * 0.6 + wave(t, 1, i * 0.13 + +k * 0.2) * 2.4}) scale(${s})`}><Paper d="M0 0C-90 -100 -100 -300 0 -440C100 -300 90 -100 0 0Z" f={String(c)} dx={7} dy={9} /><path d="M0 -20V-400" stroke="#fff" strokeWidth={4} opacity={0.35} /></g>; })}</g>)}
        <Paper d="M620 1100C640 900 600 760 660 600L690 606C650 760 690 900 676 1100Z" f="#4c8a56" />
        {/* orkid */}
        <g transform={`translate(${cx} ${cy}) rotate(${br * 1.2})`}>
          {[[0, 1.12, '#ffd3e2'], [128, 1.05, '#ffc4d8'], [-128, 1.05, '#ffc4d8']].map(([a, s, c], i) => <g key={i} transform={`rotate(${+a + br * 1.2}) scale(${+s + 0.02 * br})`}><Paper d={PET} f={String(c)} />{[-3, -2, -1, 0, 1, 2, 3].map((k) => <path key={k} d={`M0 -30C${k * 26} -120 ${k * 34} -220 ${k * 26} -320`} stroke="#f28db0" strokeWidth={4} fill="none" opacity={0.5} />)}</g>)}
          {[[68, 1.28, '#ff9fc0'], [-68, 1.28, '#ff9fc0']].map(([a, s, c], i) => <g key={i} transform={`rotate(${+a - br * 1.6 * (i ? -1 : 1)}) scale(${+s} ${+s * 0.9})`}><Paper d="M0 0C-170 -40 -260 -200 -170 -330C-90 -420 90 -420 170 -330C260 -200 170 -40 0 0Z" f={String(c)} />{[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((k) => <path key={k} d={`M0 -30C${k * 30} -130 ${k * 44} -220 ${k * 36} -330`} stroke="#e8628f" strokeWidth={4} fill="none" opacity={0.45} />)}</g>)}
          <Paper d="M0 -40C-90 0 -120 90 -60 170C-30 210 30 210 60 170C120 90 90 0 0 -40Z" f="#c2255c" /><path d="M-40 20C-60 70 -50 120 -20 160M40 20C60 70 50 120 20 160M0 10V170" stroke="#ff9fc0" strokeWidth={6} fill="none" /><Paper d="M-38 -50C-30 -90 30 -90 38 -50C30 -14 -30 -14 -38 -50Z" f="#ffd23f" dx={4} dy={6} />
        </g>
        {/* cengkadak */}
        <g transform={`translate(${cx + 60} ${cy + 10}) rotate(${-6 + br * 2})`}>
          {[[-20, 40, 150, 190, 118, 330], [30, 60, 220, 120, 262, 250], [-60, 30, -120, 180, -60, 300], [70, 40, 240, 30, 330, 150]].map(([x, y, a, b, c, d], i) => <g key={i}><path d={`M${x} ${y}L${a} ${b + br * 4}L${c} ${d}`} stroke="#4a1436" strokeWidth={15} opacity={0.2} fill="none" transform="translate(8 11)" strokeLinejoin="round" /><path d={`M${x} ${y}L${a} ${b + br * 4}L${c} ${d}`} stroke="#fff0f5" strokeWidth={15} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path transform={`translate(${(x + a) / 2} ${(y + b) / 2 + 6}) rotate(${(Math.atan2(b - y, a - x) * 180) / Math.PI})`} d="M-54 0C-30 -44 34 -44 56 0C34 34 -30 34 -54 0Z" fill="#ffb7cf" /></g>)}
          <g transform={`rotate(${wave(t, 1, 0.3) * 4})`}><Paper d="M-10 60C-120 90 -210 40 -250 -50C-190 -70 -90 -70 0 -10Z" f="#ffe3ec" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-60 - i * 44} ${64 - i * 14}Q${-70 - i * 46} ${10 - i * 14} ${-46 - i * 42} ${-40 - i * 4}`} stroke="#f28db0" strokeWidth={6} fill="none" />)}</g>
          <Paper d="M-40 40C-10 70 60 40 130 -90C150 -130 120 -150 90 -120C40 -60 -20 -30 -40 40Z" f="#fff4f8" /><path d="M-10 34C40 10 80 -40 116 -110" stroke="#8ccf8f" strokeWidth={11} fill="none" strokeLinecap="round" />
          {/* kaki penangkap */}
          {[0, 1].map((i) => <g key={i} transform={`translate(${104 - i * 22} ${-84 + i * 26}) rotate(${arm * (i ? 0.7 : -1)})`}><path d="M0 0L110 60L190 -60L132 -8" stroke="#4a1436" strokeWidth={26} fill="none" opacity={0.2} transform="translate(8 11)" strokeLinejoin="round" /><path d="M0 0L110 60" stroke="#fff0f5" strokeWidth={24} strokeLinecap="round" /><path d="M110 60L196 -66" stroke="#ff9fc0" strokeWidth={27} strokeLinecap="round" /><path d="M196 -66L134 6" stroke="#fff0f5" strokeWidth={15} strokeLinecap="round" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${128 + k * 17} ${34 - k * 25}l-20 -10`} stroke="#c2255c" strokeWidth={6} strokeLinecap="round" />)}</g>)}
          <g transform={`translate(124 -132) rotate(${10 + hd})`}><path d="M-16 -20C-50 -90 -20 -140 30 -170M10 -24C10 -90 60 -130 110 -130" stroke="#c2255c" strokeWidth={5} fill="none" strokeLinecap="round" /><Paper d="M-52 -34C-20 -46 24 -46 56 -30C40 10 20 44 4 52C-14 44 -40 10 -52 -34Z" f="#fff8fb" dx={5} dy={8} /><ellipse cx={-42} cy={-28} rx={19} ry={25} fill="#7b2cbf" transform="rotate(24 -42 -28)" /><ellipse cx={46} cy={-24} rx={19} ry={25} fill="#7b2cbf" transform="rotate(-24 46 -24)" /><circle cx={-46} cy={-36} r={6} fill="#fff" /><circle cx={42} cy={-32} r={6} fill="#fff" /></g>
        </g>
        {/* rama-rama surat */}
        {[0, 1, 2].map((i) => { const a = TAU * (t + i / 3), x = 1400 + Math.cos(a) * 290, y = 430 + Math.sin(a * 2) * 130 + i * 34, f = 0.35 + 0.65 * Math.abs(wave(t, 10, i * 0.21)); return <g key={i} transform={`translate(${x} ${y}) rotate(${-14 + Math.cos(a * 2) * 12}) scale(${0.95 - i * 0.12})`}>{[-1, 1].map((s) => <g key={s} transform={`scale(${s * f} 1)`}><path d="M6 -8C40 -96 150 -110 150 -50C150 -6 70 8 6 6ZM6 6C60 8 120 40 100 84C76 116 20 70 6 14Z" fill="#4a1436" opacity={0.18} transform="translate(8 14)" /><path d="M6 -8C40 -96 150 -110 150 -50C150 -6 70 8 6 6Z" fill={['#ffd23f', '#5ec4b6', '#ff8a5c'][i]} /><path d="M6 6C60 8 120 40 100 84C76 116 20 70 6 14Z" fill={['#ffe58a', '#a4e2d8', '#ffbd9e'][i]} /></g>)}<rect x={-34} y={-24} width={68} height={48} fill="#fffaf0" stroke="#4a1436" strokeWidth={3} /><path d="M-34 -24L0 6L34 -24" fill="none" stroke="#4a1436" strokeWidth={3.5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
