import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Linocut tiga warna: itik serati berenang, karankel merah, riak goresan, buluh dan capung. */
const K = '#1a1c1b', C = '#f3ecd9', R1 = '#cf3a2a', G = '#3d7a5c';
const RIP = R(5, 90, (r) => [r() * W, 690 + r() * 380, 40 + r() * 150, r()]);
const CUT = R(7, 130, (r) => [r(), r(), 16 + r() * 24]);
export const G0061MuscovyLinocut: React.FC = () => {
  const t = useT(), b = wave(t, 2) * 9, wag = wave(t, 8) * 7 * (0.5 + 0.5 * wave(t, 1)), nd = wave(t, 2, 0.15) * 4;
  return (
    <AbsoluteFill style={{background: C}}><Svg>
      <rect width={W} height={640} fill={C} /><path d={Array.from({length: 17}, (_, i) => `M0 ${40 + i * 34}Q480 ${20 + i * 34 + wave(t, 1, i * 0.06) * 10} 960 ${40 + i * 34}T1920 ${40 + i * 34}`).join('')} stroke={G} strokeWidth={5} opacity={0.3} fill="none" strokeDasharray="150 30 70 24" />
      <circle cx={430} cy={230} r={120} fill={R1} /><path d={Array.from({length: 9}, (_, i) => `M${330 + (i % 2) * 20} ${150 + i * 20}h${200 - (i % 2) * 40}`).join('')} stroke={C} strokeWidth={5} />
      <path d="M0 620C300 560 500 600 800 590S1400 540 1920 600V700H0Z" fill={G} /><path d={R(9, 80, (r) => `M${r() * W} ${610 + r() * 40}l${10 + r() * 16} ${-20 - r() * 14}`).join('')} stroke={C} strokeWidth={4} strokeLinecap="round" />
      <rect y={650} width={W} height={430} fill={K} /><path d={RIP.map(([x, y, l, q]) => { const X = ((x + t * W * (q > 0.5 ? 1 : 2) * 0.5 * 2) % (W + 300)) * 0 + x + wave(t, 1, q) * 50; return `M${X} ${y}q${l * 0.25} ${-10} ${l * 0.5} 0t${l * 0.5} 0`; }).join('')} stroke={C} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={RIP.map(([x, y, l, q]) => `M${x + 40 + wave(t, 1, q + 0.3) * 50} ${y + 18}h${l * 0.5}`).join('')} stroke={G} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <ellipse key={i} cx={780} cy={850} rx={380 + u * 460} ry={50 + u * 110} fill="none" stroke={C} strokeWidth={9 * (1 - u)} strokeDasharray="120 26 60 20" opacity={1 - u} />; })}
      <g transform={`translate(760 ${840 + b})`}>
        <path d={sm([-330, 40, -250, 70, 0, 84, 260, 60, 330, 20, 0, 30])} fill={G} opacity={0.8} />
        <g transform={`rotate(${wag} -280 -60)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={sm([-270, -80 + i * 14, -420, -170 + i * 36, -470, -140 + i * 40, -400, -70 + i * 26, -270, -20 + i * 6])} fill={K} stroke={C} strokeWidth={6} />)}</g>
        <path d={sm([-340, -60, -260, -190, -80, -250, 120, -240, 250, -190, 320, -90, 300, 10, 160, 50, -120, 50, -290, 20])} fill={K} stroke={C} strokeWidth={7} />
        <path d={sm([-260, -90, -140, -210, 60, -210, 150, -130, 90, -40, -80, -10, -230, -20])} fill={K} stroke={C} strokeWidth={6} /><path d={sm([-120, -180, 20, -190, 60, -140, -40, -110, -130, -130])} fill={C} /><path d={sm([-200, -70, -80, -80, 70, -90, 20, -40, -100, -24])} fill={G} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-190 + i * 44} ${-66 + i * 2}l-20 34`} stroke={C} strokeWidth={6} strokeLinecap="round" />)}
        <path d={CUT.map(([a, q, l]) => { const x = -300 + a * 580, y = -210 + q * 230, u = (x - 0) / 310, v = (y + 90) / 130; return u * u + v * v > 0.86 || (x > -250 && x < 140 && y < 0) ? '' : `M${x} ${y}q${-l * 0.6} ${l * 0.3} ${-l} ${l * 0.9}`; }).join('')} stroke={C} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${nd} 250 -150)`}><path d={sm([170, -160, 210, -260, 230, -360, 300, -420, 390, -400, 420, -330, 390, -270, 340, -240, 330, -150, 290, -70])} fill={K} stroke={C} strokeWidth={7} /><path d={sm([190, -170, 236, -290, 290, -280, 300, -180, 270, -90])} fill={C} /><path d={R(3, 22, (r) => `M${210 + r() * 70} ${-260 + r() * 140}q-4 12 -14 18`).join('')} stroke={K} strokeWidth={4} />
          <path d={sm([330, -410, 390, -420, 440, -380, 450, -320, 410, -280, 350, -300, 320, -350])} fill={R1} stroke={K} strokeWidth={5} />{R(8, 24, (r, i) => <circle key={i} cx={336 + r() * 96} cy={-400 + r() * 104} r={4 + r() * 5} fill={C} opacity={0.9} />)}<path d={sm([430, -366, 500, -350, 560, -336, 566, -316, 520, -304, 440, -306])} fill={C} stroke={K} strokeWidth={6} /><path d="M446 -330Q510 -322 556 -326" stroke={K} strokeWidth={6} fill="none" /><path d="M456 -352l24 6M452 -318l20 2" stroke={K} strokeWidth={4} /><circle cx={384} cy={-352} r={17} fill={C} stroke={K} strokeWidth={5} /><circle cx={387} cy={-352} r={8} fill={K} /><path d="M300 -420q10 -34 34 -30M322 -424q16 -24 34 -14" stroke={K} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
        <path d={`M-380 62Q-200 ${40 + wave(t, 4) * 6} 0 62T380 56`} stroke={C} strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
      {R(12, 15, (r, i) => { const x = 1330 + r() * 560, h = 330 + r() * 430, s = wave(t, 1, x / 1900) * 20; return <g key={i}><path d={`M${x} 1090Q${x} ${1090 - h * 0.5} ${x + s + 16} ${1090 - h}`} stroke={K} strokeWidth={15} fill="none" /><path d={`M${x} 1090Q${x} ${1090 - h * 0.5} ${x + s + 16} ${1090 - h}`} stroke={G} strokeWidth={8} fill="none" />{i % 2 === 0 && <rect transform={`translate(${x + s + 16} ${1090 - h}) rotate(${s * 0.3 + 3})`} x={-13} y={-30} width={26} height={100} rx={13} fill={R1} stroke={K} strokeWidth={5} />}</g>; })}
      <g transform={`translate(${1280 + Math.sin(t * TAU) * 130} ${300 + Math.sin(t * TAU * 2) * 50})`}><path d="M-70 6H50" stroke={K} strokeWidth={9} strokeLinecap="round" />{[-1, 1].map((s) => [0, 1].map((j) => <path key={s + '' + j} d={`M${20 - j * 18} 4Q${10 - j * 30 + 20} ${s * (40 + wave(t, 30, j * 0.3) * 20)} ${40 - j * 46} ${s * (70 + wave(t, 30, j * 0.3) * 26)}Q${-4 - j * 30} ${s * 50} ${10 - j * 18} 4Z`} fill={C} stroke={K} strokeWidth={4} />))}<circle cx={56} cy={6} r={12} fill={R1} stroke={K} strokeWidth={4} /></g>
      <rect x={20} y={20} width={W - 40} height={H - 40} fill="none" stroke={K} strokeWidth={14} />
    </Svg></AbsoluteFill>
  );
};
