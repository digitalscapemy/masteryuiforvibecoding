import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0245LeekTrench: React.FC = () => {
  const t = useT();
  const st = {fill: 'none', stroke: '#fff8e6', strokeWidth: 4, strokeDasharray: '14 10', strokeLinecap: 'round' as const, strokeOpacity: 0.85};
  const X = R(9).map((i) => 110 + i * 212), hy = (i: number) => 760 - 190 * hold(t - i * 0.045 + 0.2, 0.05, 0.4, 0.6, 0.95);
  const top = (d: number) => 'M-40 ' + (820 + d) + R(9).map((i) => `C${X[i] - 106} ${820 + d} ${X[i] - 92} ${hy(i) + d} ${X[i]} ${hy(i) + d}S${X[i] + 106} ${820 + d} ${X[i] + 106} ${820 + d}`).join('') + 'L1960 ' + (820 + d);
  return (
    <Svg>
      <defs>
        <pattern id="a" width={40} height={40} patternUnits="userSpaceOnUse"><rect width={40} height={40} fill="#bcdcf0" /><rect width={20} height={40} fill="#8dbfe0" opacity={0.5} /><rect width={40} height={20} fill="#8dbfe0" opacity={0.5} /></pattern>
        <pattern id="b" width={46} height={46} patternUnits="userSpaceOnUse"><rect width={46} height={46} fill="#f6e3c5" /><circle cx={12} cy={12} r={6} fill="#e58a7c" /><circle cx={35} cy={35} r={6} fill="#e58a7c" /></pattern>
        <pattern id="c" width={34} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={34} height={34} fill="#fbf1da" /><rect width={12} height={34} fill="#f2c45f" /></pattern>
        <pattern id="e" width={52} height={52} patternUnits="userSpaceOnUse"><rect width={52} height={52} fill="#8a5a3c" /><path d="M8 14h14M34 38h12M30 12l8 6M6 40l9 -5" stroke="#b98259" strokeWidth={5} strokeLinecap="round" /></pattern>
        <pattern id="g" width={30} height={30} patternUnits="userSpaceOnUse"><rect width={30} height={30} fill="#3f8f5c" /><circle cx={15} cy={15} r={4.5} fill="#8fd08f" /></pattern><pattern id="g2" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width={26} height={26} fill="#68b56e" /><rect width={8} height={26} fill="#4f9f5f" /></pattern>
      </defs>
      {R(4).map((j) => R(8).map((i) => <g key={`${i}${j}`}><rect x={i * 240} y={j * 240 - 80} width={240} height={240} fill={`url(#${['a', 'b', 'c'][(i + j * 2) % 3]})`} /><rect x={i * 240 + 12} y={j * 240 - 68} width={216} height={216} {...st} /><path d={`M${i * 240} ${j * 240 - 80}h240v240`} stroke="#5f7f9c" strokeOpacity={0.35} strokeWidth={4} fill="none" /></g>))}
      <rect width={W} height={H} fill="#e9f3f7" opacity={0.42} />
      {X.map((x, i) => <g key={i} transform={`translate(${x} 0)`}>
        {R(6).map((k) => { const s = k % 2 ? 1 : -1, n = Math.floor(k / 2), sw = wave(t, 1, i * 0.1 + k * 0.1) * 10; const d = `M${s * 4} ${500 - n * 30}C${s * 20} ${420 - n * 40} ${s * (40 + n * 8) + sw} ${330 - n * 44} ${s * (104 - n * 26) + sw} ${262 - n * 36}C${s * (90 - n * 10) + sw} ${360 - n * 30} ${s * 50} ${450 - n * 20} ${s * 34} ${540 - n * 20}Z`; return <g key={k}><path d={d} transform="translate(5 7)" fill="#2b3a3a" opacity={0.25} /><path d={d} fill={`url(#${k % 3 ? 'g' : 'g2'})`} stroke="#2c6a47" strokeWidth={3} /><path d={`M${s * 14} ${500 - n * 30}C${s * 30} ${420 - n * 40} ${s * (50 + n * 6) + sw} ${350 - n * 40} ${s * (90 - n * 22) + sw} ${290 - n * 36}`} {...st} strokeWidth={3} /></g>; })}
        <path d="M-36 530C-30 480 30 480 36 530L42 930C30 956 -30 956 -42 930Z" fill="#fffdf2" stroke="#b9c9a0" strokeWidth={4} /><path d="M-36 530C-30 480 30 480 36 530L38 620Q0 660 -38 620Z" fill="#b9dd95" /><path d="M-16 540V920M14 540V920" {...st} stroke="#c9b98a" strokeWidth={3} />
        {R(7).map((k) => <path key={k} d={`M${(k - 3) * 9} 940q${(k - 3) * 6} 30 ${(k - 3) * 10} 56`} stroke="#fff3d2" strokeWidth={6} strokeLinecap="round" fill="none" />)}</g>)}
      <path d={top(0) + 'V1120H-40Z'} transform="translate(0 -9)" fill="#2b1a10" opacity={0.22} /><path d={top(0) + 'V1120H-40Z'} fill="url(#e)" opacity={0.93} /><path d={top(0)} stroke="#5f3a24" strokeWidth={6} fill="none" /><path d={top(24)} {...st} /><path d={top(60)} {...st} strokeOpacity={0.45} />
      <path d="M-20 1010H1940V1100H-20Z" fill="url(#c)" stroke="#5f3a24" strokeWidth={5} /><path d="M0 1028H1920" {...st} stroke="#8a5a3c" />
    </Svg>
  );
};
