import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Cat air: anjing tidur dalam rumah anjing merah ketika hujan, air mengalir dari bumbung. */
const Wa: React.FC<{d: string; c: string; o?: number}> = ({d, c, o = 0.92}) => <g><path d={d} fill={c} opacity={o} /><path d={d} fill="none" stroke={mix(c, '#1f2f45', 0.45)} strokeWidth={6} opacity={0.5} strokeLinejoin="round" /></g>;
const RN = R(4, 150, (r) => [r() * 2100, r(), 4 + Math.floor(r() * 3), 30 + r() * 60, r()]), RP = R(5, 30, (r) => [r() * W, 900 + r() * 170, r(), 26 + r() * 60]), BL = R(7, 20, (r) => [r() * W, r() * 760, 160 + r() * 260, r()]);
export const G0109KennelRain: React.FC = () => {
  const t = useT(), br = wave(t, 2) * 7, ear = gate(t * 2, 0.5, 0.54, 0.58, 0.68) * wave(t, 20) * 9;
  const bush = (x: number, y: number, s: number, c: string, k: number) => <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>{R(k + 20, 9, (r, i) => <ellipse key={i} cx={(r() - 0.5) * 260} cy={-60 - r() * 130 + wave(t, 2, r()) * 3} rx={70 + r() * 40} ry={60 + r() * 30} fill={mix(c, '#ffffff', r() * 0.2)} opacity={0.6} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#e9eef0'}}><Svg>
      <defs>{lg('b', [[0, '#8fa9bd'], [0.6, '#cfdbdf'], [1, '#a9c0b0']])}{lg('pu', [[0, '#a9c3d2'], [1, '#7f9fb5']])}</defs><rect width={W} height={H} fill="url(#b)" opacity={0.85} />{BL.map(([x, y, r, q], i) => <ellipse key={i} cx={x + wave(t, 1, q) * 24} cy={y} rx={r} ry={r * 0.5} fill={q > 0.5 ? '#7f99ad' : '#f4f7f8'} opacity={0.14} />)}
      {bush(200, 800, 1.5, '#6f9a82', 1)}{bush(1180, 790, 1.2, '#7fa890', 2)}{bush(1660, 810, 1.6, '#5f8a74', 3)}<Wa d="M0 770C400 750 900 790 1400 760S1800 770 1920 760V1090H0Z" c="#8fb58a" />
      <ellipse cx={1330} cy={980} rx={520} ry={80} fill="url(#pu)" opacity={0.85} /><ellipse cx={240} cy={1030} rx={360} ry={56} fill="url(#pu)" opacity={0.8} />
      <ellipse cx={700} cy={940} rx={470} ry={50} fill="#3f5a5a" opacity={0.35} />
      <Wa d="M360 940V520L700 330L1040 520V940Z" c="#c2493c" /><path d="M360 620H1040M360 710H1040M360 800H1040M360 890H1040" stroke="#7a2420" strokeWidth={5} opacity={0.5} /><Wa d="M300 540L690 290L1100 540L1066 590L696 366L336 590Z" c="#5a6470" /><path d="M330 530L690 304L1076 540" stroke="#e9f2f5" strokeWidth={9} opacity={0.7} fill="none" strokeLinecap="round" />
      <path d="M500 940V700Q500 560 700 556Q900 560 900 700V940Z" fill="#3a1f24" /><path d="M500 940V700Q500 560 700 556Q900 560 900 700V940" stroke="#f0d9c0" strokeWidth={17} fill="none" opacity={0.9} /><path d="M640 420l60 -36l60 36l-14 44h-92z" fill="#f4e6d0" opacity={0.9} /><path d="M700 452c-22 -14 -16 -34 0 -22c16 -12 22 8 0 22z" fill="#c2493c" />
      <Wa d={sm([520, 936, 530, 830 - br, 610, 770 - br, 740, 764 - br, 850, 800 - br, 890, 880, 888, 936])} c="#c98f5a" /><path d={sm([610, 780 - br, 740, 772 - br, 800, 800 - br, 720, 850, 630, 840])} fill="#8a5a38" opacity={0.6} />
      <g transform={`translate(0 ${-br * 0.25})`}><Wa d={sm([560, 900, 570, 830, 630, 790, 720, 800, 760, 850, 764, 910, 700, 944, 610, 944])} c="#d9a46c" /><path d={sm([630, 870, 690, 860, 740, 890, 740, 930, 680, 944, 624, 930])} fill="#fdf3e2" opacity={0.95} /><Wa d={sm([576, 830, 540, 860 + ear, 530, 930 + ear * 0.5, 570, 940, 596, 880])} c="#8a5a38" /><Wa d={sm([736, 826, 780, 850 + ear, 796, 920 + ear * 0.5, 762, 936, 736, 880])} c="#8a5a38" /><path d={`M606 860q18 12 36 0M700 858q18 12 36 0`} stroke="#3a1f18" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={682} cy={894} rx={22} ry={15} fill="#2a1814" /><path d="M682 908v10q-14 10 -26 4M682 918q14 10 26 4" stroke="#3a1f18" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} cx={780 + u * 150 + Math.sin(u * 7) * 16} cy={840 - u * 260} r={9 + u * 24} fill="none" stroke="#fff" strokeWidth={6} opacity={Math.sin(u * Math.PI) * 0.8} />; })}
      {[[318, 590], [420, 540], [980, 534], [1084, 590], [540, 458], [860, 456]].map(([x, y], i) => [0, 1].map((j) => { const u = (t * 5 + i * 0.17 + j * 0.5) % 1, e = y + u * u * (950 - y); return <path key={i + '' + j} transform={`translate(${x} ${e}) scale(${Math.min(1, u * 8)})`} d="M0 -17C11 0 12 12 0 15C-12 12 -11 0 0 -17Z" fill="#dff0f6" stroke="#6f93a9" strokeWidth={3} />; }))}
      {RP.map(([x, y, p, r], i) => { const u = (t * 4 + p) % 1; return <g key={i} opacity={1 - u}><ellipse cx={x} cy={y} rx={r * (0.2 + u)} ry={r * 0.3 * (0.2 + u)} fill="none" stroke="#eef6f9" strokeWidth={5} />{u < 0.25 && <path d={`M${x} ${y}l-10 ${-26 * (1 - u * 4) - 6}M${x} ${y}l10 ${-26 * (1 - u * 4) - 6}`} stroke="#eef6f9" strokeWidth={4} strokeLinecap="round" />}</g>; })}
      <g transform="translate(1120 900)"><Wa d="M-76 -20H76L60 40H-60Z" c="#5f9ac2" /><ellipse cy={-20} rx={76} ry={17} fill="#dff0f6" stroke="#3f6f8f" strokeWidth={5} /><ellipse cy={-20} rx={20 + ((t * 5) % 1) * 46} ry={4 + ((t * 5) % 1) * 10} fill="none" stroke="#7fa9c2" strokeWidth={4} opacity={1 - (t * 5) % 1} /></g>
      {RN.map(([x, p, k, l, q], i) => { const u = (t * k + p) % 1, y = u * 1250 - 100; return <path key={i} d={`M${x - y * 0.16} ${y}l${-l * 0.16} ${l}`} stroke={q > 0.5 ? '#fff' : '#6f8fa8'} strokeWidth={2 + q * 2.4} opacity={0.5} strokeLinecap="round" />; })}
    </Svg></AbsoluteFill>
  );
};
