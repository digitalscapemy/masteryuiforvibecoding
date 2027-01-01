import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0236CeltuceStem: React.FC = () => {
  const t = useT(), c5 = fr(t * 5), kn = c5 < 0.3 ? ss(0, 0.3, c5) : 1 - ss(0.45, 0.9, c5);
  return (
    <Svg bg="#ffd9bf">
      <defs><Lg id="st" c={['#e6f6c0', '#a9d878', '#6fae52']} /><Lg id="kn" c={['#f4f7f8', '#b9c8cf']} h /></defs>
      <circle cx={620} cy={470} r={430} fill="#ffe7d4" /><path d="M0 800H1920V1080H0Z" fill="#f2a98a" />
      <path d="M180 760H1240V850H180Z" fill="#b9763f" /><path d="M150 740H1270V790H150Z" fill="#dd9d60" />{R(7).map((i) => <path key={i} d={`M${190 + i * 150} ${758 + (i % 2) * 12}h${80 + (i % 3) * 30}`} stroke="#b9763f" strokeWidth={6} strokeLinecap="round" />)}<path d="M150 850H1270L1240 872H180Z" fill="#d98a68" />
      <g transform={`translate(${c5 < 0.25 ? 0 : -30 * (1 - ss(0.5, 0.95, c5))} 0)`}>
        {R(11).map((i) => <path key={i} d={leaf(300 + (i % 3) * 50, 54)} transform={`translate(330 660) rotate(${-96 + (i - 5) * 13 + wave(t, 1, i * 0.1) * 3})`} fill={['#3f9d5a', '#62bd68', '#2e8450'][i % 3]} />)}{R(11).map((i) => <path key={i} d={`M0 0V-${240 + (i % 3) * 40}`} transform={`translate(330 660) rotate(${-96 + (i - 5) * 13 + wave(t, 1, i * 0.1) * 3})`} stroke="#c9ec9a" strokeWidth={6} />)}
        <path d="M320 606C420 580 620 586 800 596V736C620 742 420 740 320 716C296 690 296 636 320 606Z" fill="url(#st)" />{R(8).map((i) => <path key={i} d={`M${380 + i * 50} ${610 + (i % 3) * 34}q22 10 20 26`} stroke="#5f9a48" strokeWidth={6} strokeLinecap="round" fill="none" />)}<path d="M340 622C460 604 620 606 780 614" stroke="#fff" strokeOpacity={0.6} strokeWidth={9} strokeLinecap="round" fill="none" />
        <ellipse cx={800} cy={666} rx={26} ry={70} fill="#d8f2a6" stroke="#6fae52" strokeWidth={6} /><ellipse cx={800} cy={666} rx={14} ry={44} fill="#eefbd0" />
      </g>
      {R(7).map((i) => { const u = (i + c5) / 7, first = i === 0, fall = first ? ss(0.25, 0.75, c5) : 1, x = first ? 832 + fall * 50 : 882 + (i - 1 + ss(0.3, 0.8, c5)) * 62, ang = first ? fall * 62 : 62, op = i === 6 ? 1 - ss(0.5, 1, c5) : 1; return <g key={i} transform={`translate(${x} ${666 + fall * 20 - (first ? Math.sin(fall * Math.PI) * 40 : 0)}) rotate(${ang * 0.25})`} opacity={first ? ss(0.2, 0.28, c5) * op : op}><ellipse cx={-10} rx={lerp(20, 34, fall)} ry={lerp(70, 56, fall)} fill="#6fae52" /><ellipse rx={lerp(20, 34, fall)} ry={lerp(70, 56, fall)} fill="#d8f2a6" stroke="#8cc665" strokeWidth={4} /><ellipse rx={lerp(10, 18, fall)} ry={lerp(42, 32, fall)} fill="#eefbd0" /><path d={`M0 -${20}v40M-${8} 0h16`} stroke="#b9e088" strokeWidth={4} strokeLinecap="round" opacity={u < 0.2 ? 0.6 : 1} /></g>; })}
      <g transform={`translate(826 ${lerp(-230, -52, kn)}) rotate(${lerp(-5, 0, kn)})`}><path d="M-6 380H10V780H2C-4 780 -8 700 -6 380Z" fill="#8ba0aa" /><path d="M-16 330H130V700C130 750 60 786 -2 786C-12 700 -16 500 -16 330Z" fill="url(#kn)" transform="translate(4 0)" /><path d="M0 770C50 764 116 736 132 690" stroke="#fff" strokeWidth={7} fill="none" /><rect x={30} y={110} width={58} height={224} rx={26} fill="#5c3a2c" /><circle cx={59} cy={170} r={8} fill="#d8b48c" /><circle cx={59} cy={270} r={8} fill="#d8b48c" /></g>
    </Svg>
  );
};
