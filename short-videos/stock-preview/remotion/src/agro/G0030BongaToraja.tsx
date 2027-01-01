import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Ukiran kayu warna: kerbau belang bonga, bumbung tongkonan, panel corak berputar. */
const RD = '#b3271e', BK = '#17110f', YL = '#f0b43a', WH = '#f6ead2';
const Cut: React.FC<{d: string; f: string; w?: number}> = ({d, f, w: q = 7}) => <g><path d={d} fill="none" stroke={BK} strokeWidth={q + 8} strokeLinejoin="round" transform="translate(3 5)" opacity={0.6} /><path d={d} fill={f} stroke={BK} strokeWidth={q} strokeLinejoin="round" /><path d={d} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.28} transform="translate(-2 -3)" /></g>;
const GR = R(3, 90, (r) => [r() * W, r() * H, 120 + r() * 420]);
const ROS = (r: number, n: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * 360; return <path key={i} transform={`rotate(${a})`} d={`M0 0C${r * 0.16} ${-r * 0.3} ${r * 0.24} ${-r * 0.7} 0 ${-r}C${-r * 0.24} ${-r * 0.7} ${-r * 0.16} ${-r * 0.3} 0 0Z`} fill={i % 2 ? YL : WH} stroke={BK} strokeWidth={4} />; });
export const G0030BongaToraja: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 3, ear = wave(t, 3) * 7, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.35) / 0.02);
  const house = (x: number, y: number, s: number) => <g transform={`translate(${x} ${y}) scale(${s})`}><Cut d="M-120 0V-170H120V0Z" f={RD} />{[-80, 0, 80].map((a) => <g key={a}><path d={`M${a - 30} -150h60v60h-60z`} fill={BK} /><circle cx={a} cy={-120} r={22} fill={YL} /><circle cx={a} cy={-120} r={11} fill={RD} /></g>)}<path d="M-120 -70H120" stroke={YL} strokeWidth={8} strokeDasharray="14 10" />{[-100, -50, 0, 50, 100].map((a) => <path key={a} d={`M${a - 9} 0h18v90h-18z`} fill={BK} />)}<Cut d="M-330 -420C-240 -270 -120 -230 0 -226C120 -230 240 -270 330 -420C310 -240 190 -160 0 -156C-190 -160 -310 -240 -330 -420Z" f="#4a2417" /><path d="M-300 -350C-220 -246 -110 -206 0 -204C110 -206 220 -246 300 -350" stroke={YL} strokeWidth={6} fill="none" /></g>;
  return (
    <AbsoluteFill style={{background: RD}}><Svg>
      <defs>{rg('g', [[0, '#c93a26'], [1, '#7c1713']], 0.5, 0.45, 0.75)}<clipPath id="fc"><path d={sym([0, 360, 90, 372, 150, 460, 146, 600, 112, 740, 108, 850, 70, 920, 0, 932])} /></clipPath><clipPath id="bb"><path d={sm([-430, 760, -350, 640, -180, 590, 180, 590, 350, 640, 430, 760, 470, 1120, -470, 1120])} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#g)" /><path d={GR.map(([x, y, l]) => `M${x} ${y}q${l / 2} 7 ${l} 0`).join('')} stroke="#4f0d0b" strokeWidth={3} opacity={0.4} fill="none" />
      <circle cx={960} cy={500} r={400} fill={YL} stroke={BK} strokeWidth={10} /><g transform={`translate(960 500) rotate(${t * 30})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M-30 -388L0 -300L30 -388Z" fill={i % 2 ? RD : BK} />)}</g><circle cx={960} cy={500} r={296} fill={WH} stroke={BK} strokeWidth={8} />
      {house(330, 860, 1.05)}{house(1590, 860, 1.05)}
      {[[150, 150], [1770, 150]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={112} fill={BK} /><circle r={100} fill={RD} stroke={YL} strokeWidth={7} /><g transform={`rotate(${(i ? -1 : 1) * t * 90})`}>{ROS(88, 8)}</g><circle r={16} fill={RD} stroke={BK} strokeWidth={4} /></g>)}
      <g transform="translate(960 0)">
        <Cut d={sm([-430, 760, -350, 640, -180, 590, 180, 590, 350, 640, 430, 760, 470, 1120, -470, 1120])} f="#3a302c" /><g clipPath="url(#bb)"><path d={sm([-300, 640, -120, 610, -60, 760, -140, 960, -330, 1000, -420, 820])} fill="#f3d3c0" /><path d={sm([180, 800, 340, 740, 440, 860, 420, 1120, 200, 1120])} fill="#f3d3c0" />{[[-360, 720], [60, 900], [140, 700], [-60, 1040], [260, 700]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20 + (i % 3) * 8} fill={i % 2 ? '#f3d3c0' : '#3a302c'} />)}</g>
        <g transform={`rotate(${nd} 0 760)`}>
          {[-1, 1].map((s) => <g key={s}><Cut d={tube([s * 100, 410, s * 240, 440, s * 400, 410, s * 500, 290, s * 520, 170], [44, 46, 40, 26, 3])} f="#e6d3a8" /><path d={`M${s * 170} 440Q${s * 400} 450 ${s * 496} 270`} stroke="#a5854f" strokeWidth={8} fill="none" strokeLinecap="round" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${s * (180 + i * 40)} ${398 + Math.sin(i) * 4}q${s * 16} 36 0 ${76 - i * 3}`} stroke="#a5854f" strokeWidth={5} fill="none" />)}
            <Cut d={sm([s * 136, 480, s * 250, 490 + ear, s * 330, 560 + ear, s * 270, 600 + ear, s * 140, 550])} f={s > 0 ? '#3a302c' : '#f3d3c0'} /></g>)}
          <Cut d={sym([0, 360, 90, 372, 150, 460, 146, 600, 112, 740, 108, 850, 70, 920, 0, 932])} f="#f6d9c6" w={9} />
          <g clipPath="url(#fc)"><path d={sm([-170, 440, -60, 400, -30, 520, -70, 660, -170, 700])} fill="#3a302c" /><path d={sm([40, 350, 170, 380, 170, 480, 90, 490])} fill="#3a302c" /><path d={sm([60, 700, 130, 690, 130, 800, 70, 800])} fill="#3a302c" />{[[20, 560], [60, 620], [-10, 700], [30, 760], [-50, 780], [80, 560]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8 + (i % 3) * 4} fill="#3a302c" />)}</g>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 98} 560)`}><ellipse rx={32} ry={26} fill={WH} stroke={BK} strokeWidth={6} /><circle r={17} fill={s > 0 ? '#5a9ac0' : '#3a2010'} /><circle r={9} fill={BK} /><circle cx={-5} cy={-6} r={4} fill="#fff" />{bl > 0.05 && <ellipse rx={33} ry={27 * bl} fill={s > 0 ? '#f6d9c6' : '#3a302c'} />}</g>)}
          <path d={sym([0, 830, 90, 838, 102, 880, 66, 918, 0, 928])} fill="#e59a8b" stroke={BK} strokeWidth={6} />{[-1, 1].map((s) => <path key={s} d={sm([s * 24, 866, s * 54, 856, s * 64, 876, s * 40, 890])} fill={BK} />)}
          <path d="M-90 400Q0 350 90 400" stroke={RD} strokeWidth={16} fill="none" /><circle cy={376} r={22} fill={YL} stroke={BK} strokeWidth={5} />
        </g></g>
      <rect y={960} width={W} height={120} fill={BK} /><rect y={960} width={W} height={10} fill={YL} />{Array.from({length: 14}, (_, i) => { const P = 160, x = ((i * P + t * P * 2) % (14 * P)) - P; return <g key={i} transform={`translate(${x} 1024)`}><path d="M0 -44L44 0L0 44L-44 0Z" fill={i % 2 ? RD : YL} stroke={WH} strokeWidth={5} /><path d="M0 -20L20 0L0 20L-20 0Z" fill={i % 2 ? YL : RD} /><path d="M56 -30q24 30 0 60M104 -30q-24 30 0 60" stroke={WH} strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
    </Svg></AbsoluteFill>
  );
};
