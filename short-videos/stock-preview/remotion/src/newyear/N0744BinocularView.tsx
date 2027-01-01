import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;
/** Digit blok padat (evenodd), kotak 100×160. */
const BF: Record<number, string> = {2: 'M0 50V30Q0 0 30 0H70Q100 0 100 30V62Q100 78 88 88L40 126H100V160H0V122L66 68V40Q66 32 58 32H42Q34 32 34 40V50Z', 0: 'M30 0H70Q100 0 100 30V130Q100 160 70 160H30Q0 160 0 130V30Q0 0 30 0ZM34 42V118Q34 128 44 128H56Q66 128 66 118V42Q66 32 56 32H44Q34 32 34 42Z', 8: 'M30 0H70Q98 0 98 28V56Q98 72 86 79Q100 86 100 104V130Q100 160 70 160H30Q0 160 0 130V104Q0 86 14 79Q2 72 2 56V28Q2 0 30 0ZM36 38V56Q36 64 44 64H56Q64 64 64 56V38Q64 30 56 30H44Q36 30 36 38ZM34 102V120Q34 130 44 130H56Q66 130 66 120V102Q66 94 56 94H44Q34 94 34 102Z'};
const YR = [2, 0, 2, 8];

/** Pandangan melalui binokular menemui 2028 pada pulau di ufuk. */
export const N0744BinocularView: React.FC = () => {
  const t = useT();
  const T = md(t + 0.5), pan = Math.sin(TAU * t), px = (1 - Math.cos(TAU * t)) * -270, py = Math.sin(TAU * t * 2) * 24, zoom = 1 + 0.12 * Math.cos(TAU * t), A = 'M610 110A430 430 0 0 0 610 970Q760 970 960 850Q1160 970 1310 970A430 430 0 0 0 1310 110Q1160 110 960 230Q760 110 610 110Z';
  return (
    <AbsoluteFill style={{background: '#05070f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b4f94" /><stop offset="0.6" stopColor="#f0a09a" /><stop offset="1" stopColor="#ffe3b0" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2b8a0" /><stop offset="1" stopColor="#2f4a86" /></linearGradient><clipPath id="c"><path d={A} /></clipPath><radialGradient id="v"><stop offset="0.6" stopColor="#05070f" stopOpacity="0" /><stop offset="1" stopColor="#05070f" stopOpacity="0.75" /></radialGradient></defs>
<rect width={W} height={H} fill="#05070f" /><g clipPath="url(#c)"><g transform={`translate(960 560) scale(${zoom}) translate(${px - 960} ${py - 560})`}><rect x={-400} y={-300} width={3200} height={920} fill="url(#s)" /><circle cx={960} cy={520} r={170} fill="#fff6d0" />{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${-300 + i * 620 + wave(t, 1, i * 0.2) * 30} ${170 + (i % 3) * 90})`} d="M0 0Q90 -40 200 -10Q300 -50 420 0Q260 26 130 16Q40 18 0 0Z" fill="#fff" opacity={0.4} />)}
  <rect x={-400} y={606} width={3200} height={700} fill="url(#w)" />{Array.from({length: 46}, (_, i) => <path key={i} d={`M${-300 + (i * 397) % 2900 + wave(t, 3, i * 0.17) * 26} ${630 + (i * 47) % 420}h${60 + (i % 4) * 40}`} stroke={i % 3 ? '#fff' : '#ffe3b0'} strokeWidth={4 + (i % 3) * 2} strokeLinecap="round" opacity={0.4} />)}
  <path d="M500 616Q560 560 700 566Q860 540 1000 560Q1180 540 1300 568Q1400 570 1450 616Q960 636 500 616Z" fill="#1d1f44" />{YR.map((d, n) => <g key={n} transform={`translate(${610 + n * 190} ${330 - (n % 2) * 8}) scale(1.44 1.5)`}><path d={BF[d]} fillRule="evenodd" fill="#1d1f44" /></g>)}{[[540, 590, -8], [1420, 594, 10], [590, 578, 14]].map(([x, y, a], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + wave(t, 2, i * 0.2) * 2})`}><path d="M0 10Q-6 -60 6 -120" stroke="#1d1f44" strokeWidth={11} fill="none" />{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} transform={`translate(6 -120) rotate(${k * 60 + 15})`} d="M0 0Q34 -24 70 12Q34 -2 0 0Z" fill="#1d1f44" />)}</g>)}<g transform={`translate(0 1226) scale(1 -1)`} opacity={0.3}>{YR.map((d, n) => <g key={n} transform={`translate(${610 + n * 190 + wave(t, 3, n * 0.2) * 5} ${400}) scale(1.44 1.2)`}><path d={BF[d]} fillRule="evenodd" fill="#1d1f44" /></g>)}</g>
  <g transform={`translate(${1900 + wave(t, 1) * 20} ${650 + wave(t, 3) * 6})`}><path d="M-150 0H150L110 44H-110Z" fill="#1d1f44" /><path d="M-6 -8V-190L110 -20H-6ZM-20 -8V-150L-90 -20Z" fill="#1d1f44" /></g></g>
<path d="M200 540H440M460 540H780M1140 540H1460M1480 540H1720M610 400V530M610 550V680M1310 400V530M1310 550V680" stroke="#05070f" strokeWidth={3} opacity={0.45} /><ellipse cx={610} cy={540} rx={440} ry={440} fill="none" /><path d={A} fill="url(#v)" /></g><path d={A} fill="none" stroke="#1c2340" strokeWidth={22} /><path d={A} fill="none" stroke="#3c4a78" strokeWidth={5} /><path d="M270 330A400 400 0 0 1 480 160M970 300Q1060 220 1180 170" stroke="#bcd0ff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={0.35} />
      </svg>
    </AbsoluteFill>
  );
};
