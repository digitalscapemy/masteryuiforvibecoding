import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Vektor rata ceria: pam tangan mengepam belon berbentuk syiling, makin besar setiap hayunan, kemudian lepas angin. */
const IN = '#2b1b4a', X = 1200, KY = 852;
export const W156PumpCoinBalloon: React.FC = () => {
  const t = (useT() + 0.62) % 1, K = 6, T1 = 0.74, s = Math.min(K, (t / T1) * K), n = Math.floor(s), u = s - n, run = t < T1, down = run ? (u < 0.45 ? u / 0.45 : 1 - (u - 0.45) / 0.55) : 0, fill = run ? n + (u < 0.45 ? (u / 0.45) ** 1.5 : 1) : K, bo = run && u > 0.4 ? Math.sin((u - 0.4) * 26) * Math.exp(-(u - 0.4) * 9) * 0.05 : 0;
  const df = run ? 0 : (t - T1) / (1 - T1), lv = (run ? fill / K : 1 - (df * df * (3 - 2 * df))) + bo, R = 118 + lv * 236, sw = wave(t, 2) * 3 + (df > 0 ? Math.sin(df * 60) * (1 - df) * 7 : 0), cy = KY - 40 - R;
  const star = (q: number) => Array.from({length: 10}, (_, i) => { const a = (i / 10) * TAU, k = i % 2 ? q * 0.44 : q; return `${i ? 'L' : 'M'}${Math.sin(a) * k} ${-Math.cos(a) * k}`; }).join('') + 'Z';
  return (
    <AbsoluteFill style={{background: '#ff9ec0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ffa3c4" /><circle cx={X} cy={500} r={560} fill="#ffb7d1" /><circle cx={X} cy={500} r={430} fill="#ffcade" />
        {Array.from({length: 13}, (_, i) => { const x = 90 + ((i * 397) % 1800), y = 90 + ((i * 211) % 700); return <g key={i} transform={`translate(${x} ${y}) rotate(${t * 90 + i * 30})`} opacity={0.7}>{i % 3 ? <circle r={9} fill={i % 2 ? '#fff' : '#ffd84a'} /> : <path d="M-14 0H14M0 -14V14" stroke="#fff" strokeWidth={8} strokeLinecap="round" />}</g>; })}
        <path d="M0 890H1920V1080H0Z" fill="#7c5cd6" /><rect y={890} width={W} height={13} fill="#a88cf2" />
        <ellipse cx={X} cy={914} rx={R * 0.9} ry={20} fill="#4a32a0" opacity={0.6} /><ellipse cx={560} cy={930} rx={230} ry={20} fill="#4a32a0" opacity={0.6} />
        {/* hos */}
        <path d={`M640 880C760 ${960 + down * 14} 900 840 1010 900S1160 930 ${X} ${KY + 34}`} stroke={IN} strokeWidth={36} fill="none" strokeLinecap="round" /><path d={`M640 880C760 ${960 + down * 14} 900 840 1010 900S1160 930 ${X} ${KY + 34}`} stroke="#33c3c9" strokeWidth={21} fill="none" strokeLinecap="round" />{run && u < 0.6 && <path d={`M640 880C760 ${960 + down * 14} 900 840 1010 900S1160 930 ${X} ${KY + 34}`} stroke="#b7f5f2" strokeWidth={30} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray="7 200" strokeDashoffset={-(u / 0.6) * 100} />}
        {/* pam */}
        <g stroke={IN} strokeWidth={11} strokeLinejoin="round"><path d="M400 920Q400 892 430 892H690Q720 892 720 920Z" fill="#ffd84a" /><g transform={`translate(0 ${down * 176})`}><rect x={546} y={352} width={28} height={300} fill="#e9e4f7" /><rect x={420} y={318} width={280} height={50} rx={25} fill="#ff5b6e" /><path d="M448 334H640" stroke="#ffb0b8" strokeWidth={9} strokeLinecap="round" /></g><rect x={500} y={566} width={120} height={330} rx={16} fill="#33c3c9" /><path d="M522 600V860" stroke="#b7f5f2" strokeWidth={13} strokeLinecap="round" /><rect x={486} y={552} width={148} height={42} rx={14} fill="#ffd84a" />{[660, 720, 780].map((y) => <path key={y} d={`M584 ${y}H620`} strokeWidth={8} />)}</g>
        {/* belon */}
        <g transform={`rotate(${sw} ${X} ${KY})`}>
          <path d={`M${X - 30} ${KY + 26}L${X} ${KY - 34}L${X + 30} ${KY + 26}Z`} fill="#f09a1a" stroke={IN} strokeWidth={11} strokeLinejoin="round" />
          <g transform={`translate(${X} ${cy}) scale(${R / 300})`}><circle r={300} fill="#ffc62e" stroke={IN} strokeWidth={(12 * 300) / R} /><path d="M120 -260A290 290 0 0 1 60 284A330 330 0 0 0 120 -260Z" fill="#f09a1a" /><circle r={234} fill="none" stroke="#f09a1a" strokeWidth={20} strokeDasharray="4 41" strokeLinecap="round" transform={`rotate(${t * 30})`} /><circle r={196} fill="#ffdb6b" stroke="#f09a1a" strokeWidth={12} /><path d={star(126)} fill="#f09a1a" /><path d="M-240 -110A265 265 0 0 1 -110 -240" stroke="#fff" strokeWidth={34} fill="none" strokeLinecap="round" /><circle cx={-252} cy={-52} r={17} fill="#fff" /></g>
        </g>
        {run && u > 0.4 && u < 0.8 && Array.from({length: 10}, (_, i) => { const a = Math.PI * (1.02 + i * 0.107), q = (u - 0.4) / 0.4; return <path key={i} d={`M${X + Math.cos(a) * (R + 34 + q * 40)} ${cy + Math.sin(a) * (R + 34 + q * 40)}l${Math.cos(a) * 52 * (1 - q)} ${Math.sin(a) * 52 * (1 - q)}`} stroke={IN} strokeWidth={13 * (1 - q)} strokeLinecap="round" />; })}
        {df > 0 && Array.from({length: 8}, (_, i) => { const q = (df * 4 + i / 8) % 1; return <circle key={i} cx={X + 50 + q * 260} cy={KY + 10 - q * 80 + (i % 3) * 30} r={(12 + (i % 3) * 8) * (0.5 + q)} fill="#fff" stroke={IN} strokeWidth={6} opacity={(1 - q) * Math.min(1, df * 8) * Math.min(1, (1 - df) * 6)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
