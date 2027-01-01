// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** anak panah terunjur pada cermin depan kereta | anak panah meluncur atas jalan | lebuh raya senja | POV | flat vektor | jingga, nila | atas */
export const U0404WindshieldArrows: React.FC = () => {
  const t = useT();
  const hz = 560, cv = (k) => 1000 + 150 * Math.pow(1 - k, 2) * 1.6, Y = (k) => hz + 380 * k * k;
  const wd = (k) => 10 + 640 * k * k;
  return (
    <AbsoluteFill style={{background: '#ff9a5c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#38256b,#8b3c84,#f0695f,#ffb05e,#ffd98a" /><LG id="rd" c="#6b4a7c,#2b2146" /><LG id="ds" c="#1a1430,#0b0817" /><LG id="hu" c="#6ff7e000,#6ff7e0" /></defs>
        <rect width={W} height={620} fill="url(#sk)" /><circle cx={1235} cy={500} r={86} fill="#fff0bd" />
        <path d="M0 520L180 420L330 490L520 360L700 500L860 440L1010 530L1240 470L1420 380L1600 480L1760 410L1920 500V620H0Z" fill="#6d3474" /><path d="M0 560L260 490L520 550L760 510L1000 560L1300 520L1560 560L1920 500V640H0Z" fill="#4a2865" />
        <rect y={hz} width={W} height={520} fill="#35205a" />
        <path d={pts([...A(21, (i) => [cv(i / 20) - wd(i / 20), Y(i / 20)]), ...A(21, (i) => [cv(1 - i / 20) + wd(1 - i / 20), Y(1 - i / 20)])])} fill="url(#rd)" />
        {[-0.93, 0.93].map((s) => <path key={s} d={pts([...A(21, (i) => [cv(i / 20) + s * wd(i / 20) - 1 - 9 * (i / 20) ** 2, Y(i / 20)]), ...A(21, (i) => [cv(1 - i / 20) + s * wd(1 - i / 20) + 1 + 9 * (1 - i / 20) ** 2, Y(1 - i / 20)])])} fill="#ffd98a" />)}
        {A(10, (i) => { const k = fr(i / 10 + t * 4), k2 = Math.min(1, k + 0.045); return [-0.33, 0.33].map((s) => <path key={`${i}${s}`} d={pts([[cv(k) + s * wd(k) - 1 - 6 * k * k, Y(k)], [cv(k) + s * wd(k) + 1 + 6 * k * k, Y(k)], [cv(k2) + s * wd(k2) + 1 + 7 * k2, Y(k2)], [cv(k2) + s * wd(k2) - 1 - 7 * k2, Y(k2)]])} fill="#fff" opacity={Math.min(0.9, k * 5)} />); })}
        {A(8, (i) => { const k = fr(i / 8 + t * 2), s = i % 2 ? 1 : -1, x = cv(k) + s * (wd(k) * 1.15 + 14), y = Y(k), h = 20 + 420 * k * k; return <g key={i} opacity={Math.min(1, k * 5, (1 - k) * 9)}><rect x={x - 2 - 5 * k} y={y - h} width={4 + 10 * k} height={h} fill="#1f1338" /><path d={`M${x} ${y - h}L${x - s * h * 0.35} ${y - h * 1.02}`} stroke="#1f1338" strokeWidth={3 + 8 * k} /><circle cx={x - s * h * 0.35} cy={y - h * 1.0} r={3 + 14 * k} fill="#ffe7a3" /></g>; })}
        {A(5, (i) => { const k = 0.3 + 0.55 * fr(i / 5 - t * 2), o = Math.sin(Math.PI * fr(i / 5 - t * 2)), w = wd(k) * 0.24, y = Y(k), h = 16 + 80 * k * k; return <path key={i} d={`M${cv(k) - w} ${y}L${cv(k) + w * 0.15} ${y - h * 0.85}L${cv(k) + w} ${y}L${cv(k) + w * 0.86} ${y + h * 0.5}L${cv(k) + w * 0.12} ${y - h * 0.3}L${cv(k) - w * 0.9} ${y + h * 0.5}Z`} fill="#6ff7e0" opacity={0.95 * o} />; })}
        <g fill="none" stroke="#6ff7e0" strokeWidth={6} opacity={0.85}><circle cx={560} cy={700} r={62} opacity={0.35} /><path d="M560 638A62 62 0 1 1 499 712" strokeDasharray={`${190 + 70 * wave(t, 1)} 400`} strokeLinecap="round" /><path d="M540 716L560 680L580 716" strokeLinejoin="round" /></g>
        {A(5, (i) => <rect key={i} x={1400 + i * 24} y={728 - 14 - i * 12} width={14} height={14 + i * 12} rx={4} fill="#6ff7e0" opacity={0.55 + 0.4 * wave(t, 2, -i * 0.12)} />)}
        <path d="M-10 0H130L40 1080H-10Z" fill="url(#ds)" /><path d="M1930 0H1790L1880 1080H1930Z" fill="url(#ds)" /><path d="M-10 940Q960 850 1930 940V1090H-10Z" fill="url(#ds)" /><path d="M330 1090Q520 930 760 930Q1000 930 1190 1090Z" fill="#06040f" /><path d="M360 1100A410 330 0 0 1 1160 1100" fill="none" stroke="#2c2447" strokeWidth={36} />
        <path d="M300 0L120 400M420 0L170 560" stroke="#fff" strokeWidth={26} opacity={0.06} />
      </svg>
    </AbsoluteFill>
  );
};
