import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Kartun bertekstur: ayam betina berbuai dalam reban, ekor mengimbang, rakan menonton. */
const L = '#3f2a1f', TX = R(4, 260, (r) => [r() * W, r() * 860, r()]);
export const G0094HenSwing: React.FC = () => {
  const t = useT(), a = wave(t, 4) * 24, v = Math.cos(t * TAU * 4), px = 820, hop = Math.abs(wave(t, 4)) * 0;
  const hen = (c: string, d: string, lt: number) => <g stroke={L} strokeWidth={7} strokeLinejoin="round"><path d={sm([-110, -90, -190, -160 - v * 16, -200, -220 - v * 20, -150, -230 - v * 16, -130, -270 - v * 18, -90, -250 - v * 12, -70, -170])} fill={d} /><path d={sm([-130, -60, -120, -140, -50, -170, 10, -180, 40, -260, 90, -290, 140, -262, 140, -200, 120, -110, 70, -30, -20, -6, -100, -20])} fill={c} /><path d={sm([-90, -120, -20, -130, 30, -100 - Math.abs(v) * 10, 0, -50, -60, -46, -100, -80])} fill={d} /><path d={sm([62, -280, 58, -326, 86, -312, 100, -344, 120, -310, 146, -322, 140, -276])} fill="#dc3a2e" /><path d="M138 -250L184 -236L138 -222Z" fill="#f2b233" /><path d={sm([118, -214, 142, -216, 146, -176, 128, -168])} fill="#dc3a2e" /><circle cx={106} cy={-246} r={14} fill="#fff" /><circle cx={109 + lt} cy={-245} r={7} fill={L} stroke="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${30 + (i % 2) * 30} ${-180 + i * 24}q12 14 24 0`} strokeWidth={4.5} fill="none" />)}</g>;
  return (
    <AbsoluteFill style={{background: '#5f93a8'}}><Svg>
      <defs>{lg('wl', [[0, '#77aabd'], [1, '#4a7d93']])}{lg('ray', [[0, '#fff3c4', 0.5], [1, '#fff3c4', 0]], 0.4, 1)}{lg('wd', [[0, '#b9834f'], [1, '#8a5a32']])}</defs>
      {Array.from({length: 10}, (_, i) => <g key={i}><path d={`M0 ${i * 96}H1920V${i * 96 + 92}H0Z`} fill={i % 2 ? '#6b9fb3' : '#6298ad'} /><path d={`M0 ${i * 96 + 94}H1920`} stroke="#3a6478" strokeWidth={6} /></g>)}<path d={TX.map(([x, y, q]) => `M${x} ${y}q${40 + q * 60} ${q * 8 - 4} ${90 + q * 120} 0`).join('')} stroke="#3a6478" strokeWidth={2.6} opacity={0.3} fill="none" />
      <rect x={1380} y={150} width={370} height={330} fill="#bfe8f2" stroke="#fff6e2" strokeWidth={26} /><path d="M1380 400C1460 350 1560 400 1750 350V480H1380Z" fill="#7fbf6a" /><circle cx={1640} cy={230} r={42} fill="#fff0a8" /><path d="M1565 150V480M1380 315H1750" stroke="#fff6e2" strokeWidth={17} /><path d="M1393 163H1737V467L900 1080H380Z" fill="url(#ray)" opacity={0.4} />
      <path d="M0 66H1920V120H0Z" fill="url(#wd)" stroke={L} strokeWidth={7} /><path d="M40 84H700M760 100H1400M1460 84H1880" stroke={L} strokeWidth={4} opacity={0.4} />
      <rect y={880} width={W} height={200} fill="#d9a95a" />{R(6, 120, (r, i) => { const x = r() * W, y = 880 + r() * 190, q = r() * 3; return <path key={i} d={`M${x} ${y}l${Math.cos(q) * 70} ${Math.sin(q) * 16 - 8}`} stroke={i % 2 ? '#f2cf85' : '#a87a34'} strokeWidth={6} strokeLinecap="round" />; })}
      <path d="M1320 640H1900V880H1320Z" fill="#a5713f" stroke={L} strokeWidth={7} />{[1330, 1520, 1710].map((x, i) => <g key={x}><path d={`M${x + 12} 860V740A76 70 0 0 1 ${x + 166} 740V860Z`} fill="#4a2f1c" stroke={L} strokeWidth={6} />{i !== 1 && <g transform={`translate(${x + 86} ${870 - Math.max(0, wave(t, 4, i * 0.25)) * 7}) scale(${-0.56} .56)`}>{hen(i ? '#f2e3c6' : '#c9763a', i ? '#cdb58c' : '#98501f', (i ? 1 : -1) * v * 4)}</g>}<path d={`M${x + 6} 842H${x + 172}V880H${x + 6}Z`} fill="#c98f55" stroke={L} strokeWidth={6} />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${x + 16 + j * 32} 846q14 -24 30 -6`} stroke="#f2cf85" strokeWidth={7} fill="none" strokeLinecap="round" />)}</g>)}
      <ellipse cx={px + Math.sin(a * Math.PI / 180) * 600} cy={916} rx={220} ry={20} fill={L} opacity={0.24} />
      <g transform={`translate(${px} 100) rotate(${a})`}><path d="M-120 0V640M120 0V640" stroke={L} strokeWidth={17} /><path d="M-120 0V640M120 0V640" stroke="#e6cf9a" strokeWidth={9} strokeDasharray="17 7" /><path d="M-164 630H164V668H-164Z" fill="url(#wd)" stroke={L} strokeWidth={7} /><path d="M-30 634V606M30 634V606" stroke="#f2a22b" strokeWidth={14} /><path d="M-48 632h40M14 632h40" stroke="#f2a22b" strokeWidth={14} strokeLinecap="round" /><g transform={`translate(-10 ${612 - hop}) rotate(${-a * 0.5} 0 0) scale(1.16)`}>{hen('#f6ead2', '#c9a36b', v * 4)}</g></g>
      {[-120, 120].map((x) => <path key={x} d={`M${px + x - 22} 62h44v64h-44z`} fill="#6b4324" stroke={L} strokeWidth={6} />)}
      {R(9, 12, (r, i) => { const u = (t + r()) % 1, q = r(); return <path key={i} transform={`translate(${300 + r() * 900 + wave(t, 2, q) * 80} ${150 + u * 800}) rotate(${q * 360 + wave(t, 2, q) * 70})`} d="M-26 0Q0 -12 28 0Q0 11 -26 0Z" fill="#f6ead2" stroke={L} strokeWidth={2.5} opacity={Math.sin(u * Math.PI)} />; })}
    </Svg></AbsoluteFill>
  );
};
