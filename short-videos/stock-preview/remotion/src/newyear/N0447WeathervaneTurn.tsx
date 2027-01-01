import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, lerp, mix, Svg} from './N0401Kit';

/** Linocut: ayam jantan pada penunjuk angin berpaling (lebar cos) bila ribut bertukar cerah; jalur ukiran langit ikut angin. */
const INK = '#14213f', PAP = '#f2ead4';
const GOU = (() => { const r = mulberry32(6); return Array.from({length: 130}, () => [r() * 1920, r() * 760, 50 + r() * 170, 3 + r() * 6]); })();
export const N0447WeathervaneTurn: React.FC = () => {
  const t = fr(useT() + 0.5), c = ez(t, 0.08, 0.32) * (1 - ez(t, 0.72, 0.96)), ov = t > 0.3 && t < 0.5 ? 16 * Math.exp(-(t - 0.3) * 26) * Math.sin((t - 0.3) * 90) : 0, yaw = ((180 * c + ov + (1 - c) * 9 * wave(t, 9) + c * 4 * wave(t, 2)) * Math.PI) / 180, sx = Math.cos(yaw), X = 1330, sky = mix('#3a5f96', '#f2b53c', c), dirn = lerp(-1, 1, c);
  const arrow = (a: number, l: number) => { const p = l * Math.cos(a); return p; };
  return (
    <Svg bg={PAP}>
      <rect width={1920} height={1080} fill={sky} />
      <g opacity={c}><circle cx={430} cy={330} r={150} fill={PAP} /><circle cx={430} cy={330} r={122} fill="#e8622c" />{Array.from({length: 28}, (_, i) => <path key={i} d="M-9 -178L0 -290L9 -178Z" fill={i % 2 ? PAP : '#e8622c'} transform={`translate(430 330) rotate(${i * (360 / 28) + (360 / 14) * t})`} />)}</g>
      {GOU.map(([x, y, l, w], i) => { const v = (x + dirn * 0 + 1920 * fr(t * 2 * (i % 2 ? 1 : 2)) * 1) % 1920; return <path key={i} d={`M${v} ${y}q${l / 2} ${-9 * (i % 3)} ${l} 0`} stroke={i % 3 ? PAP : INK} strokeWidth={w} strokeLinecap="round" fill="none" opacity={(0.55 - 0.25 * c) * Math.min(1, v / 200, (1920 - v) / 200)} />; })}
      <g opacity={1 - c} transform={`translate(${-500 * c} ${-90 * c})`}>{[[360, 200, 1.25], [820, 130, 1], [60, 330, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 24 * wave(t, 2, i * 0.3)} ${y}) scale(${s})`}><path d="M-210 60Q-250 -10 -160 -30Q-150 -110 -50 -96Q10 -160 100 -96Q200 -110 200 -24Q260 10 210 60Z" fill={INK} /><path d="M-170 34Q-60 14 20 34T190 30M-120 -20Q-50 -50 0 -24M50 -60Q110 -70 140 -34M-180 52H180" stroke={PAP} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}{Array.from({length: 46}, (_, i) => { const v = fr(i * 0.618 + t * 5); return <path key={i} d={`M${60 + ((i * 97) % 1000) - 90 * v} ${280 + 560 * v}l-16 52`} stroke={PAP} strokeWidth={6} strokeLinecap="round" opacity={0.9 * Math.sin(Math.PI * v)} />; })}<path d="M560 250L500 420H560L510 590L640 380H576L630 250Z" fill="#f2b53c" stroke={INK} strokeWidth={8} opacity={wave(t, 7) > 0.75 && c < 0.3 ? 1 : 0} /></g>
      <g opacity={c}>{[0, 1].map((i) => <path key={i} d="M0 0q40 -50 90 -20q60 -50 110 6q50 0 46 34h-250q-20 -8 4 -20Z" transform={`translate(${800 + i * 200 + 60 * wave(t, 1, i * 0.4)} ${150 + i * 150}) scale(${1 - i * 0.25})`} fill={PAP} />)}</g>
      <path d="M0 860Q300 760 640 830T1100 800V1080H0Z" fill={mix('#1f3b6b', '#3f7d4a', c)} />{Array.from({length: 22}, (_, i) => <path key={i} d={`M${-40 + i * 56} 1080Q${40 + i * 50} 940 ${90 + i * 48} ${850 - (i % 5) * 4}`} stroke={i % 2 ? PAP : INK} strokeWidth={5} fill="none" opacity={0.7} />)}
      {/* bangsal */}
      <path d="M960 1080V880L1330 660L1760 880V1080Z" fill="#b8321f" /><path d="M900 900L1330 640L1820 900L1796 940L1330 700L926 940Z" fill={INK} />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${990 + i * 46} 1080V${Math.max(870 - (i < 8 ? i * 25 : (16 - i) * 22), 720) + 40}`} stroke={INK} strokeWidth={6} />)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M${950 + i * 36} ${884 - i * 21}l16 18M${1710 - i * 36} ${874 - i * 19}l-14 18`} stroke={PAP} strokeWidth={6} />)}<path d="M1270 1080V950H1390V1080Z" fill={PAP} /><path d="M1270 950L1390 1080M1390 950L1270 1080" stroke={INK} strokeWidth={9} />
      <path d="M1262 690L1300 590H1360L1398 690Z" fill={PAP} stroke={INK} strokeWidth={10} /><path d="M1246 600L1330 540L1414 600Z" fill={INK} />
      <path d={`M${X} 560V250`} stroke={INK} strokeWidth={18} /><circle cx={X} cy={470} r={22} fill="#f2b53c" stroke={INK} strokeWidth={8} />{[0, 1].map((i) => { const l = arrow(0.5 + i * Math.PI / 2, 120); return <g key={i}><path d={`M${X - l} ${430 + 14 * (i ? 1 : -1)}L${X + l} ${430 - 14 * (i ? 1 : -1)}`} stroke={INK} strokeWidth={10} />{[-1, 1].map((s) => <circle key={s} cx={X + s * l} cy={430 - s * 14 * (i ? 1 : -1)} r={15} fill={PAP} stroke={INK} strokeWidth={7} />)}</g>; })}
      <g transform={`translate(${X} 300) scale(${Math.abs(sx) < 0.05 ? 0.05 * Math.sign(sx || 1) : sx} 1)`}>
        <path d="M-270 40H250" stroke={INK} strokeWidth={16} /><path d="M250 6L330 40L250 74Z" fill="#f2b53c" stroke={INK} strokeWidth={9} /><path d="M-270 40L-330 -4H-280L-236 40L-280 84H-330Z" fill="#f2b53c" stroke={INK} strokeWidth={9} />
        <path d="M-20 34Q-110 10 -130 -60Q-210 -60 -196 -170Q-150 -250 -90 -190Q-130 -180 -124 -130Q-60 -60 20 -100Q40 -170 50 -214Q66 -262 116 -258Q150 -250 152 -214L190 -196L150 -180Q140 -60 70 0Q50 30 30 36Z" fill={INK} /><path d="M70 -252Q66 -300 92 -290Q96 -320 120 -296Q146 -312 142 -262Q106 -270 70 -252Z" fill="#e8622c" stroke={INK} strokeWidth={6} /><path d="M140 -182Q160 -150 138 -138Q122 -150 128 -180Z" fill="#e8622c" /><circle cx={116} cy={-222} r={9} fill={PAP} />
        <path d="M-60 -40Q0 -10 60 -50Q40 10 -20 8Q-56 -4 -60 -40Z" fill="#f2b53c" /><path d="M-40 -28Q0 -6 44 -30M-28 -12Q0 2 24 -10M-176 -160Q-160 -120 -120 -90M-150 -180Q-140 -140 -110 -116M70 -160Q90 -120 84 -80" stroke={PAP} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      <rect x={16} y={16} width={1888} height={1048} fill="none" stroke={PAP} strokeWidth={32} /><rect x={38} y={38} width={1844} height={1004} fill="none" stroke={INK} strokeWidth={8} />{0 * TAU}
    </Svg>
  );
};
