import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cetakan blok: Maremmana bertanduk lira di paya, matahari pudar, buluh dan burung. */
const IND = '#1d2f4f', PAP = '#f3e7cf';
const REED = R(5, 70, (r, i) => [i * 30 - 60 + r() * 20, 180 + r() * 330, r(), 6 + r() * 6]);
const WV = R(8, 60, (r) => [r() * W, 760 + r() * 320, 60 + r() * 190, r()]);
export const G0009MaremmanaMarsh: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 2.2, ear = wave(t, 4) * 6;
  const horn = (s: number) => tube([s * 34, -520, s * 96, -560, s * 150, -660, s * 132, -770, s * 150, -850], [26, 23, 17, 10, 2]);
  const bird = (i: number) => { const u = (t + i * 0.09) % 1, f = wave(t, 10, i * 0.17), x = -200 + u * 2400, y = 210 + i * 34 + Math.sin(u * 9) * 20; return <path key={i} d={`M${x} ${y}q-22 ${-26 * f - 8} -62 ${-22 * f - 4}q34 2 54 ${18}q8 8 26 2q20 ${-30 * f} 56 ${-24 * f - 6}q-24 ${8} -46 ${24}q-16 8 -28 2Z`} fill={IND} />; };
  return (
    <AbsoluteFill style={{background: PAP}}><Svg>
      <defs>{lg('s', [[0, '#3f6a93'], [0.32, '#9fbcc0'], [0.6, '#f6d9b4'], [0.72, '#f2b48c']])}{lg('w', [[0, '#f0b995'], [0.25, '#8fb0b8'], [1, '#2c4c74']])}{lg('bd', [[0, '#eef0ea'], [0.6, '#cdd3d2'], [1, '#8496a4']])}</defs>
      <rect width={W} height={700} fill="url(#s)" /><circle cx={1430} cy={420} r={150} fill="#e8553d" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1100 + wave(t, 1, i / 5) * 90 - i * 30} y={350 + i * 44} width={640 - i * 50} height={11} rx={5} fill="#f9e9cb" opacity={0.85} />)}
      {[0, 1, 2, 3, 4].map(bird)}
      <path d="M0 640C160 600 260 610 420 625C560 560 760 580 900 628C1100 600 1500 590 1920 636V720H0Z" fill="#587a8c" /><path d="M0 668C300 640 900 660 1920 650V720H0Z" fill={IND} opacity={0.75} />
      <rect y={700} width={W} height={380} fill="url(#w)" />
      <path d={WV.map(([x, y, l, p]) => { const q = x + wave(t, 1, p) * 40; return `M${q} ${y}q${l * 0.25} ${-9} ${l * 0.5} 0t${l * 0.5} 0`; }).join('')} stroke={IND} strokeWidth={4} fill="none" opacity={0.55} strokeLinecap="round" /><path d={WV.map(([x, y, l, p]) => `M${x + 30 + wave(t, 1, p + 0.3) * 40} ${y + 12}h${l * 0.6}`).join('')} stroke={PAP} strokeWidth={4} opacity={0.5} strokeLinecap="round" />
      <g transform="translate(640 960)">
        <g opacity={0.35} transform="scale(1 -.5) translate(0 20)"><path d={sm([-330, -420, -60, -440, 40, -500, 130, -470, 150, -300, 60, -120, -260, -110, -370, -250])} fill={IND} />{[-280, -200, 20, 90].map((x) => <path key={x} d={tube([x, -150, x, 40], [32, 22])} fill={IND} />)}</g>
        {[[-250, 1], [70, 1], [-310, 0], [0, 0]].map(([x, f], i) => <path key={i} d={tube([x, -200, x + 4, -90, x - 4, 20], [52, 27, 23])} fill={f ? '#8a99a5' : '#dfe3e0'} stroke={IND} strokeWidth={6} />)}
        {[-310, 0, -250, 70].map((x, i) => [0, 1].map((j) => { const u = (t * 2 + i * 0.2 + j * 0.5) % 1; return <ellipse key={i + '-' + j} cx={x} cy={16} rx={30 + u * 80} ry={8 + u * 18} fill="none" stroke={PAP} strokeWidth={4} opacity={1 - u} />; }))}
        <path d={tube([-360, -400, -410, -280, -402 + wave(t, 2) * 30, -150, -412 + wave(t, 2, -0.1) * 56, -50], [20, 12, 9, 22])} fill="#8a99a5" stroke={IND} strokeWidth={5} />
        <path d={sm([-350, -410, -240, -448, -80, -436, 40, -500, 130, -520, 190, -430, 170, -290, 90, -170, -40, -130, -220, -130, -340, -180, -384, -300])} fill="url(#bd)" stroke={IND} strokeWidth={7} />
        <path d="M-320 -380C-300 -300 -320 -240 -350 -210M-240 -150C-200 -190 -200 -230 -210 -270M60 -460C90 -400 80 -300 30 -220M130 -440C150 -380 130 -300 96 -240M-60 -420C-30 -340 -40 -240 -70 -170" stroke={IND} strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
        <path d={sm([70, -500, 190, -430, 180, -260, 100, -180, 60, -330])} fill="#6f8494" opacity={0.5} />
        <g transform={`translate(190 60) rotate(${nd} 0 -460)`}>
          {[-1, 1].map((s) => <g key={s}><path d={horn(s)} fill={PAP} stroke={IND} strokeWidth={6} /><path d={tube([s * 142, -710, s * 132, -770, s * 150, -850], [13, 9, 2])} fill={IND} /><path d={sm([s * 64, -478, s * 130, -500 + ear, s * 190, -466 + ear, s * 176, -436 + ear, s * 120, -430, s * 66, -440])} fill="#aeb9bd" stroke={IND} strokeWidth={6} /></g>)}
          <path d={sym([0, -540, 54, -530, 84, -470, 80, -400, 60, -310, 62, -240, 34, -206, 0, -200])} fill="#f2f2ea" stroke={IND} strokeWidth={7} /><path d={sm([-80, -470, -56, -528, -30, -470, -44, -330, -58, -260, -62, -320])} fill="#6f8494" opacity={0.45} />
          <path d={`M-30 -536q-6 34 -20 46M0 -540v54M30 -536q6 34 18 46`} stroke={IND} strokeWidth={6} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 58} cy={-416} rx={20} ry={15} fill={IND} /><circle cx={s * 58 - 5} cy={-421} r={4} fill={PAP} /><path d={`M${s * 36} -438q${s * 22} -14 ${s * 46} 2`} stroke={IND} strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}
          <path d={sym([0, -276, 50, -272, 64, -240, 36, -206, 0, -200])} fill="#31425e" /><path d={sm([-36, -248, -20, -254, -16, -238, -30, -232])} fill={PAP} opacity={0.5} /><path d={sm([36, -248, 20, -254, 16, -238, 30, -232])} fill={PAP} opacity={0.5} />
        </g>
      </g>
      {REED.map(([x, l, p, g], i) => { if (x > 430 && x < 900 && l > 300) return null; const b = wave(t, 1, -x / 1900 + p * 0.1) * 34 + 26, y = 1090 - l; return <g key={i}><path d={`M${x} 1090Q${x + b * 0.2} ${1090 - l * 0.6} ${x + b} ${y}`} stroke={i % 3 ? IND : '#40705f'} strokeWidth={g} fill="none" /><path d={`M${x + b * 0.15} ${1090 - l * 0.45}q${46 + b} ${-50} ${104 + b} ${-20}q${-60} 0 ${-104 - b} ${34}Z`} fill={i % 3 ? IND : '#40705f'} />{i % 4 === 0 && <rect transform={`translate(${x + b} ${y}) rotate(${b * 0.4})`} x={-9} y={-20} width={18} height={76} rx={9} fill="#7b3f2c" />}</g>; })}
    </Svg></AbsoluteFill>
  );
};
