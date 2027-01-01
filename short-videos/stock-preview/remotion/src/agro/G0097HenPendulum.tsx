import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Mainan kayu rakyat: lima ayam di atas dayung mematuk bergilir ditarik bebola bandul berpusing. */
export const G0097HenPendulum: React.FC = () => {
  const t = useT(), K = '#3a2012', q = t * TAU * 4, bx = Math.cos(q) * 210, by = Math.sin(q) * 70;
  const C = [['#c93a2c', '#fff2d6'], ['#fff2d6', '#2f6fa5'], ['#2f6fa5', '#f2b93a'], ['#f2b93a', '#c93a2c'], ['#3f8f5a', '#fff2d6']];
  const hen = (i: number) => { const a = -Math.PI / 2 + (i / 5) * TAU, x = 960 + Math.cos(a) * 330, y = 470 + Math.sin(a) * 120, d = Math.cos(q - a), pk = Math.max(0, d) ** 2, f = x < 960 - 5 ? 1 : x > 965 ? -1 : 1, s = 0.84 + Math.sin(a) * 0.14, [c, e] = C[i]; return [y, <g key={i} transform={`translate(${x} ${y}) scale(${s * f} ${s})`} stroke={K} strokeWidth={6} strokeLinejoin="round"><ellipse cx={6} cy={4} rx={74} ry={18} fill={K} opacity={0.25} stroke="none" /><path d="M-34 -50L-26 0M26 -50L20 0" stroke="#d98a2e" strokeWidth={13} /><path d={sm([-76, -60, -104, -130, -84, -168, -46, -120, 0, -116, 50, -120, 76, -84, 50, -40, -10, -28, -58, -34])} fill={c} /><path d={sm([-40, -96, 6, -100, 30, -74, 0, -52, -36, -60])} fill={e} /><circle cx={-4} cy={-76} r={8} fill={c} strokeWidth={4} /><path d="M-92 -146q12 -4 18 10M-84 -128q12 -2 16 10" strokeWidth={4} fill="none" />
    <g transform={`rotate(${-14 + pk * 82} 46 -96)`}><path d={sm([22, -84, 36, -150, 56, -190, 90, -192, 104, -166, 92, -136, 78, -86, 50, -66])} fill={c} /><path d={sm([54, -186, 54, -214, 72, -204, 82, -222, 96, -202, 98, -184])} fill="#c93a2c" /><path d="M102 -172L140 -162L102 -152Z" fill="#f2a93a" /><circle cx={82} cy={-170} r={8} fill={K} stroke="none" /><path d={`M34 -120q20 14 50 4`} stroke={e} strokeWidth={9} fill="none" /></g></g>, x + f * 60 * s, y - 20] as [number, React.ReactNode, number, number]; };
  const HN = [0, 1, 2, 3, 4].map(hen).sort((a, b) => a[0] - b[0]);
  return (
    <AbsoluteFill style={{background: '#2f6fa5'}}><Svg>
      <defs>{rg('b', [[0, '#5fa3cf'], [1, '#245a8a']], 0.5, 0.4, 0.8)}{rg('pd', [[0, '#f2cf95'], [0.8, '#dba860'], [1, '#b57f3c']])}{rg('bl', [[0, '#ff8a70'], [0.5, '#c93a2c'], [1, '#6b1410']], 0.36, 0.3, 0.75)}</defs><rect width={W} height={H} fill="url(#b)" />
      {Array.from({length: 7}, (_, j) => Array.from({length: 13}, (_, i) => <g key={j + '-' + i} transform={`translate(${i * 160 + (j % 2) * 80} ${j * 110 + 20}) rotate(${wave(t, 1, (i + j) * 0.1) * 8})`} opacity={0.22}>{[0, 90, 180, 270].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0Q-14 -16 0 -34Q14 -16 0 0Z" fill="#fff2d6" />)}</g>))}
      <path d="M0 860H1920V1080H0Z" fill="#8a4f28" /><path d="M0 860H1920V880H0Z" fill="#c98448" />{[930, 990, 1040].map((y) => <path key={y} d={`M0 ${y}Q960 ${y + 14} 1920 ${y}`} stroke="#5f3216" strokeWidth={4} opacity={0.5} fill="none" />)}<ellipse cx={980} cy={930} rx={520} ry={54} fill="#3a1c0a" opacity={0.4} />
      <path d="M1400 490L1860 560Q1900 580 1880 610L1850 626L1390 560Z" fill="#dba860" stroke={K} strokeWidth={8} /><path d="M1480 524L1820 578" stroke="#b57f3c" strokeWidth={6} /><circle cx={1838} cy={592} r={13} fill={K} />
      <path d="M460 480A500 190 0 0 0 1460 480V520A500 190 0 0 1 460 520Z" fill="#a56c2e" stroke={K} strokeWidth={8} /><ellipse cx={960} cy={480} rx={500} ry={190} fill="url(#pd)" stroke={K} strokeWidth={8} /><ellipse cx={960} cy={480} rx={440} ry={162} fill="none" stroke="#c93a2c" strokeWidth={9} />{Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU; return <circle key={i} cx={960 + Math.cos(a) * 468} cy={480 + Math.sin(a) * 175} r={7} fill={i % 2 ? '#2f6fa5' : '#fff2d6'} stroke={K} strokeWidth={2.5} />; })}
      <ellipse cx={960} cy={482} rx={110} ry={36} fill="#c93a2c" stroke={K} strokeWidth={6} /><ellipse cx={960} cy={476} rx={100} ry={30} fill="#fff2d6" />{R(4, 22, (r, i) => { const a = r() * TAU, e = Math.sqrt(r()); return <ellipse key={i} cx={960 + Math.cos(a) * e * 82} cy={474 + Math.sin(a) * e * 20} rx={8} ry={5} fill={i % 2 ? '#f2b93a' : '#d98a2e'} stroke={K} strokeWidth={2} />; })}
      {HN.map((h) => h[1])}
      {HN.map((h, i) => <path key={i} d={`M${960 + (h[2] - 960) * 0.5} ${560 + (h[0] - 470) * 0.3}Q${960 + bx * 0.3} 680 ${960 + bx} ${770 + by}`} stroke="#fff2d6" strokeWidth={4} fill="none" opacity={0.9} />)}
      <ellipse cx={970 + bx} cy={936} rx={70} ry={13} fill="#3a1c0a" opacity={0.4} /><circle cx={960 + bx} cy={810 + by} r={66} fill="url(#bl)" stroke={K} strokeWidth={7} /><path d={`M${960 + bx - 64} ${800 + by}Q${960 + bx} ${836 + by} ${960 + bx + 64} ${800 + by}`} stroke="#f2b93a" strokeWidth={10} fill="none" />
    </Svg></AbsoluteFill>
  );
};
