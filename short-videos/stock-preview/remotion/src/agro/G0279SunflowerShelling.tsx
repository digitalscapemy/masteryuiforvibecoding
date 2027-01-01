import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0279SunflowerShelling: React.FC = () => {
  const t = useT();
  const Sd = () => <g><path d="M0 -40C22 -14 24 22 0 42C-24 22 -22 -14 0 -40Z" fill="#26262c" /><path d="M-9 -20C-14 0 -13 16 -7 30M0 -32V38M9 -20C14 0 13 16 7 30" stroke="#f2efe6" strokeWidth={5} fill="none" strokeLinecap="round" /></g>;
  const Kn = () => <g><path d="M0 -30C17 -10 18 16 0 32C-18 16 -17 -10 0 -30Z" fill="#f3e3bc" stroke="#b79a62" strokeWidth={3} /><path d="M-6 -8C-8 4 -6 14 -2 20" stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" /></g>;
  const Hf = ({m}: {m: number}) => <path d={`M0 -38C${m * 26} -14 ${m * 26} 22 0 40C${m * 10} 20 ${m * 10} -14 0 -38Z`} fill="#3a3a42" stroke="#f2efe6" strokeWidth={3} />;
  const Ro = ({x, d}: {x: number; d: number}) => <g transform={`translate(${x} 560)`}><circle r={176} fill="#2f3b45" /><circle r={166} fill="url(#st)" /><g transform={`rotate(${d * t * 360})`}>{R(28).map((i) => <path key={i} d="M-7 -152L0 -178L7 -152Z" transform={`rotate(${i * 360 / 28})`} fill="#55656f" />)}{R(6).map((i) => <circle key={i} cx={Math.cos(i * 1.0472) * 96} cy={Math.sin(i * 1.0472) * 96} r={25} fill="#3f4e58" stroke="#9fb0b8" strokeWidth={5} />)}<circle r={40} fill="#3f4e58" /><path d="M-12 -12H12V12H-12Z" fill="#dfe6e8" /></g></g>;
  return (
    <Svg>
      <defs><Lg id="b" c={['#f9a24a', '#ef7d2c']} /><Lg id="st" c={['#dfe7ea', '#93a5ae', '#c9d4d8', '#75868f']} /><clipPath id="bn"><path d="M560 860H900V1020H560Z" /></clipPath></defs><rect width={W} height={H} fill="url(#b)" />{R(30).map((i) => <path key={i} d={`M${i * 72 - 120} 1080L${i * 72 + 200} 0`} stroke="#fff" strokeOpacity={0.05} strokeWidth={16} />)}
      <path d="M0 1020H1920V1080H0Z" fill="#8a3c14" />
      <path d="M470 330H1450V990H470Z" fill="#fbe3c4" /><path d="M470 330H1450V990H470Z" fill="none" stroke="#5a2a12" strokeWidth={16} />
      <path d="M700 170H1220L1010 400H910Z" fill="#5a2a12" /><path d="M726 186H1194L1000 392H920Z" fill="#c9793c" /><path d="M700 156H1220V182H700Z" fill="#5a2a12" />
      {R(30).map((i) => <g key={i} transform={`translate(${960 + Math.cos(i * 2.4) * 170 * Math.sqrt(i / 30)} ${236 + Math.sin(i * 2.4) * 44 * Math.sqrt(i / 30) + wave(t, 6, i * 0.17) * 3}) rotate(${i * 67}) scale(.72)`}><Sd /></g>)}
      {R(8).map((i) => { const q = fr(t * 4 + i / 8); return <g key={i} transform={`translate(${780 + (i * 97) % 360} ${-60 + q * q * 260}) rotate(${q * 200 + i * 40}) scale(.72)`}><Sd /></g>; })}
      {R(9).map((i) => { const q = fr(t * 3 + i / 9), y = 330 + q * 226; return <g key={i} transform={`translate(${960 + ((i % 3) - 1) * 20 * (1 - q)} ${y}) rotate(${(1 - q) * (i % 2 ? 60 : -50)}) scale(${0.76} ${0.76})`}><Sd /></g>; })}
      <Ro x={770} d={1} /><Ro x={1150} d={-1} />
      {R(12).map((i) => { const q = fr(t * 3 + i / 12), m = i % 2 ? 1 : -1, x = 960 - q * 240 + Math.sin(i) * 10, y = 590 + q * q * 330; return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 260 * m}) scale(.78)`} opacity={Math.min(1, q * 12)}><Kn /></g>; })}
      {R(16).map((i) => { const q = fr(t * 3 + i / 16), m = i % 2 ? 1 : -1, x = 970 + Math.pow(q, 1.3) * 420, y = 590 + Math.sin(q * 3) * 90 + q * 120 * (i % 3) * 0.5 + q * 50; return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 500 * m}) scale(.72)`} opacity={Math.min(1, q * 12, (1 - q) * 8)}><Hf m={m} /></g>; })}
      <g transform="translate(560 740)" />{R(6).map((i) => { const q = fr(t * 4 + i / 6); return <path key={i} d={`M${840 + q * 440} ${720 + (i % 3) * 56}q30 -14 60 0t60 0`} stroke="#8fc6d8" strokeWidth={7} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.8} />; })}
      <path d="M470 850H950" stroke="#5a2a12" strokeWidth={12} /><path d="M520 850H900V990H520Z" fill="#8a5a34" stroke="#5a2a12" strokeWidth={10} />{R(44).map((i) => <g key={i} transform={`translate(${546 + (i * 41) % 330} ${878 - ((i * 7) % 3) * 12 + (i * 17) % 90}) rotate(${i * 71}) scale(.7)`}><Kn /></g>)}<path d="M520 926H900V990H520Z" fill="#a8703f" stroke="#5a2a12" strokeWidth={10} />
      <path d="M1450 620H1700V720C1700 760 1680 780 1650 780H1450Z" fill="#dfe7ea" stroke="#5a2a12" strokeWidth={14} /><path d="M1560 780H1690V1000H1560Z" fill="#8a5a34" stroke="#5a2a12" strokeWidth={10} />{R(20).map((i) => <g key={i} transform={`translate(${1584 + (i * 29) % 84} ${800 + (i * 19) % 70}) rotate(${i * 50}) scale(.55)`}><Hf m={i % 2 ? 1 : -1} /></g>)}<path d="M1560 870H1690V1000H1560Z" fill="#a8703f" stroke="#5a2a12" strokeWidth={10} />{R(5).map((i) => { const q = fr(t * 4 + i / 5); return <g key={i} transform={`translate(${1470 + q * 150} ${690 + q * q * 110}) rotate(${q * 400}) scale(.6)`} opacity={Math.min(1, q * 8)}><Hf m={1} /></g>; })}
      <g transform={`translate(560 430) rotate(${t * 360})`}>{R(10).map((i) => <rect key={i} x={-9} y={-66} width={18} height={24} rx={4} transform={`rotate(${i * 36})`} fill="#5a2a12" />)}<circle r={50} fill="#5a2a12" /><circle r={28} fill="#f9a24a" /></g>
    </Svg>
  );
};
