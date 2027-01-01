// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** burung hantu dan burung pagi berkongsi dahan | satu tidur satu bangun bergilir | pokok separuh malam | depan | ukiran kayu | hitam, kuning | atas */
export const U0463OwlAndLark: React.FC = () => {
  const t = useT();
  const k = ss(0.1, 0.2, t) - ss(0.5, 0.6, t), br = wave(t, 3) * 3, Kk = '#17140f', Yy = '#f5c231', hat = (x, y, w, n, a, c) => A(n, (i) => <path key={i} d={`M${x + i * w / n} ${y}l${a} ${34}`} stroke={c} strokeWidth={6} />);
  const eye = (x, y, r, o, c1, c2) => <g><circle cx={x} cy={y} r={r} fill={c1} /><g transform={`translate(${x} ${y}) scale(1 ${Math.max(0.03, o)})`}><circle r={r * 0.58} fill={c2} /><circle cx={-r * 0.18} cy={-r * 0.2} r={r * 0.16} fill={c1} /></g>{o < 0.5 && <path d={`M${x - r * 0.62} ${y}q${r * 0.62} ${r * 0.5} ${r * 1.24} 0`} stroke={c2} strokeWidth={7} fill="none" />}</g>;
  return (
    <AbsoluteFill style={{background: '#f5c231'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill={Yy} /><path d="M0 0H960V1080H0Z" fill={Kk} />
        <g transform="translate(1560 300)">{A(20, (i) => <path key={i} d={`M-13 -150L0 ${-230 - 26 * (i % 2) - 14 * wave(t, 2, i / 20)}L13 -150Z`} fill={Kk} transform={`rotate(${i * 18 + 36 * t})`} />)}<circle r={128} fill={Kk} /><circle r={108} fill="#fff7dd" />{A(9, (i) => <path key={i} d={`M${-90 + i * 8} ${-60 + i * 18}h${150 - i * 9}`} stroke={Kk} strokeWidth={5} opacity={0.55} />)}</g>
        <g transform="translate(330 290)"><circle r={116} fill={Yy} /><circle cx={48} cy={-24} r={100} fill={Kk} />{A(8, (i) => <path key={i} d={`M${-104 + i * 5} ${-26 + i * 15}h${22 + i * 3}`} stroke={Kk} strokeWidth={5} />)}</g>
        {A(20, (i) => { const r = mulberry32(i + 12), s = (0.6 + r()) * (1 + 0.25 * wave(t, 2, r())); return <path key={i} d="M0 -18L5 -5L18 0L5 5L0 18L-5 5L-18 0L-5 -5Z" fill={Yy} transform={`translate(${40 + r() * 880} ${40 + r() * 560}) scale(${s})`} />; })}
        {A(5, (i) => <path key={i} d={`M${1180 + i * 150 + 40 * wave(t, 1, i / 5)} ${560 + (i % 2) * 60}q40 -34 80 0q40 -34 90 4`} stroke={Kk} strokeWidth={9} fill="none" strokeLinecap="round" />)}
        <path d="M0 830Q480 780 960 815V880Q480 850 0 910Z" fill={Yy} /><path d="M960 815Q1440 850 1920 790V862Q1440 920 960 880Z" fill={Kk} />{A(24, (i) => <path key={i} d={`M${20 + i * 40} ${846 - Math.sin(i / 24 * 3) * 22}q20 -6 34 0`} stroke={Kk} strokeWidth={5} fill="none" />)}{A(24, (i) => <path key={i} d={`M${975 + i * 40} ${846 + Math.sin(i / 24 * 3) * 20}q20 6 34 0`} stroke={Yy} strokeWidth={5} fill="none" />)}
        {A(7, (i) => <path key={i} d={`M${60 + i * 120} ${852 - i * 4}q10 60 -20 96q-34 -30 20 -96`} fill={Yy} transform={`rotate(${5 * wave(t, 1, i / 7)} ${60 + i * 120} ${852 - i * 4})`} />)}{A(7, (i) => <path key={i} d={`M${1100 + i * 120} ${866 - i * 4}q10 60 -20 96q-34 -30 20 -96`} fill={Kk} transform={`rotate(${5 * wave(t, 1, i / 7)} ${1100 + i * 120} ${866 - i * 4})`} />)}
        <g transform={`translate(700 ${800 + br * k}) rotate(${-4 * (1 - k)})`}><path d="M-150 0Q-190 -190 -130 -290L-140 -370L-60 -322Q0 -336 60 -322L140 -370L130 -290Q190 -190 150 0Q0 50 -150 0Z" fill={Yy} /><path d="M-118 -20Q-150 -160 -96 -200Q0 -160 96 -200Q150 -160 118 -20Q0 20 -118 -20Z" fill={Kk} />{A(4, (r) => A(5 - (r % 2), (i) => <path key={`${r}${i}`} d={`M${-84 + i * 42 + (r % 2) * 21} ${-146 + r * 36}q-17 26 0 34q17 -8 0 -34`} fill={Yy} />))}{eye(-60, -246, 54, k, Kk, Yy)}{eye(60, -246, 54, k, Kk, Yy)}<path d="M-16 -226H16L0 -184Z" fill={Kk} /><path d="M-60 16v34M-30 20v34M30 20v34M60 16v34" stroke={Yy} strokeWidth={13} strokeLinecap="round" /></g>
        <g transform={`translate(1260 ${832 + br * (1 - k)}) rotate(${-10 * k})`}><path d="M120 -60L270 -96L256 -34L120 -10Z" fill={Kk} /><path d="M-150 -150Q-140 -236 -50 -226L-36 -262L0 -222Q150 -160 150 -60Q90 20 -40 10Q-140 -20 -150 -150Z" fill={Kk} /><path d="M-10 -140Q110 -120 160 -40Q60 -20 -6 -70Z" fill={Yy} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${10 + i * 26} ${-122 + i * 14}q30 20 20 54`} stroke={Kk} strokeWidth={7} fill="none" />)}{eye(-92, -164, 34, 1 - k, Yy, Kk)}<path d={`M-146 -168L-212 ${-160 - 16 * (1 - k) * Math.max(0, wave(t, 6))}L-148 -138Z`} fill={Kk} /><path d={`M-146 -150L-204 ${-148 + 14 * (1 - k) * Math.max(0, wave(t, 6))}L-144 -128Z`} fill={Kk} /><path d="M-30 8v34M0 10v34" stroke={Kk} strokeWidth={12} strokeLinecap="round" /></g>
        {[0, 1, 2].map((i) => { const u = fr(t * 2 + i / 3), o = Math.sin(Math.PI * u) * (1 - k); return <path key={i} d={`M${1000 - u * 90} ${590 - u * 130}v-40q20 -2 26 14`} stroke={Kk} strokeWidth={8} fill="none" opacity={o * 0} />; })}
      </svg>
    </AbsoluteFill>
  );
};
