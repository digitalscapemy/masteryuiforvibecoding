import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, wave} from '../lib';
import {Dig, Svg, mix, mod, sm, word} from './kit0104';
/** Mesin taip antik: kekunci bulat 2, 0, 2, 8 ditekan bergilir, yang lain kosong. */
const D = [0, 1, 2, 3].map((i) => word({txt: '2028'[i], font: 'round', cx: 0, y: -62, h: 118}));
export const N0133TypewriterKeys: React.FC = () => {
  const t = useT(), pr = (i: number) => { const q = mod(t * 2 - i * 0.16 + 0.38); return q < 0.05 ? q / 0.05 : 1 - sm(0.05, 0.2, q); };
  const key = (x: number, y: number, r: number, d: number, i: number, id: string) => <g key={id}>
    <path d={`M${x - 10} ${y + r * 0.5 + d}L${x - 16} ${y + 230}H${x + 16}L${x + 10} ${y + r * 0.5 + d}Z`} fill="url(#lev)" stroke="#0c0d10" strokeWidth={3} />
    <g transform={`translate(${x} ${y + d})`}><ellipse cy={r * 0.3} rx={r * 1.04} ry={r * 0.93} fill="#050608" opacity={0.65} /><ellipse cy={r * 0.15} rx={r} ry={r * 0.9} fill="#4d5560" /><ellipse rx={r} ry={r * 0.9} fill="url(#nk)" /><ellipse rx={r * 0.86} ry={r * 0.77} fill={i >= 0 ? '#f7efdc' : '#17191e'} stroke="#2a2d33" strokeWidth={3} />{i >= 0 ? <><Dig g={D[i]} w={22} c="#15171b" /></> : <circle r={r * 0.13} fill="#caa75a" />}<path d={`M${-r * 0.66} ${-r * 0.22}A${r * 0.74} ${r * 0.66} 0 0 1 ${r * 0.3} ${-r * 0.56}`} stroke="#fff" strokeWidth={r * 0.11} strokeLinecap="round" fill="none" opacity={i >= 0 ? 0.7 : 0.35} /></g></g>;
  return (
    <AbsoluteFill style={{background: '#2b1a12'}}>
      <Svg>
        <defs><linearGradient id="nk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.3" stopColor="#9aa4b0" /><stop offset="0.55" stopColor="#f2f5f8" /><stop offset="0.8" stopColor="#6b7480" /><stop offset="1" stopColor="#c9d0d8" /></linearGradient><linearGradient id="lev" x1="0" x2="1"><stop offset="0" stopColor="#3a4049" /><stop offset="0.4" stopColor="#aab2bd" /><stop offset="1" stopColor="#2a2e35" /></linearGradient><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b3f48" /><stop offset="0.12" stopColor="#1b1d22" /><stop offset="1" stopColor="#08090b" /></linearGradient><linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#50545c" /><stop offset="0.35" stopColor="#1c1e22" /><stop offset="1" stopColor="#0a0b0d" /></linearGradient></defs>
        {Array.from({length: 10}, (_, i) => <path key={i} d={`M0 ${i * 112 + 20}Q500 ${i * 112 - 10} 1000 ${i * 112 + 30}T1920 ${i * 112 + 14}`} stroke="#3c2519" strokeWidth={34} fill="none" />)}
        <rect x={610} y={-60} width={700} height={190} fill="#fbf6e8" /><path d="M610 130H1310" stroke="#d9ceb4" strokeWidth={4} /><path d="M700 40H1120M700 76H1010" stroke="#cabfa6" strokeWidth={7} />
        <rect x={250} y={110} width={1420} height={74} rx={26} fill="url(#rl)" /><rect x={170} y={124} width={84} height={46} rx={10} fill="url(#nk)" /><rect x={1666} y={124} width={84} height={46} rx={10} fill="url(#nk)" />
        <path d="M200 190H1720L1850 560H70Z" fill="url(#bd)" stroke="#000" strokeWidth={5} /><path d="M300 214H1620" stroke="#caa75a" strokeWidth={5} /><path d="M620 236A340 190 0 0 0 1300 236Z" fill="#050608" stroke="#caa75a" strokeWidth={4} />
        {Array.from({length: 27}, (_, i) => { const a = Math.PI * (0.06 + (i / 26) * 0.88), hit = [7, 11, 15, 19].indexOf(i), k = hit >= 0 ? pr(hit) : 0, r1 = mix(300, 60, k); return <path key={i} d={`M${960 + Math.cos(a) * 64} ${250 + Math.sin(a) * 36}L${960 + Math.cos(a) * r1} ${250 + Math.sin(a) * r1 * 0.52 - k * 88}`} stroke={hit >= 0 ? '#e8edf2' : '#77818d'} strokeWidth={hit >= 0 ? 10 : 7} strokeLinecap="round" />; })}
        <path d="M70 560H1850L1920 700V1090H0V700Z" fill="#0c0d10" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => key(160 + i * 160, 470, 46, 0, -1, `a${i}`))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i > 1 && i < 6 ? null : key(130 + i * 237, 690, 78, 0, -1, `b${i}`)))}
        {[0, 1, 2, 3].map((i) => key(487 + i * 315, 680, 136, pr(i) * 46, i, `c${i}`))}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => key(130 + i * 237, 935, 70, 0, -1, `d${i}`))}
        <path d={`M0 0H1920V1080H0Z`} fill="#ffd9a0" opacity={0.035 + 0.02 * wave(t, 1)} />
      </Svg>
    </AbsoluteFill>
  );
};
