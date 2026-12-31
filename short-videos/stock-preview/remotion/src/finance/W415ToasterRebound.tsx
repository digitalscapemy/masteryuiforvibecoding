import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Mid-century: pembakar roti melontar bar carta hijau yang rendah menjadi tinggi (pantulan ekonomi). */
const POP = 0.38;
const jump = (u: number) => (u < 0 || u > 1 ? 0 : 4 * u * (1 - u));
const Bread: React.FC<{h: number; c: string; d: string}> = ({h, c, d}) => (
  <g><path d={`M-62 0V${-h + 40}C-86 ${-h + 22} -76 ${-h - 34} -34 ${-h - 30}C-14 ${-h - 46} 14 ${-h - 46} 34 ${-h - 30}C76 ${-h - 34} 86 ${-h + 22} 62 ${-h + 40}V0Z`} fill={d} transform="translate(14 6)" /><path d={`M-62 0V${-h + 40}C-86 ${-h + 22} -76 ${-h - 34} -34 ${-h - 30}C-14 ${-h - 46} 14 ${-h - 46} 34 ${-h - 30}C76 ${-h - 34} 86 ${-h + 22} 62 ${-h + 40}V0Z`} fill={d} /><path d={`M-46 0V${-h + 44}C-64 ${-h + 26} -58 ${-h - 16} -26 ${-h - 14}C-10 ${-h - 26} 10 ${-h - 26} 26 ${-h - 14}C58 ${-h - 16} 64 ${-h + 26} 46 ${-h + 44}V0Z`} fill={c} />
    <path d={`M-22 ${-h + 74}L0 ${-h + 40}L22 ${-h + 74}H9V${-h + 118}H-9V${-h + 74}Z`} fill={d} opacity={0.8} />{[[-24, 26], [18, 14], [-10, 6]].map(([x, y], i) => <circle key={i} cx={x} cy={-h + y} r={4} fill={d} opacity={0.5} />)}</g>
);
const Atom: React.FC<{x: number; y: number; s: number; a: number; c: string}> = ({x, y, s, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{Array.from({length: 8}, (_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M0 0V${i % 2 ? -46 : -70}`} stroke="#3b3230" strokeWidth={4} /><circle cy={i % 2 ? -50 : -76} r={i % 2 ? 7 : 11} fill={c} /></g>)}<circle r={13} fill="#3b3230" /></g>;
export const W415ToasterRebound: React.FC = () => {
  const t = useT(), u = (t - POP) / 0.3, up = 1 / (1 + Math.exp(-(t - POP - 0.02) * 90)), back = 1 / (1 + Math.exp(-(t - 0.86) * 60)), out = up * (1 - back);
  const kick = Math.exp(-Math.max(0, t - POP) * 26) * (t > POP ? 1 : 0), shake = Math.sin((t - POP) * 260) * 7 * kick, wob = wave(t, 8) * 1.6 * (1 - out);
  const heat = (1 - out) * (0.55 + 0.25 * wave(t, 3));
  const lev = 60 + 170 * (1 - out);
  const bars = [{x: -258, h: 200, c: '#f0c27a', d: '#9a5a26'}, {x: -86, h: 260, c: '#f2b45f', d: '#8f4d1e'}, {x: 86, h: 325, c: '#9cc470', d: '#4f7a3a'}, {x: 258, h: 390, c: '#7fbf74', d: '#2f6b3e'}];
  const TX = 740, TY = 850;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2693c" /><stop offset="1" stopColor="#c9421f" /></linearGradient><linearGradient id="cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf7ea" /><stop offset="0.5" stopColor="#cfc6b8" /><stop offset="1" stopColor="#8f8478" /></linearGradient><radialGradient id="ht"><stop offset="0" stopColor="#ffdd7a" /><stop offset="1" stopColor="#ffdd7a" stopOpacity="0" /></radialGradient>
        <pattern id="til" width="150" height="150" patternUnits="userSpaceOnUse"><rect width="150" height="150" fill="#a9d6c3" /><path d="M75 8C96 46 104 54 142 75C104 96 96 104 75 142C54 104 46 96 8 75C46 54 54 46 75 8Z" fill="#b9e0cf" /><path d="M0 0H150V150" fill="none" stroke="#93c5b1" strokeWidth={4} /></pattern></defs>
      <rect width={W} height={H} fill="url(#til)" /><path d="M1250 0H1920V850H1400C1290 620 1330 260 1250 0Z" fill="#fbeed2" />
      <Atom x={1660} y={200} s={1.25} a={t * 90} c="#f2693c" /><Atom x={250} y={230} s={1} a={-t * 90} c="#e9a92f" /><Atom x={1470} y={420} s={0.6} a={t * 90 + 20} c="#2c8c86" />
      <rect y={850} width={W} height={230} fill="#e9a92f" /><rect y={850} width={W} height={18} fill="#fdf3dc" /><rect y={868} width={W} height={12} fill="#b67b1a" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 - 40} 880L${i * 200 - 260} 1080`} stroke="#d59423" strokeWidth={6} />)}
      <ellipse cx={TX + 40} cy={905} rx={520} ry={34} fill="#7a4a10" opacity={0.35} />
      {/* wap / haba */}
      {[-172, 0, 172].map((x, i) => { const v = (t * 2 + i / 3) % 1; return <path key={i} d={`M${TX + x} ${430 - v * 120}q26 -34 0 -68t0 -68`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - out) * 0.7 * Math.sin(Math.PI * v)} />; })}
      <g transform={`translate(${TX + shake} ${TY + wob}) rotate(${shake * 0.2})`}>
        <rect x={-372} y={-392} width={744} height={60} rx={26} fill="#5b2412" /><ellipse cy={-380} rx={330} ry={90} fill="url(#ht)" opacity={heat} />
        <g clipPath="url(#slot)">{bars.map((b, i) => { const j = jump(u - i * 0.07) * (110 + i * 14), rest = out * (b.h - 40), y = -350 + (b.h + 20) - rest - 20 - j; return <g key={i} transform={`translate(${b.x} ${y + 14 * Math.exp(-(((t - POP - 0.34) / 0.03) ** 2))}) rotate(${j ? Math.sin(u * TAU + i) * 5 * jump(u) : 0})`}><Bread h={b.h} c={b.c} d={b.d} /></g>; })}</g>
        <path d="M-430 -20C-440 -250 -420 -366 -350 -366H350C420 -366 440 -250 430 -20Z" fill="url(#bd)" /><path d="M-430 -20C-440 -250 -420 -366 -350 -366H-280C-340 -340 -350 -200 -344 -20Z" fill="#ff8f5e" opacity={0.6} /><path d="M-350 -366H350C372 -366 390 -354 402 -334H-402C-390 -354 -372 -366 -350 -366Z" fill="url(#cr)" />
        <path d="M-300 -260H300C330 -260 330 -120 300 -100H-300C-330 -120 -330 -260 -300 -260Z" fill="#fbeed2" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-240 + i * 80} -232L${-216 + i * 80} -180L${-240 + i * 80} -128L${-264 + i * 80} -180Z`} fill={i % 2 ? '#2c8c86' : '#e9a92f'} />)}
        <rect x={-446} y={-40} width={892} height={42} rx={14} fill="url(#cr)" />{[-350, 350].map((x) => <rect key={x} x={x - 34} y={0} width={68} height={26} rx={8} fill="#3b3230" />)}
        <rect x={436} y={-262} width={16} height={196} rx={8} fill="#5b2412" /><g transform={`translate(444 ${-318 + lev})`}><rect x={-16} y={-17} width={78} height={34} rx={15} fill="#3b3230" /><rect x={-6} y={-11} width={54} height={8} rx={4} fill="#fff" opacity={0.25} /></g>
        <g transform="translate(388 -70)"><circle r={24} fill="url(#cr)" /><g transform={`rotate(${-120 + 240 * Math.min(1, t / POP) * (1 - up) })`}><path d="M0 0V-18" stroke="#3b3230" strokeWidth={6} strokeLinecap="round" /></g></g>
        <circle cx={-386} cy={-70} r={13} fill={out > 0.5 ? '#8bd17c' : '#ffdf6b'} stroke="#5b2412" strokeWidth={4} />
      </g>
      <clipPath id="slot"><rect x={-400} y={-1200} width={800} height={850} /></clipPath>
      <g opacity={pulse(t, POP + 0.05, 0.04)}>{[-60, -35, 35, 60].map((a) => <path key={a} transform={`translate(${TX} 440) rotate(${a})`} d="M-9 -300L0 -390L9 -300Z" fill="#f2693c" />)}</g>
    </svg></AbsoluteFill>
  );
};
