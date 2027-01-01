import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {Svg, mod, poly} from './kit0104';
/** Buku kanak: kapal terbang kertas melukis 2028 dengan jejak putus-putus di langit biru. */
const S0 = poly('M-60 860C40 900 150 690 190 480C220 300 430 280 430 430C430 570 270 630 200 740C300 690 400 770 520 730C610 670 560 540 620 420C690 290 850 330 840 520C830 710 710 780 650 680C590 540 690 380 830 400C940 420 920 540 990 460C1010 300 1230 280 1230 430C1230 570 1060 630 1000 740C1100 690 1190 770 1310 730C1430 680 1400 620 1510 540C1630 450 1650 300 1540 300C1430 300 1430 440 1540 520C1670 610 1640 760 1540 760C1420 760 1420 620 1530 540C1650 440 1780 420 1990 300', 4), N = S0.length;
const PTH = 'M' + S0.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L');
export const N0173PlaneTrail: React.FC = () => {
  const t = useT(), f = mod(t + 0.5), q = S0[Math.min(N - 1, Math.floor(f * (N - 1)))]; const cl = (x: number, y: number, s: number, o: number) => <g key={x + '' + y} transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-150 40C-190 40 -190 -14 -140 -16C-136 -66 -66 -82 -40 -44C-10 -104 84 -90 88 -28C140 -40 170 40 110 40Z" fill="#fff" /><path d="M-120 24C-60 34 40 34 112 22" stroke="#cfe6f4" strokeWidth={9} strokeLinecap="round" fill="none" /></g>;
  const OP = [[140, 220, 0.9], [620, 130, 0.6], [1110, 190, 0.8], [1640, 150, 0.95], [350, 880, 0.55], [1290, 900, 0.5]];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#58b4e8,#a6dcf5 62%,#e8f6ee)'}}>
      <Svg>
        <defs><pattern id="sk173" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(-32)"><path d="M0 5H26M4 17H22" stroke="#fff" strokeWidth={3} opacity={0.1} strokeLinecap="round" /></pattern></defs><rect width={W} height={H} fill="url(#sk173)" />
        <g transform="translate(1700 190)">{Array.from({length: 14}, (_, i) => <path key={i} d="M-9 -118L0 -168L9 -118Z" fill="#ffd45a" transform={`rotate(${(i + t) * (360 / 14)})`} />)}<circle r={92} fill="#ffe07a" /><circle r={70} fill="#ffd045" opacity={0.6} /></g>
        {OP.map(([x, y, s], i) => cl(x + 26 * wave(t, 1, i * 0.17), y + 8 * wave(t, 1, 0.3 + i * 0.2), s, 0.95))}
        <path d="M0 980C260 850 520 900 800 970C1120 880 1480 850 1920 960V1080H0Z" fill="#8ecf86" /><path d="M0 1030C340 930 700 990 1000 1030C1320 970 1620 960 1920 1030V1080H0Z" fill="#5fb06c" />
        {Array.from({length: 15}, (_, i) => { const x = 50 + i * 131, y = 1000 + 14 * Math.sin(i * 1.7); return <g key={i} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 1, i * 0.1)})`}><path d="M0 24V-8" stroke="#7a4f2c" strokeWidth={9} /><path d="M0 -100C34 -62 36 -20 0 -8C-36 -20 -34 -62 0 -100Z" fill={i % 3 ? '#3f9460' : '#f2a65a'} /></g>; })}
        <path d={PTH} fill="none" stroke="#2b7fb8" strokeWidth={22} strokeDasharray="34 30" strokeDashoffset={-64 * 4 * t} strokeLinecap="round" opacity={0.28} transform="translate(7 11)" /><path d={PTH} fill="none" stroke="#fff" strokeWidth={22} strokeDasharray="34 30" strokeDashoffset={-64 * 4 * t} strokeLinecap="round" />
        <g transform={`translate(${q.x} ${q.y}) rotate(${(q.a * 180) / Math.PI}) scale(1.25)`}><g opacity={0.25} transform="translate(8 16)"><path d="M84 0L-60 -52L-34 0L-60 52Z" fill="#1d4f7a" /></g><path d="M84 0L-64 -56L-36 -8Z" fill="#ffffff" stroke="#24557d" strokeWidth={5} strokeLinejoin="round" /><path d="M84 0L-36 -8L-46 30Z" fill="#c9dcec" stroke="#24557d" strokeWidth={5} strokeLinejoin="round" /><path d="M84 0L-24 14L-60 54Z" fill="#f3f9ff" stroke="#24557d" strokeWidth={5} strokeLinejoin="round" /></g>
      </Svg>
    </AbsoluteFill>
  );
};
