import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Cetakan risograph dua dakwat: kuntum tulip buka tutup seperti gelombang merentas barisan. */
const PK = '#ff4f7b', BL = '#2347c5', YL = '#ffc93c';
const HT: React.FC<{id: string; c: string; s: number; r: number; a: number}> = ({id, c, s, r, a}) => (
  <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" patternTransform={`rotate(${a})`}><circle cx={s / 2} cy={s / 2} r={r} fill={c} /></pattern>
);
const P = 'M0 0C-62 -26 -96 -120 -78 -214C-70 -262 -34 -300 0 -330C34 -300 70 -262 78 -214C96 -120 62 -26 0 0Z';
const Tulip: React.FC<{x: number; h: number; s: number; o: number; sw: number; k: number; blue?: boolean}> = ({x, h, s, o, sw, k, blue}) => {
  const top = `translate(${x + sw} ${1090 - h}) rotate(${sw * 0.22}) scale(${s})`;
  const pets = (f: (i: number) => React.ReactNode) => [[-16 - 34 * o, 0.98], [16 + 34 * o, 0.98], [0, 1.05 - 0.08 * o], [-8 - 17 * o, 0.86], [8 + 17 * o, 0.86]].map(([a, q], i) => <g key={i} transform={`rotate(${a}) scale(${q})`}>{f(i)}</g>);
  return (
    <g>
      {!blue && <g transform="translate(-7 5)">
        <path d={`M${x} 1100C${x} ${1000 - h * 0.3} ${x + sw * 0.6} ${1090 - h * 0.7} ${x + sw} ${1090 - h}`} stroke={YL} strokeWidth={22 * s} fill="none" />
        {[-1, 1].map((d) => <path key={d} d={`M${x} 1100C${x + d * 40} ${1000 - h * 0.2} ${x + d * (110 + sw * 0.5)} ${1060 - h * 0.45} ${x + d * 96 + sw * 1.2} ${1060 - h * (0.72 + 0.1 * d * (k % 2 ? 1 : -1))}C${x + d * 70} ${1060 - h * 0.4} ${x + d * 6} ${1040 - h * 0.1} ${x} 1100Z`} fill={YL} />)}
        <g transform={top}>{pets((i) => <path d={P} fill={i > 2 ? PK : i === 2 ? 'url(#hp)' : '#ff87a2'} />)}</g>
      </g>}
      {blue && <g>
        <path d={`M${x} 1100C${x} ${1000 - h * 0.3} ${x + sw * 0.6} ${1090 - h * 0.7} ${x + sw} ${1090 - h}`} stroke={BL} strokeWidth={9 * s} fill="none" />
        {[-1, 1].map((d) => <path key={d} d={`M${x} 1100C${x + d * 40} ${1000 - h * 0.2} ${x + d * (110 + sw * 0.5)} ${1060 - h * 0.45} ${x + d * 96 + sw * 1.2} ${1060 - h * (0.72 + 0.1 * d * (k % 2 ? 1 : -1))}C${x + d * 70} ${1060 - h * 0.4} ${x + d * 6} ${1040 - h * 0.1} ${x} 1100Z`} fill={d > 0 ? 'url(#hb2)' : BL} opacity={d > 0 ? 1 : 0.82} />)}
        <g transform={top}>
          {pets((i) => <><path d={P} fill={i < 2 ? 'url(#hb)' : i === 2 ? 'none' : 'url(#hbs)'} stroke={BL} strokeWidth={5} /><path d={`M0 -20C${i % 2 ? 14 : -14} -110 ${i % 2 ? 10 : -10} -210 0 -290M-34 -60C-52 -130 -46 -200 -28 -240M34 -60C52 -130 46 -200 28 -240`} stroke={BL} strokeWidth={3} fill="none" opacity={0.7} /></>)}
        </g>
      </g>}
    </g>
  );
};

export const F161TulipPress: React.FC = () => {
  const t = useT(), N = 8;
  return (
    <AbsoluteFill style={{background: '#fbf3e4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <HT id="hp" c={PK} s={13} r={5.4} a={15} /><HT id="hb" c={BL} s={12} r={3.7} a={45} /><HT id="hbs" c={BL} s={12} r={1.6} a={45} /><HT id="hb2" c={BL} s={11} r={4.6} a={45} /><HT id="bgd" c={PK} s={18} r={2.6} a={15} /><HT id="gr" c="#2347c5" s={7} r={0.7} a={27} />
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" /></linearGradient><mask id="mk"><rect y={260} width={W} height={820} fill="url(#fd)" /></mask>
        </defs>
        <rect width={W} height={H} fill="url(#gr)" opacity={0.25} />
        <rect width={W} height={H} fill="url(#bgd)" mask="url(#mk)" opacity={0.7} />
        <g>
          {Array.from({length: 13}, (_, i) => <path key={i} transform={`translate(${((i + t) % 13) * 180 - 260} 0)`} d="M0 1080L60 780H130L70 1080Z" fill="#ffe08a" opacity={0.6} />)}
          <path d="M0 800C400 740 700 790 1000 760C1350 726 1650 780 1920 744V1080H0Z" fill="#ffb9c6" opacity={0.7} />
          {Array.from({length: 26}, (_, i) => { const x = i * 77 + 10, o = 0.5 - 0.5 * Math.cos(TAU * (t * 2 - i / 13)); return <g key={i} transform={`translate(${x} ${770 + 14 * Math.sin(i)}) scale(${0.17 + 0.01 * (i % 3)})`}><path d="M-8 300L0 0L8 300Z" fill={BL} />{[-18 - 26 * o, 18 + 26 * o, 0].map((a, k) => <path key={k} transform={`rotate(${a})`} d={P} fill={k === 2 ? PK : '#d63a8a'} />)}</g>; })}
        </g>
        {[false, true].map((blue) => <g key={String(blue)} style={blue ? {mixBlendMode: 'multiply'} : undefined}>{Array.from({length: N}, (_, i) => { const x = 60 + (i * (W - 120)) / (N - 1), o = 0.5 - 0.5 * Math.cos(TAU * (t - i / N + 0.55)); return <Tulip key={i} blue={blue} k={i} x={x} h={i % 2 ? 430 : 560} s={i % 2 ? 0.76 : 0.94} o={o} sw={wave(t, 1, -i / N) * 20} />; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
