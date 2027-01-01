import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const fr = (x: number) => ((x % 1) + 1) % 1;
const leaf = (l: number, w: number) => `M0 0C${w} ${-l * 0.25} ${w * 0.85} ${-l * 0.72} 0 ${-l}C${-w * 0.85} ${-l * 0.72} ${-w} ${-l * 0.25} 0 0Z`;
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0218HorseradishGrater: React.FC = () => {
  const t = useT(), s = wave(t, 5), r = mulberry32(50);
  return (
    <Svg bg="#f5e9cf">
      <defs><pattern id="d" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={13} cy={13} r={5.5} fill="#2b8c8f" /></pattern><pattern id="d2" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={8} cy={8} r={4} fill="#173f45" /></pattern><Lg id="f" c={['#fff', '#fff']} h o={[1, 0]} /><mask id="m"><rect width={1920} height={1080} fill="url(#f)" /></mask><Lg id="st" c={['#f4fbf8', '#a9c9c9', '#eef8f5', '#7fa9ad']} h /></defs>
      <g transform={`translate(720 540) rotate(${t * 30})`}>{R(24).map((i) => <path key={i} d="M0 0L-105 -1500H105Z" transform={`rotate(${i * 15})`} fill={i % 2 ? '#f5e9cf' : '#f3cf8d'} opacity={0.75} />)}</g>
      <rect width={W} height={H} fill="url(#d)" mask="url(#m)" opacity={0.5} />
      <path d="M0 900H1920V1080H0Z" fill="#d6402f" /><path d="M0 900H1920V916H0Z" fill="#173f45" />
      <path d="M350 840H1090C1070 960 960 1020 720 1020C480 1020 370 960 350 840Z" fill="#173f45" /><path d="M330 820H1110V850H330Z" fill="#173f45" /><path d="M370 850H1070C1046 944 950 994 720 994C490 994 394 944 370 850Z" fill="#2b8c8f" /><path d="M760 850H1070C1046 944 950 994 720 994C860 960 800 900 760 850Z" fill="url(#d2)" opacity={0.6} />
      <path d={`M400 822C480 ${742 + wave(t, 5) * 4} 560 760 620 730C700 690 790 720 850 744C940 750 1000 780 1040 822Z`} fill="#fffdf2" stroke="#173f45" strokeWidth={7} />
      {R(26).map((i) => { const u = fr(t * 4 + r()), x = 560 + r() * 330, k = r(); return <path key={i} d="M-20 0Q-6 -13 8 -3T26 -2" transform={`translate(${x + Math.sin(u * 7 + k * 6) * 16} ${570 + u * 190}) rotate(${u * 300 * (k > 0.5 ? 1 : -1) + k * 300})`} stroke={k > 0.4 ? '#fffdf2' : '#f3dc9f'} strokeWidth={9} strokeLinecap="round" fill="none" opacity={Math.min(1, u * 5, (1 - u) * 6)} />; })}
      <g transform="translate(720 410) rotate(14)">
        <path d="M-150 -300H150L210 250H-210Z" fill="url(#st)" stroke="#173f45" strokeWidth={9} strokeLinejoin="round" /><path d="M-96 -300C-96 -400 96 -400 96 -300" stroke="#173f45" strokeWidth={34} fill="none" /><path d="M-96 -300C-96 -400 96 -400 96 -300" stroke="#d6402f" strokeWidth={18} fill="none" />
        {R(9).map((j) => R(6 + (j % 2)).map((i) => { const w = 118 + j * 6, x = -w + (i + (j % 2 ? 0 : 0.5)) * ((2 * w) / 6); return <g key={`${i}-${j}`} transform={`translate(${x} ${-240 + j * 54})`}><path d="M-15 6A15 15 0 0 1 15 6Z" fill="#173f45" /><path d="M-15 6Q0 16 15 6" stroke="#fff" strokeWidth={5} fill="none" /></g>; }))}
        <g transform={`translate(-30 ${-30 + s * 120}) rotate(-66)`}>
          <path d="M-60 -66C60 -84 210 -70 330 -60C372 -54 380 54 330 62C210 76 60 82 -60 70Z" fill="#e2b779" stroke="#173f45" strokeWidth={8} /><path d="M-60 30C90 50 230 40 350 20C352 44 344 58 330 62C210 76 60 82 -60 70Z" fill="url(#d2)" opacity={0.55} /><ellipse cx={-60} rx={26} ry={68} fill="#fffdf2" stroke="#173f45" strokeWidth={7} /><path d="M20 -40h60M120 -30h80M60 0h50M170 10h70M250 -24h46" stroke="#a8743c" strokeWidth={7} strokeLinecap="round" />
          {R(4).map((i) => <path key={i} d={leaf(190 + i * 16, 34)} transform={`translate(346 ${-20 + i * 14}) rotate(${62 + i * 20 - s * 8})`} fill={i % 2 ? '#2b8c8f' : '#4fa37c'} stroke="#173f45" strokeWidth={6} />)}
        </g>
      </g>
    </Svg>
  );
};
