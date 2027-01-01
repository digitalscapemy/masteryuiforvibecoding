import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0230TromboncinoArch: React.FC = () => {
  const t = useT();
  const T = ({x, y, s, a, ph, c}: {x: number; y: number; s: number; a: number; ph: number; c: string[]}) => { const b = Math.abs(wave(t, 5, ph)), st = 1 + b * 0.1; return <g transform={`translate(${x} ${y - b * 34}) rotate(${a + wave(t, 5, ph) * 2.5}) scale(${s * (2 - st)} ${s * st})`}>
    <path d="M-60 -330C-180 -330 -190 -160 -120 -60C-60 20 -50 90 -78 170C-112 260 -60 340 30 340C124 340 168 250 130 170C96 96 60 40 0 -40C-60 -120 -76 -220 -10 -236C40 -246 50 -300 10 -322C-14 -334 -40 -332 -60 -330Z" fill={c[0]} />
    <path d="M-60 -330C-180 -330 -190 -160 -120 -60C-60 20 -50 90 -78 170C-112 260 -60 340 30 340C-20 310 -30 250 -4 180C24 100 10 40 -50 -50C-120 -150 -120 -300 -10 -322C-30 -332 -46 -331 -60 -330Z" fill={c[1]} />
    <path d="M-104 -200C-96 -130 -60 -70 -14 -4C40 70 64 130 84 210" stroke={c[2]} strokeWidth={9} strokeDasharray="34 18" strokeLinecap="round" fill="none" />
    <path d="M10 -322L64 -356L74 -318L30 -268Z" fill="#171717" /></g>; };
  return (
    <Svg bg="#f1e4c8">
      <rect x={1380} width={540} height={1080} fill="#d8392b" /><path d="M1380 540A540 540 0 0 1 840 1080H1380Z" fill="#171717" /><rect x={0} y={880} width={840} height={200} fill="#e2a92b" /><circle cx={1380} cy={300} r={230} fill="#e2a92b" /><path d="M1380 70A230 230 0 0 1 1380 530Z" fill="#171717" />
      {R(6).map((i) => { const q = fr(t * 2 + i / 6); return <circle key={i} cx={980} cy={720} r={70 + q * 560} fill="none" stroke={i % 2 ? '#d8392b' : '#171717'} strokeWidth={26 * (1 - q)} opacity={1 - q * q} />; })}
      {R(5).map((i) => <path key={i} d={`M80 ${610 + i * 34}C360 ${580 + i * 34 + wave(t, 1, i * 0.05) * 20} 600 ${650 + i * 34 - wave(t, 1, i * 0.05) * 20} 830 ${610 + i * 34}`} stroke="#171717" strokeWidth={5} fill="none" />)}
      {R(5).map((i) => { const u = fr(t + i / 5), x = 90 + u * 700, y = 680 + Math.sin(u * 11) * 46; return <g key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 5, i * 0.2) * 10})`} opacity={Math.min(1, u * 8, (1 - u) * 8)}><ellipse rx={27} ry={19} transform="rotate(-20)" fill={i % 2 ? '#d8392b' : '#171717'} /><path d="M23 -6V-112" stroke={i % 2 ? '#d8392b' : '#171717'} strokeWidth={8} />{i % 2 ? <path d="M23 -112q40 20 22 62" stroke="#d8392b" strokeWidth={10} fill="none" /> : null}</g>; })}
      <T x={1120} y={660} s={1.12} a={10} ph={0} c={['#f0cf72', '#d9a63a', '#8a6a1c']} /><T x={1480} y={640} s={1.0} a={-14} ph={0.25} c={['#9dc183', '#5f8f58', '#2f5636']} /><T x={1780} y={760} s={0.8} a={16} ph={0.1} c={['#f7ecd0', '#e2cf9c', '#a5884a']} />
      {R(10).map((i) => { const h = 26 + 84 * Math.abs(wave(t, 5, i * 0.13)) * (0.5 + (i * 7 % 5) / 8); return <rect key={i} x={70 + i * 76} y={1040 - h} width={48} height={h} fill={i % 3 ? '#171717' : '#d8392b'} />; })}
      <path d="M1380 0V1080" stroke="#171717" strokeWidth={10} />
    </Svg>
  );
};
