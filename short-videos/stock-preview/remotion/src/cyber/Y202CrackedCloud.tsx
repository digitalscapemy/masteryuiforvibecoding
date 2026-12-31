import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Awan storan papercut terbelah dua; kepingan kertas data gugur dari rekahan. */
const R = mulberry32(12);
const BITS = Array.from({length: 74}, () => ({p: R(), k: 1 + Math.floor(R() * 2), x: (R() - 0.5) * 90, d: (R() - 0.5) * 760, s: 16 + R() * 30, r: R() * 360, v: R() > 0.5 ? 1 : -1, c: Math.floor(R() * 5)}));
const COL = ['#ff7a66', '#ffc857', '#ffffff', '#2f6f9f', '#ff9d8a'];
const L = 'M960 250C930 170 800 150 730 235C640 190 530 250 530 345C420 350 370 440 410 520C430 590 510 610 570 605H905L948 545L900 480L965 420L915 345Z';
const RR = 'M960 250C1010 150 1180 140 1240 245C1340 215 1440 290 1425 385C1520 400 1560 480 1520 550C1490 600 1430 606 1390 605H905L948 545L900 480L965 420L915 345Z';
const hill = (y: number, a: number, k: number, p: number) => 'M-40 1080V' + y + Array.from({length: 51}, (_, i) => `L${i * 40 - 40} ${y + Math.sin((i / 48) * Math.PI * 2 * k + p) * a + Math.sin((i / 48) * Math.PI * 2 * (k * 2 + 1) + p * 2) * a * 0.35}`).join('') + 'V1080Z';

const Half: React.FC<{d: string; a: number; dx: number; dy: number; dir: number}> = ({d, a, dx, dy, dir}) => (
  <g transform={`translate(${dx} ${dy}) rotate(${a} 960 600)`}>
    {[4, 3, 2, 1, 0].map((i) => (
      <g key={i} transform={`translate(${dir * i * -3} ${i * 15}) translate(960 420) scale(${1 - i * 0.035}) translate(-960 -420)`}>
        <path d={d} fill="#0c3658" opacity={0.17} transform="translate(9 14)" />
        <path d={d} fill={['#ffffff', '#e4f1f8', '#bfdeed', '#8fc3dd', '#5d9fc4'][i]} />
      </g>
    )).reverse().reverse()}
  </g>
);

export const Y202CrackedCloud: React.FC = () => {
  const t = useT();
  const open = 26 + 16 * wave(t, 1) + 5 * wave(t, 3);
  const bob = wave(t, 1, 0.2) * 10;
  return (
    <AbsoluteFill style={{background: '#a9d8ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#6db9d9" /><stop offset="0.6" stopColor="#b8e1ea" /><stop offset="1" stopColor="#fde3cf" /></linearGradient>
          <pattern id="pp" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="#fff" strokeWidth="0.8" opacity="0.22" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        {/* matahari kertas berlapis */}
        {[330, 270, 215, 165].map((r, i) => <circle key={r} cx={1560} cy={250} r={r + wave(t, 1, i * 0.12) * 8} fill={['#c9e9ec', '#e2f0e2', '#fbeecb', '#ffdd8a'][i]} />)}
        {[[180, 210, 1], [1700, 560, 0.8], [330, 760, 0.7]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 34} ${y}) scale(${s})`}>
            <path d="M-150 34C-175 -8 -120 -30 -92 -18C-70 -66 10 -66 28 -22C70 -44 130 -18 122 18C140 20 146 34 140 40H-140Z" fill="#0c3658" opacity={0.14} transform="translate(8 12)" />
            <path d="M-150 34C-175 -8 -120 -30 -92 -18C-70 -66 10 -66 28 -22C70 -44 130 -18 122 18C140 20 146 34 140 40H-140Z" fill="#eff9fb" />
          </g>
        ))}
        {[[790, 46, 2, 0.4, '#7fc0c9'], [860, 40, 1, 2, '#4b9db3'], [930, 34, 3, 1, '#2f7a9a'], [1000, 26, 2, 3, '#1d587d']].map(([y, a, k, p, c], i) => (
          <g key={i} transform={`translate(${wave(t, 1, i * 0.2) * 9} 0)`}><path d={hill(y as number, a as number, k as number, p as number)} fill="#0c3658" opacity={0.2} transform="translate(0 -10)" /><path d={hill(y as number, a as number, k as number, p as number)} fill={c as string} /></g>
        ))}
        <g transform={`translate(0 ${bob})`}>
          {/* bahagian dalam bercahaya */}
          <path d={`M${960 - open} 262L${915 - open} 345L${965 - open} 420L${900 - open} 480L${948 - open} 545L${905 - open} 640H${905 + open}L${948 + open} 545L${900 + open} 480L${965 + open} 420L${915 + open} 345L${960 + open} 262Z`} fill="#ff6a55" />
          <path d={`M${960 - open * 0.5} 300L${925 - open * 0.5} 350L${962 - open * 0.5} 420L${908 - open * 0.5} 480L${945 - open * 0.5} 545L${915 - open * 0.5} 640H${915 + open * 0.5}L${945 + open * 0.5} 545L${908 + open * 0.5} 480L${962 + open * 0.5} 420L${925 + open * 0.5} 350L${960 + open * 0.5} 300Z`} fill="#ffc857" />
        </g>
        {BITS.map((b, i) => {
          const u = (b.p + t * b.k) % 1, s = b.s * Math.min(1, u * 7) * Math.min(1, (1 - u) * 8);
          const x = 925 + b.x * 0.6 + b.d * Math.pow(u, 0.8) + wave(t, b.k * 2, b.p) * 20, y = 560 + bob + u * u * 420 + u * 80;
          const sx = Math.cos((b.r + 720 * u) * Math.PI / 180);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${b.r + b.v * 360 * u})`}>
              <rect x={-s / 2 + 6} y={-s / 2 + 9} width={s} height={s} fill="#0c3658" opacity={0.2} />
              <rect x={(-s / 2) * Math.max(0.25, Math.abs(sx))} y={-s / 2} width={s * Math.max(0.25, Math.abs(sx))} height={s} fill={COL[b.c]} />
            </g>
          );
        })}
        <Half d={L} dx={-open} dy={bob} a={-open * 0.07} dir={1} />
        <Half d={RR} dx={open} dy={bob} a={open * 0.07} dir={-1} />
        {/* ikon garis pada awan: silinder data ringkas */}
        <g transform={`translate(${680 - open} ${430 + bob})`} fill="none" stroke="#5d9fc4" strokeWidth={9}><ellipse cy={-46} rx={58} ry={18} /><path d="M-58 -46V46C-58 70 58 70 58 46V-46M-58 0C-58 24 58 24 58 0" /></g>
        <g transform={`translate(${1235 + open} ${430 + bob})`} fill="none" stroke="#5d9fc4" strokeWidth={9} strokeLinejoin="round"><path d="M-62 -48H-14L4 -28H62V54H-62Z" /><path d="M-62 -6H62" /></g>
        <rect width={W} height={H} fill="url(#pp)" />
      </svg>
    </AbsoluteFill>
  );
};
