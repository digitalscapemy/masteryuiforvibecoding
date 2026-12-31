import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pop art halftone: cermin depan kereta dalam hujan, wiper menyapu, saman berkumpul di bawah wiper setiap sapuan lalu ditiup angin. */
const K = '#141414', YE = '#ffd21f', CY = '#23b5e8', MG = '#ff3d7f', r = mulberry32(24);
const RAIN = Array.from({length: 46}, () => ({x: r() * 2100, p: r(), l: 60 + r() * 70, k: 2 + Math.floor(r() * 2)}));
const DROP = Array.from({length: 70}, () => ({x: 470 + r() * 980, y: 330 + r() * 330, s: 5 + r() * 13, p: r()}));
const GL = 'M430 690L560 330C580 290 610 276 650 274C850 258 1070 258 1270 274C1310 276 1340 290 1360 330L1490 690C1200 720 720 720 430 690Z';
const TK = Array.from({length: 5}, (_, i) => ({x: 720 + i * 118, a: [-14, 7, -5, 12, -9][i], c: ['#fff', YE, '#fff', MG, '#fff'][i]}));

export const W145WindshieldFines: React.FC = () => {
  const t = useT(), M = 5, s = t * M, n = Math.floor(s), u = s - n, sw = (1 - Math.cos(Math.PI * 2 * u)) / 2, an = -4 - sw * 104, blow = Math.max(0, (t - 0.86) / 0.14);
  const Wiper: React.FC<{x: number; l: number}> = ({x, l}) => <g transform={`translate(${x} 712) rotate(${an})`}><path d={`M0 0L${l * 0.55} -14L${l} -8`} stroke={K} strokeWidth={24} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${l * 0.12} -22H${l * 1.04}`} stroke={K} strokeWidth={17} strokeLinecap="round" /><path d={`M${l * 0.2} -24H${l}`} stroke="#fff" strokeWidth={4} /><circle r={24} fill={K} /><circle r={10} fill={CY} /></g>;
  return (
    <AbsoluteFill style={{background: YE}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="dc" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="13" cy="13" r="7.4" fill={CY} /></pattern><pattern id="dm" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="10" cy="10" r="5.6" fill={MG} /></pattern><pattern id="dk" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="4" fill={K} /></pattern><pattern id="dw" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="12" cy="12" r="6" fill="#fff" opacity=".7" /></pattern>
          <clipPath id="g"><path d={GL} /></clipPath>
        </defs>
        <rect width={W} height={H} fill={YE} /><path d={`M0 0H${W}V330L0 520Z`} fill="url(#dc)" /><path d={`M0 0H${W}V130L0 260Z`} fill={CY} /><path d={`M0 0H${W}V130L0 260Z`} fill="url(#dw)" opacity={0.5} />
        {[[200, 170, 1.2], [1640, 130, 1.35]].map(([x, y, q], i) => <path key={i} transform={`translate(${x + wave(t, 1, i / 2) * 26} ${y}) scale(${q})`} d="M-150 50C-210 50 -210 -20 -150 -24C-140 -90 -50 -100 -20 -50C10 -90 90 -80 100 -26C160 -30 170 50 110 50Z" fill="#fff" stroke={K} strokeWidth={9} strokeLinejoin="round" />)}
        <path d="M0 920H1920V1080H0Z" fill="#8b8b95" /><path d="M0 920H1920V1080H0Z" fill="url(#dk)" opacity={0.35} /><path d="M0 920H1920" stroke={K} strokeWidth={10} />
        {/* badan kereta */}
        <path d="M250 940C230 800 270 730 400 700L520 320C540 240 590 218 660 212C860 194 1060 194 1260 212C1330 218 1380 240 1400 320L1520 700C1650 730 1690 800 1670 940Z" fill={MG} stroke={K} strokeWidth={16} strokeLinejoin="round" />
        <path d="M320 800C300 850 296 900 300 932H700L560 780Z" fill="#fff" opacity={0.22} />
        {[430, 1490].map((x) => <g key={x}><circle cx={x} cy={846} r={70} fill="#fff" stroke={K} strokeWidth={13} /><circle cx={x} cy={846} r={43} fill={YE} stroke={K} strokeWidth={8} /><path d={`M${x - 24} ${822}q12 -18 34 -16`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        <rect x={610} y={810} width={700} height={76} rx={30} fill={K} />{Array.from({length: 12}, (_, i) => <rect key={i} x={640 + i * 54} y={824} width={30} height={48} rx={8} fill="#d9dde3" />)}<path d="M230 930H1690V990C1690 1010 1670 1016 1650 1016H270C250 1016 230 1010 230 990Z" fill="#e9edf2" stroke={K} strokeWidth={13} />{[330, 1410].map((x) => <rect key={x} x={x} y={950} width={180} height={34} rx={14} fill="url(#dk)" />)}
        {[[372, 610, -1], [1548, 610, 1]].map(([x, y, d]) => <path key={x} d={`M${x} ${y + 60}L${x + d * 40} ${y + 40}C${x + d * 110} ${y + 50} ${x + d * 130} ${y - 26} ${x + d * 90} ${y - 40}C${x + d * 40} ${y - 52} ${x + d * 10} ${y - 20} ${x + d * 14} ${y + 24}Z`} fill={MG} stroke={K} strokeWidth={12} strokeLinejoin="round" />)}
        {/* kaca */}
        <path d={GL} fill="#bfeafb" stroke={K} strokeWidth={16} strokeLinejoin="round" /><g clipPath="url(#g)"><path d="M430 700L900 250H1100L640 720Z" fill="#fff" opacity={0.6} /><path d="M700 720L1160 250H1230L780 720Z" fill="#fff" opacity={0.6} /><path d="M400 480H1520V720H400Z" fill="url(#dc)" opacity={0.6} />
          {[630, 1090].map((x) => <g key={x} stroke={K} strokeWidth={8} strokeLinejoin="round"><path d={`M${x + 78} 560V500M${x + 122} 560V500`} strokeWidth={9} /><rect x={x + 44} y={452} width={112} height={54} rx={14} fill="#f7a13d" /><rect x={x} y={552} width={200} height={190} rx={26} fill="#f7a13d" /><path d={`M${x + 50} 556V720M${x + 150} 556V720M${x + 50} 610H${x + 150}M${x + 50} 664H${x + 150}`} strokeWidth={5} /></g>)}<rect x={880} y={282} width={160} height={52} rx={20} fill={K} />
          {DROP.map((d, i) => { const v = (t * M + d.p) % 1, q = v < 0.55 ? 1 - v * 0.4 : Math.min(1, (v - 0.55) * 3); return <g key={i} transform={`translate(${d.x} ${d.y + v * 26}) scale(${q})`}><path d={`M0 ${-d.s * 1.6}C${d.s} ${-d.s * 0.3} ${d.s} ${d.s} 0 ${d.s}S${-d.s} ${-d.s * 0.3} 0 ${-d.s * 1.6}Z`} fill="#fff" stroke={K} strokeWidth={3} /></g>; })}
          {[[560, 395], [1010, 400]].map(([x, l], i) => <g key={i} transform={`translate(${x} 712)`}><path d={`M${Math.cos((an / 57.3)) * l * 0.4} ${Math.sin(an / 57.3) * l * 0.4}A${l * 0.4} ${l * 0.4} 0 0 1 ${l * 0.4} 0M${Math.cos(an / 57.3) * l * 0.85} ${Math.sin(an / 57.3) * l * 0.85}A${l * 0.85} ${l * 0.85} 0 0 1 ${l * 0.85} 0`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7 * sw} /></g>)}</g>
        {/* saman */}
        {TK.map((q, i) => { const on = n > i || (n === i && u > 0.72) ? 1 : 0, e = n === i ? Math.min(1, (u - 0.72) / 0.2) : 1, k = Math.max(0, blow * 1.35 - i * 0.07), fx = k * k * 1500, fy = -k * 620 + Math.sin(k * 9) * 40; return on && k < 1.25 ? <g key={i} transform={`translate(${q.x + fx} ${640 - (1 - e) * 260 + fy}) rotate(${q.a + (1 - e) * 60 + k * 300 + wave(t, 10, i * 0.2) * 1.6}) scale(${1 + (1 - e) * 0.6})`}><path d="M-52 -78H52V62L36 74L18 62L0 74L-18 62L-36 74L-52 62Z" fill={K} transform="translate(9 9)" /><path d="M-52 -78H52V62L36 74L18 62L0 74L-18 62L-36 74L-52 62Z" fill={q.c} stroke={K} strokeWidth={8} strokeLinejoin="round" /><rect x={-34} y={-58} width={68} height={16} fill={q.c === MG ? '#fff' : MG} stroke={K} strokeWidth={4} /><path d="M-34 -24H34M-34 -4H20M-34 16H34" stroke={K} strokeWidth={7} /><path d="M-10 32L10 50M10 32L-10 50" stroke={q.c === MG ? '#fff' : MG} strokeWidth={9} strokeLinecap="round" /></g> : null; })}
        <Wiper x={560} l={395} /><Wiper x={1010} l={400} />
        {RAIN.map((q, i) => { const v = (t * q.k * 3 + q.p) % 1, x = q.x - v * 220, y = -120 + v * 1260; return <path key={i} d={`M${x} ${y}l${-q.l * 0.2} ${q.l}`} stroke={i % 2 ? '#fff' : K} strokeWidth={i % 2 ? 7 : 5} strokeLinecap="round" />; })}
        <rect x={10} y={10} width={W - 20} height={H - 20} fill="none" stroke={K} strokeWidth={20} />
      </svg>
    </AbsoluteFill>
  );
};
