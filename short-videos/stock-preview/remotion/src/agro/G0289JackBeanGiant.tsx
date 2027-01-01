import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0289JackBeanGiant: React.FC = () => {
  const t = useT(), n = 11;
  return (
    <Svg>
      <defs><Lg id="b" c={['#0f5a46', '#3f9a68', '#c4e6a6']} /><Lg id="p" c={['#e9f8bf', '#9ad06a', '#4a9450']} h /><Lg id="p2" c={['#ffe3c2', '#ff9a72', '#d9573f']} h /><Lg id="br" c={['#ffffff', '#d3e9cf']} /></defs><rect width={W} height={H} fill="url(#b)" />
      {R(5).map((i) => <ellipse key={i} cx={960} cy={1120} rx={1500 - i * 240} ry={360 - i * 58} fill="#fff" opacity={0.05} />)}
      {R(n).map((i) => { const k = n - i, a = 27 * Math.cos(TAU * t * (i + 3)), x = 260 + i * 140, L = 560 - i * 26; return <g key={`s${i}`} transform={`translate(${x + 20} 96) rotate(${a * 0.96})`} opacity={0.16}><path d={`M0 0V${L - 330}`} stroke="#06382c" strokeWidth={10} /><path d={`M-10 ${L - 340}C-50 ${L - 200} -46 ${L + 20} 6 ${L + 130}C56 ${L + 20} 52 ${L - 200} 12 ${L - 340}Z`} fill="#06382c" />{void k}</g>; })}
      <rect x={180} y={70} width={1560} height={26} rx={13} fill="url(#br)" /><rect x={180} y={88} width={1560} height={8} rx={4} fill="#8fb894" opacity={0.7} />
      {R(n).map((i) => { const a = 27 * Math.cos(TAU * t * (i + 3)), x = 260 + i * 140, L = 560 - i * 26, hot = i === 5; return <g key={i} transform={`translate(${x} 90) rotate(${a})`}><path d={`M0 0V${L - 330}`} stroke={hot ? '#a33c2c' : '#2c6b40'} strokeWidth={8} /><circle r={11} fill="#fff" /><g transform={`translate(0 ${L - 340}) rotate(${Math.sin(TAU * t * (i + 3)) * 5})`}><path d="M-9 0C-52 130 -50 350 8 462C58 350 54 130 12 0Z" fill={`url(#${hot ? 'p2' : 'p'})`} /><path d="M12 0C54 130 58 350 8 462C34 340 36 130 12 0Z" fill={hot ? '#a33c2c' : '#2c6b40'} opacity={0.35} /><path d="M-16 50C-40 150 -38 300 -8 390" stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />{R(8).map((j) => <ellipse key={j} cx={4} cy={70 + j * 43} rx={20} ry={15} fill={hot ? '#b8452f' : '#4a9450'} opacity={0.4} />)}<path d="M-14 4L-20 -22L0 -14L20 -24L16 4Z" fill={hot ? '#7a2c20' : '#1f5234'} /></g></g>; })}
    </Svg>
  );
};
